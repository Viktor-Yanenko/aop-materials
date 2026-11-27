// Документи курсу (сторінка /docs)
export interface CourseDoc {
  slug: string;         // внутрішній ідентифікатор, латиницею
  title: string;
  description?: string;
  driveId: string;      // ID файлу на Google Drive; порожній = ще не додано
  format: "pdf" | "docx";
}

export const courseDocs: CourseDoc[] = [
  {
    slug: "program",
    title: "Навчальна програма",
    description:
      "Мета і завдання дисципліни, зміст розділів, результати навчання та критерії оцінювання.",
    driveId: "1CO5BD_BZM2XwjygznaETF_knsrlqO_kd", // ← встав ID
    format: "pdf",
  },
  {
    slug: "coursework",
    title:
      "Методичні вказівки для виконання курсової роботи з дисципліни «Алгоритмізація та основи програмування»",
    description:
      "Вимоги до курсової роботи, порядок виконання, оформлення пояснювальної записки та захист.",
    driveId: "1kE8zrq08c28pEZBT6w7Ka9TpDvRhVpXL", // ← встав ID
    format: "pdf",
  },
];

// посилання на перегляд у Google Drive (відкривається в новій вкладці)
export const viewUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/view`;