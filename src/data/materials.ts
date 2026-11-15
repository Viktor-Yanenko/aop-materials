export type MaterialType = "lecture" | "practical";

export interface Section {
  id: string;     // внутрішній ідентифікатор, латиницею
  number: number; // номер розділу
  title: string;
}

export interface Material {
  slug: string;
  type: MaterialType;
  number: number;
  title: string;
  description?: string;
  driveId: string;   // основний файл (конспект PDF / завдання DOCX); порожній = ще не додано
  format: "pdf" | "docx";
  slidesId?: string; // презентація PPTX на Google Drive (необов’язково)
  section: string; // id розділу з масиву sections
}

// Розділи в порядку робочої програми
export const sections: Section[] = [
  { id: "algorithms", number: 1, title: "Основи алгоритмізації" },
  { id: "python-intro", number: 2, title: "Основи програмування та мови Python" },
  { id: "python-basics", number: 3, title: "Базові можливості мови Python" },
  { id: "constructs", number: 4, title: "Розширені можливості базових конструкцій" },
  { id: "data-functions", number: 5, title: "Структуровані дані та функції" },
  { id: "files-modules", number: 6, title: "Робота з файлами та модулями" },
  { id: "oop-python", number: 7, title: "Об’єктно-орієнтоване програмування (ООП) в Python" },
  { id: "extended-python", number: 8, title: "Розширені можливості Python" },
  { id: "app-development", number: 9, title: "Розробка застосунків" },
];

// Необов’язкові дані матеріалу
interface Extra {
  file?: string;        // ID основного файлу на Google Drive
  slides?: string;      // ID презентації на Google Drive
  description?: string;
}

// Допоміжні функції, щоб не повторювати slug / type / format у кожному записі.
// Лекції завжди PDF, практичні завжди DOCX.
function lecture(section: string, number: number, title: string, extra: Extra = {}): Material {
  return {
    slug: `lecture-${number}`,
    type: "lecture",
    number,
    title,
    description: extra.description,
    driveId: extra.file ?? "",
    slidesId: extra.slides,
    format: "pdf",
    section,
  };
}

function practical(section: string, number: number, title: string, extra: Extra = {}): Material {
  return {
    slug: `practical-${number}`,
    type: "practical",
    number,
    title,
    description: extra.description,
    driveId: extra.file ?? "",
    slidesId: extra.slides,
    format: "docx",
    section,
  };
}

// Матеріали в порядку робочої програми.
// Файли підключаються четвертим аргументом-об’єктом, усі поля необов’язкові:
//   lecture("algorithms", 4, "Лінійні алгоритми", { file: "1AbC...", slides: "1XyZ..." }),
//   practical("algorithms", 1, "Розробка блок-схем...", { file: "1Qwe..." }),
export const materials: Material[] = [
  // ── Розділ 1. Основи алгоритмізації ──
  lecture("algorithms", 1, "Вступ до дисципліни. Алгоритми і програми", { file: "1qiDcGNekZSq7PBImuOFWsPkeUGi9fJSs", slides:"1H_yiDip-yHNe8EEtih6LjR3hLR8IU32Q" }),
  lecture("algorithms", 2, "Базові конструкції алгоритмів", { file: "1Kkrfv4ARQFLp45henCzMtQ8DBPpPCVz4", slides:"1uW-QEHBydiLVrll4Z3PDvNgnjgPdidGt" }),
  lecture("algorithms", 3, "Основні керуючі структури алгоритмів", { file: "1TmS4styWYosQyxVFp_wbe3t8JNeys8Jg", slides:"1QgI6T8FsUGuug-Xe79-On1OGvoMxOHUp" }),
  lecture("algorithms", 4, "Лінійні алгоритми", { file: "1SywVmjGmi9yq2eS91SN3qPa_Wd55DTtk", slides:"186-7Bu-p6TuiVGOGEt-ZL_3Q0FH4XRu4" }),
  practical("algorithms", 1, "Розробка блок-схем алгоритмів лінійних обчислювальних процесів", { file: "1NLQGSDoDFPoS8SHxQcGTYTupm2LGhpCB" }),
  lecture("algorithms", 5, "Розгалужені алгоритми. Умовні оператори", { file: "1Z7dbOUvB1x82jBlykDooGdjJ09y4YVlK", slides:"1TJDoo7wl5ChF2wablDHKzMFFSxbpJ3Uh" }),
  practical("algorithms", 2, "Розробка блок-схем алгоритмів розгалужених процесів", { file: "1RjcW-ugn-elHYpHov8LMtJsvt8j5vdEy" }),
  lecture("algorithms", 6, "Циклічні алгоритми", { file: "1DScdwbEVu7LmWP5KvYy9xOby4IEgvbmu", slides:"1-xE1QGjEUoOnHnJ9REnbRVbkQ8wCV4TD" }),
  practical("algorithms", 3, "Розробка блок-схем алгоритмів циклічних процесів", { file: "1qHZ7jUN5vZgv_66TYY5HqunuHBFCyEky" }),

  // ── Розділ 2. Основи програмування та мови Python ──
  lecture("python-intro", 7, "Арифметичні основи ЕОМ. Системи числення. Перевід чисел, дії над числами.", { file: "14_4mSZcYmENK2EI2db1lC65-4z8C4eBl", slides:"1YnNAmd_C_nSwsNWqbFPWkWVFGpfDrFBQ" }),
  practical("python-intro", 4, "Перевід чисел, дії в різних системах числення", { file: "1phrs0lDzUYuB8baDBeGODTkR4C_Ybn08" }),
  lecture("python-intro", 8, "Логічні основи ЕОМ. Елементи алгебри логіки", { file: "1t9cJkIu8WIl6ZEJ89eNg9ljCbkel5KkO", slides:"1QLSGDFsfppJ5BGvg9OKeFq3N59VJwJ-Q" }),
  practical("python-intro", 5, "Логічні вирази та таблиці істинності", { file: "1n23NEm6syoCRypvdna6aTOCGpePpnRaI" }),
  lecture("python-intro", 9, "Парадигми і мови програмування", { file: "1hUgn8IkpRYdquNGOEP7YA4JaR_htGy7A", slides:"1MsrB9FH3YXliT7fdazvsPhy2tbmdtwaC" }),
  lecture("python-intro", 10, "Вступ до Python. Середовище розробки IDLE", { file: "1UMSeFC4QtgSO-1UbvoWigM4rInG3ALjW", slides:"1CNEzDyeD3eZDxIuegpDdq6IU4C60y9MI" }),
  practical("python-intro", 6, "Інсталяція Python і перша програма", { file: "1Q-98NTN8a_I_4cCSPPOmQk6Gjbd9kjSQ" }),
  lecture("python-intro", 11, "Змінні та типи даних у Python. Оператори", { file: "1sbhXTgb28wYsGB2oQaBc8ONxekrNOyt8", slides:"1YVr5bHjHOlrwZZao3_YcT6VOmEQgfUuT" }),
  practical("python-intro", 7, "Обчислення виразів у середовищі IDLE", { file: "1J_NnRjQGrj503pNgIM4ziHArWfjdDSh9" }),
  practical("python-intro", 8, "Програмування графічних зображень (модуль turtle)", { file: "1sB3BkA2smAuMtasZufLrnhN6t6m3_-wE" }),

  // ── Розділ 3. Базові можливості мови Python ──
  lecture("python-basics", 12, "Введення та виведення даних. Функція print()", { file: "1T68Wu4nOn5tq0ZVfRuGdYzum0C-uCBTD", slides:"1SGWQaNVHZxA4r5vbndhxkHijEQpxeILa" }),
  practical("python-basics", 9, "Консольний додаток із введенням і виведенням даних", { file: "1treBAbePpGu0_RK1jCS09rIJYzS5AWtI" }),
  lecture("python-basics", 13, "Операції над числами в Python. Бібліотека математичних функцій", { file: "1RqkF8EthS6KPi2_4zsEFwiYtVcKGpqBZ", slides:"1Qfkc-SnEV2pbJf9ylbuaZ4ZV6X-7qxpA" }),
  practical("python-basics", 10, "Консольний додаток з використанням числових операцій", { file: "1soWTwfiqKlmvvsbY_NYC_fzh8qTDmEis" }),
  lecture("python-basics", 14, "Бібліотека математичних функцій", { file: "1wQuyuaWO5rtG407rwvOPgHQtYlUMNc7d", slides:"1gmhXaQEnGLYfKovHP44mxYRmNJmegFj8" }),
  practical("python-basics", 11, "Використання математичних функцій у програмах", { file: "1557u0jzxBqWyP5uSKnpcTmoG8BCRi4R3" }),
  lecture("python-basics", 15, "Умовні оператори if, elif, else", { file: "1kHNJRclIlh4TFrbBSevsUWiP2WMPBqgk", slides:"1MtAo-S-3hvfqPYIdB3XOVlCIcP-VN37n" }),
  practical("python-basics", 12, "Консольний додаток з умовними операторами", { file: "1j5kROwxlHDB6i9pvjUU932l7SA-KYl21" }),
  lecture("python-basics", 16, "Принципи роботи з циклами", { file: "1AGnl0edAUHQec2vEQZ8CtgAbXcvAZu-B", slides:"1PXd7aCecbZOHsDNmsckFS7cpJRONtL49" }),
  practical("python-basics", 13, "Консольний додаток з використанням циклів", { file: "11vq_DtsICWKVBPvUdBP45rdwDjUWdU04" }),

  // ── Розділ 4. Розширені можливості базових конструкцій ──
  lecture("constructs", 17, "Робота з рядками. Функція range()", { file: "1w7oj0oX-QkEamuGQn3WJGLtiNgRwYMnJ", slides:"1W0CG-6_iSerEJ6lLIbUYnew9vuJgex4k" }),
  practical("constructs", 14, "Консольний додаток з використанням методів і функцій рядків та функції range()", { file: "1GX0n8soDjKTBF26EBdi1yHxp47vjTW1w" }),
  lecture("constructs", 18, "F-рядки в Python. Переваги та недоліки", { file: "1P3n_NN4AOvFx2gclwuxGnCKHqh6qdpl7", slides:"1NoNtma3GMEUjLYesTyzeTAWw5dsUEec3" }),
  practical("constructs", 15, "Форматування рядків за допомогою F-рядків", { file: "1NTzEJpK8r75e5zfDSxcJGO1qMCbaErKq" }),
  lecture("constructs", 19, "Помилки у програмах та налагодження", { file: "1zKXufEfktjL1JCDH6eIUr-b7wzxqlDYE", slides:"1H5-mSJ_GHqYU5YnoOr9TG5TkrJ2Is-52" }),
  practical("constructs", 16, "Виявлення та виправлення помилок у програмах", { file: "1hogfMoj5bx3TjiGKgbyQRnd5BprJaE-Q" }),
  lecture("constructs", 20, "Масиви. Списки і кортежі", { file: "1X1VGfWwycvFuwvKDfnbdARx07ZIAq5Fo", slides:"1qBL4wJUmVKd_reBCJBXVWc3bGQMA8vgz" }),
  practical("constructs", 17, "Робота зі списками та кортежами", { file: "1XVsdFbowvJBG1GVumps0lJCiWLoRLrNj" }),

  // ── Розділ 5. Структуровані дані та функції ──
  lecture("data-functions", 21, "Основи роботи з двовимірними масивами", { file: "1azZIx0dBXZW_z8uP1TofEWVPTMOSrAmJ", slides:"1uvqX1Eg4TV9spigFFtCP2vIAY1iUWf74" }),
  practical("data-functions", 18, "Програмування з використанням двовимірних масивів", { file: "1HLP9rXqqfUhY8ryqhDmIs3v-WAO2pKon" }),
  lecture("data-functions", 22, "Словники в Python", { file: "1VxObeA4vhNjRq8KQddF9fPIykyZsy9fU", slides:"13SFzcAwUc6F4XDx-7EPD8YVEiNwtc4S4" }),
  practical("data-functions", 19, "Консольний додаток з використанням словників", { file: "19aEQm2fhmHXhAzGoUKXDBasNXPCdesmP" }),
  lecture("data-functions", 23, "Множини в Python", { file: "1pLtPwIEQjg1wG-IoJEELshwGMbgnnVIO", slides:"1JTwMGgT62NLEwjLmufdYNRifRUPS0AX3" }),
  practical("data-functions", 20, "Застосування множин у програмах", { file: "1mUUe0KXcx0mfZZjqX1yhQLX3NF2mqKpU" }),
  lecture("data-functions", 24, "Функції у Python. Параметри та аргументи", { file: "1-H07zD9R_sD2AZQAWUUx8mVrBj6SUTS9", slides:"1UpyWm5DxAGdx1555QeeWinal8n_8dvSQ" }),
  practical("data-functions", 21, "Написання власних функцій", { file: "12ddZVJM-dzu73VliFVF4pUuFcyNVeaGR" }),
  lecture("data-functions", 25, "Рекурсія як метод програмування", { file: "1ok6aPYwnfEmQALDLVJeha914AXKdhZYe", slides:"1iN6HTiy2Td8_y5XN3nrS3WBoQA2x3qD_" }),
  practical("data-functions", 22, "Прості задачі з рекурсією", { file: "1rbtf-1bSczxoOIart_uarSLr0L9Fb9Xb" }),

  // ── Розділ 6. Робота з файлами та модулями ──
  lecture("files-modules", 26, "Робота з файлами. Відкриття, читання, запис", { file: "1U706-e0Kzkev5khZlgbkObyDb_B_jBv5", slides:"1xkJM239gcXDffN4lmSmVcyCUCES63iLd" }),
  practical("files-modules", 23, "Створення програм для збереження і читання даних з файлів", { file: "1z_mF0sEMXcDm3iT-dbWxm05AkHKzkAvb" }),
  lecture("files-modules", 27, "Обробка текстових файлів", { file: "1dcicOTn92DvUdBMpi9aNWtSlr8MHRRmj", slides:"1UIpRdi5gPWxijwT8j9p7TlnLcSUmELZ" }),
  practical("files-modules", 24, "Аналіз текстових файлів (підрахунок слів, символів)", { file: "1EO3hWGPqI-bwToufrQFIIl8xznB8g9BK" }),
  lecture("files-modules", 28, "Модулі та пакети у Python", { file: "1jbWOsVnr_VE_80Qsj1rzJI0s7mGr9wjL", slides:"1OtvDpWHOk4RcINWj2st3FgCqdPVKfeFr" }),
  practical("files-modules", 25, "Створення та використання власного модуля", { file: "1N4wFjVGHkgvBqtjnAA9lkmeLqbF2sbEm" }),
];

export const typeLabels: Record<MaterialType, string> = {
  lecture: "Лекція",
  practical: "Практична робота",
};

export function getMaterialsByType(type: MaterialType): Material[] {
  return materials
    .filter((m) => m.type === type)
    .sort((a, b) => a.number - b.number);
}

export function getMaterialBySlug(slug: string): Material | undefined {
  return materials.find((m) => m.slug === slug);
}

export function getSection(id: string): Section | undefined {
  return sections.find((s) => s.id === id);
}

export const previewUrl = (id: string) =>
  `https://drive.google.com/file/d/${id}/preview?hl=uk`;

export const downloadUrl = (id: string) =>
  `https://drive.google.com/uc?export=download&id=${id}`;
