// Окремий потік (Web Worker), у якому працює Python.
// Завдяки цьому сторінка не зависає, навіть якщо в коді нескінченний цикл:
// кнопка «Зупинити» просто вимикає цей потік.
// Файл лежить у public/, тому Next.js його не збирає, а віддає як є.

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";

// адреса, яку перехоплює service worker (public/python-sw.js)
const INPUT_URL = new URL("__python_input__", self.location.href).href;
let inputId = 0;

// Викликається з Python, коли програма дійшла до input().
// Просимо сторінку показати поле введення і чекаємо відповідь.
function readInput() {
  const id = `${Date.now()}-${++inputId}`;
  postMessage({ type: "input", id });
  for (let errors = 0; errors < 5; ) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", `${INPUT_URL}?id=${id}`, false); // false = чекати відповідь
    try {
      xhr.send();
    } catch {
      errors++;
      continue;
    }
    if (xhr.status !== 200) break; // service worker не працює
    const value = JSON.parse(xhr.responseText);
    if (value !== null) return value; // null = ще не ввели, питаємо знову
  }
  throw new Error(
    "Браузер не дозволяє введення з клавіатури (можливо, приватний режим)",
  );
}

// Python-частина: input() бере рядок із readInput(),
// а текст помилки охайний, без службових рядків
const RUNNER = `
import sys, linecache, traceback
from pyodide.ffi import JsException

def __run(code, read_input):
    # щоб у тексті помилки був видно рядок коду
    linecache.cache["main.py"] = (len(code), None, code.splitlines(True), "main.py")

    def _input(prompt=""):
        print(prompt, end="")
        sys.stdout.flush()
        try:
            return read_input()
        except JsException as e:
            raise EOFError(str(e.message)) from None

    scope = {"__name__": "__main__", "input": _input}
    try:
        exec(compile(code, "main.py", "exec"), scope)
    except SystemExit:
        pass
    except BaseException as e:
        # лишаємо в тексті помилки тільки рядки з коду студента
        te = traceback.TracebackException.from_exception(e)
        te.stack = traceback.StackSummary.from_list(
            [f for f in te.stack if f.filename == "main.py"]
        )
        return "".join(te.format())
    finally:
        sys.stdout.flush()
        sys.stderr.flush()
    return None
`;

// перетворює байти з Python у текст і пересилає на сторінку
function writer(type) {
  const decoder = new TextDecoder();
  return (buf) => {
    postMessage({ type, text: decoder.decode(buf, { stream: true }) });
    return buf.length;
  };
}

async function init() {
  importScripts(PYODIDE_URL + "pyodide.js");
  const py = await loadPyodide({ indexURL: PYODIDE_URL });
  py.setStdout({ write: writer("out") });
  py.setStderr({ write: writer("err") });
  py.runPython(RUNNER);
  return py;
}

const ready = init();
ready.then(
  () => postMessage({ type: "ready" }),
  (e) => postMessage({ type: "fatal", text: String(e) }),
);

onmessage = async (event) => {
  const { id, code } = event.data;
  try {
    const py = await ready;
    // якщо в коді є import numpy тощо, бібліотека довантажиться сама
    await py.loadPackagesFromImports(code, { messageCallback: () => {} });
    const error = py.globals.get("__run")(code, readInput);
    postMessage({
      type: "done",
      id,
      error: typeof error === "string" ? error : null,
    });
  } catch (e) {
    postMessage({ type: "done", id, error: String(e) });
  }
};
