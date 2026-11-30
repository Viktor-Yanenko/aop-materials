// Запуск Python у браузері через Pyodide.
// Python (~10 МБ) завантажується лише під час першого запуску коду,
// тому інші сторінки сайту від цього не сповільнюються.

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// повідомлення сторінка → воркер
export interface ToWorker {
  id: number;
  code: string;
}

// повідомлення воркер → сторінка
export type FromWorker =
  | { type: "ready" }
  | { type: "fatal"; text: string }
  | { type: "out" | "err"; text: string }
  | { type: "input"; id: string }
  | { type: "done"; id: number; error: string | null };

export interface RunHandlers {
  onOutput: (text: string, kind: "out" | "err") => void;
  // програма дійшла до input(): показати поле і викликати answer(рядок)
  onInput: (answer: (value: string) => void) => void;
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
let sw: Promise<ServiceWorker | null> | null = null;

// Реєструє service worker, через який input() отримує введений рядок
function serviceWorker() {
  sw ??= (async () => {
    if (!("serviceWorker" in navigator)) return null;
    try {
      const reg = await navigator.serviceWorker.register(`${BASE}/python-sw.js`, {
        scope: `${BASE}/`,
      });
      await navigator.serviceWorker.ready;
      // при першому відвідуванні чекаємо, поки він «підхопить» сторінку
      if (!navigator.serviceWorker.controller) {
        await new Promise((resolve) => {
          navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true });
          setTimeout(resolve, 3000);
        });
      }
      return reg.active;
    } catch {
      return null;
    }
  })();
  return sw;
}

function getWorker() {
  if (worker) return { worker, loaded: loaded! };

  // BASE потрібен на GitHub Pages, де сайт живе в /aop-materials
  const w = new Worker(`${BASE}/python-worker.js`);
  worker = w;
  loaded = new Promise<void>((resolve, reject) => {
    cancelLoad = () => reject(new Error("stopped"));
    w.onerror = () => reject(new Error("worker"));
    w.onmessage = async (event: MessageEvent<FromWorker>) => {
      const msg = event.data;
      if (msg.type === "ready") {
        isLoaded = true;
        resolve();
      } else if (msg.type === "fatal") {
        reject(new Error(msg.text));
      } else if (msg.type === "out" || msg.type === "err") {
        current?.handlers.onOutput(msg.text, msg.type);
      } else if (msg.type === "input") {
        const target = await serviceWorker();
        current?.handlers.onInput((value) => target?.postMessage({ id: msg.id, value }));
      } else if (msg.type === "done" && current?.id === msg.id) {
        current.finish(msg.error);
      }
    };
  });
  return { worker: w, loaded };
}

// Запускає код; повертає текст помилки або null, якщо все добре
export function runPython(code: string, handlers: RunHandlers) {
  // запуски йдуть по черзі, навіть якщо на сторінці кілька редакторів
  const run = queue.then(async () => {
    if (!isLoaded) handlers.onLoading?.();
    await serviceWorker(); // спершу service worker, щоб воркер Python був під ним
    const { worker, loaded } = getWorker();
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
      worker.postMessage({ id, code } satisfies ToWorker);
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