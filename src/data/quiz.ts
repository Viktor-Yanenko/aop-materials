// Підсумковий тест (сторінка /test). Сама форма живе в Google Формах,
// відповіді збираються там же (вкладка «Відповіді» у формі колеги).
export const quiz = {
  title: "Підсумковий тест",
  description:
    "Тест охоплює весь матеріал курсу. Перед початком переконайтеся, що маєте достатньо часу: незбережені відповіді зникнуть, якщо закрити сторінку.",

  // ID форми: шматок посилання між /forms/d/e/ і /viewform
  // (НЕ той, що в адресі редагування /forms/d/.../edit). Порожній = тест ще не додано.
  formId: "1FAIpQLSfcdatCiuQRsMxVXOQ4S9E1g2oqqXKMozk7LyfZPPf3dwc83w", // ← встав ID

  // true  = форма вбудована просто в сторінку;
  // false = лише кнопка «Відкрити тест» (потрібно, якщо форма вимагає входу в Google-акаунт)
  embed: true,
};

// звичайне посилання на форму (нова вкладка)
export const quizUrl = (id: string) =>
  `https://docs.google.com/forms/d/e/${id}/viewform`;

// варіант для iframe: без шапки Google і з правильною шириною
export const quizEmbedUrl = (id: string) => `${quizUrl(id)}?embedded=true`;