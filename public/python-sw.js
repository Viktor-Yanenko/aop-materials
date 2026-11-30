// Service worker для інтерактивного input() у пісочниці.
// Python у воркері не може «почекати» повідомлення від сторінки, але може
// зробити синхронний запит. Цей service worker перехоплює такий запит
// (/__python_input__) і відповідає, щойно студент введе рядок.
// Усі інші запити сайту він не чіпає.

const waiting = new Map(); // id → функція, що відповідає на запит
const answers = new Map(); // id → введений рядок, якщо запиту ще немає

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);

// сторінка надсилає введений рядок
self.addEventListener("message", (event) => {
  const { id, value } = event.data;
  const reply = waiting.get(id);
  if (reply) {
    waiting.delete(id);
    reply(value);
  } else {
    answers.set(id, value);
  }
});

// воркер Python питає «чи вже ввели?»
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (!url.pathname.endsWith("/__python_input__")) return; // решту пропускаємо

  const id = url.searchParams.get("id");
  event.respondWith(
    new Promise((resolve) => {
      const reply = (value) =>
        resolve(
          new Response(JSON.stringify(value), {
            headers: {
              "Content-Type": "application/json",
              "Cache-Control": "no-store",
            },
          }),
        );

      if (answers.has(id)) {
        reply(answers.get(id));
        answers.delete(id);
        return;
      }
      waiting.set(id, reply);
      // через 20 с відповідаємо null, і воркер просто спитає ще раз
      setTimeout(() => {
        if (waiting.get(id) === reply) {
          waiting.delete(id);
          reply(null);
        }
      }, 20000);
    }),
  );
});
