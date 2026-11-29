// Окремий потік (Web Worker), у якому працює Python.
// Завдяки цьому сторінка не зависає, навіть якщо в коді нескінченний цикл:
// кнопка «Зупинити» просто вимикає цей потік.
// Файл лежить у public/, тому Next.js його не збирає, а віддає як є.

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.29.5/full/";

// Python-частина: власний input(), який бере рядки з поля «Вхідні дані»,
// і зрозумілий текст помилки без службових рядків
const RUNNER = `
import sys, linecache, traceback

def __run(code, lines):
    # щоб у тексті помилки був видно рядок коду
    linecache.cache["main.py"] = (len(code), None, code.splitlines(True), "main.py")
    it = iter(lines)

    def _input(prompt=""):
        print(prompt, end="")
        try:
            value = next(it)
        except StopIteration:
            if prompt:
                print()
            raise EOFError("не вистачає вхідних даних: додайте рядок у поле «Вхідні дані»") from None
        print(value)
        return value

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
  const { id, code, input } = event.data;
  try {
    const py = await ready;
    // якщо в коді є import numpy тощо, бібліотека довантажиться сама
    await py.loadPackagesFromImports(code, { messageCallback: () => {} });
    const lines = input === "" ? [] : input.replace(/\n$/, "").split("\n");
    const error = py.globals.get("__run")(code, py.toPy(lines));
    postMessage({
      type: "done",
      id,
      error: typeof error === "string" ? error : null,
    });
  } catch (e) {
    postMessage({ type: "done", id, error: String(e) });
  }
};
