// Запуск Python у браузері через Pyodide.
// Python (~10 МБ) завантажується лише під час першого запуску коду,
// тому інші сторінки сайту від цього не сповільнюються.

// повідомлення сторінка → воркер
export interface ToWorker {
  id: number;
  code: string;
  input: string; // вміст поля «Вхідні дані»
}

// повідомлення воркер → сторінка
export type FromWorker =
  | { type: "ready" }
  | { type: "fatal"; text: string }
  | { type: "out" | "err"; text: string }
  | { type: "done"; id: number; error: string | null };

export interface RunHandlers {
  onOutput: (text: string, kind: "out" | "err") => void;
  onLoading?: () => void; // Python ще завантажується
  onStart?: () => void; // код почав виконуватися
}

let worker: Worker | null = null;
let loaded: Promise<void> | null = null;
let isLoaded = false;
let cancelLoad: (() => void) | null = null;
let nextId = 0;
let current: { id: number; handlers: RunHandlers; finish: (e: string | null) => void } | null = null;
let queue: Promise<unknown> = Promise.resolve();

function getWorker() {
  if (worker) return { worker, loaded: loaded! };

  // basePath потрібен на GitHub Pages, де сайт живе в /aop-materials
  const w = new Worker(`${process.env.NEXT_PUBLIC_BASE_PATH}/python-worker.js`);
  worker = w;
  loaded = new Promise<void>((resolve, reject) => {
    cancelLoad = () => reject(new Error("stopped"));
    w.onerror = () => reject(new Error("worker"));
    w.onmessage = (event: MessageEvent<FromWorker>) => {
      const msg = event.data;
      if (msg.type === "ready") {
        isLoaded = true;
        resolve();
      } else if (msg.type === "fatal") {
        reject(new Error(msg.text));
      } else if (msg.type === "out" || msg.type === "err") {
        current?.handlers.onOutput(msg.text, msg.type);
      } else if (msg.type === "done" && current?.id === msg.id) {
        current.finish(msg.error);
      }
    };
  });
  return { worker: w, loaded };
}

// Запускає код; повертає текст помилки або null, якщо все добре
export function runPython(code: string, input: string, handlers: RunHandlers) {
  // запуски йдуть по черзі, навіть якщо на сторінці кілька редакторів
  const run = queue.then(async () => {
    const { worker, loaded } = getWorker();
    if (!isLoaded) handlers.onLoading?.();
    try {
      await loaded;
    } catch (e) {
      if ((e as Error).message === "stopped") return "Виконання зупинено.";
      stopPython();
      return "Не вдалося завантажити Python. Перевірте інтернет і спробуйте ще раз.";
    }
    handlers.onStart?.();

    return new Promise<string | null>((resolve) => {
      const id = ++nextId;
      current = { id, handlers, finish: resolve };
      worker.postMessage({ id, code, input } satisfies ToWorker);
    }).finally(() => {
      current = null;
    });
  });
  queue = run.catch(() => {});
  return run;
}

// Зупиняє виконання: вимикаємо воркер, наступний запуск створить новий
export function stopPython() {
  cancelLoad?.();
  cancelLoad = null;
  worker?.terminate();
  worker = null;
  loaded = null;
  isLoaded = false;
  current?.finish("Виконання зупинено.");
  current = null;
}