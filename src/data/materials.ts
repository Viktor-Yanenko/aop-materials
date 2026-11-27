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
  
  // ── Розділ 7. Об’єктно-орієнтоване програмування (ООП) в Python ──
  lecture("oop-python", 29, "Базові поняття об’єктно-орієнтованого програмування (ООП)", { file: "1DeaJ9pVvEDlybarFfo60ltoFbxXQ7dHO", slides:"1LNbtC-loOiVlBOmpihB1sWrN4VRcf_qU" }),
  lecture("oop-python", 30, "Структура класів і об’єктів у Python", { file: "1WuKDyC0xR4hRSODkuvwjw9A8o_Gkwk2Y", slides:"18NGydTyTyWZsjxorLaxkxwkhzvxjWYaL" }),
  practical("oop-python", 25.1, "Базові поняття ООП. Поняття класу. Аргументи (параметри) класу. Об’єкти класу", { file: "1sEvkiMwvrIFKhjU1yWVzmc_GYq3Bp9MC" }),
  practical("oop-python", 26, "Написання консольного додатку зі створенням перших простих класів та їх об’єктів", { file: "1wp6AEaxBqg_VhK09FkxCdQmFUz8IVmDv" }),
  lecture("oop-python", 31, "Атрибути та методи класу. Передача параметрів у клас", { file: "1TnG7GKtd8QG5eR2G6PmX1v6LbTT0G-06", slides:"11E6BaynArnzl03eiALmB8B0VZDJ5KGI0" }),
  practical("oop-python", 27, "Аргументи (параметри) класу. Передача параметрів під час створення об’єктів.", { file: "1K2smcOqTNXDq-_WQWhoz1l4CFDrVdffI" }),
  practical("oop-python", 28, "Створення та використання об’єктів класу", { file: "1wTxOfeP3DpklHw0viX6yDHwjfzAd5PrW" }),
  practical("oop-python", 29, "Створення класів з атрибутами", { file: "1vvivOWA91a3RXnWPOgowrVH9zBuvHCDQ" }),
  lecture("oop-python", 32, "Методи класу та поведінка об’єктів у Python", { file: "1yhwdzPcOUg5BJCvy071S-T0Yb65ReGWx", slides:"1E7wkhSz1fQdrH2zpjfes0S3nn4NBFx04" }),
  practical("oop-python", 30, "Написання консольного додатку з використанням методів класу", { file: "1pjYolDnt20V1FJYbb-iEvk76S1fn-f1O" }),
  practical("oop-python", 31, "Передача параметрів у клас Python", { file: "1f4Ie-k1rfjdt_WdGqF4BLXzAyKvt74Mx" }),
  lecture("oop-python", 33, "Інкапсуляція, наслідування, поліморфізм у Python", { file: "1ux0qvO9BCE8SW_t-BRkW8Fd9lTqSy8DV", slides:"1XuShUpeA7n2PGw4HwPHKL1kNq7E-H8di" }),
  practical("oop-python", 32, "Інкапсуляція в класах Python", { file: "1uzSE-La01F-cB5OVKZeWcRxRtmSlDzE_" }),
  practical("oop-python", 33, "Наслідування в класах Python", { file: "1idospXpY4Rghm-2eiw0gGniuIE-FnoPG" }),
  practical("oop-python", 34, "Написання консольного додатку з використанням наслідування та інкапсуляції в класах", { file: "1axedIQ3Zt-QLTDwuYXKnUlAGBJqhVN3-" }),

// ── Розділ 8. Розширені можливості Python ──
  lecture("extended-python", 34, "Основи бібліотеки NumPy. Призначення бібліотеки NumPy у Python", { file: "17nSSoxN0vfYDhkOVssQqkohhVZrzsQuL", slides:"1qX7cEno2hBGNZBXgP9VASjdYz1uv6Iud" }),
  lecture("extended-python", 35, "Функції array(), zeros(), ones(), arange(), linspace() у бібліотеці NumPy", { file: "12QWD9wSQ_ONoGRESGiROMcRe78mMkGJb", slides:"1qYRd2TnEzHqqu4pS3Jf2-ej_i11SvbqS" }),
  practical("extended-python", 35, "Створення масивів ndarray: одномірні та багатовимірні масиви", { file: "1rwy9QeQrFyevcUksQL3ZIK-l5l4FRRY8" }),
  practical("extended-python", 36, "Створення масивів NumPy за допомогою функцій array(), zeros(), ones(), arange(), linspace()", { file: "10hEyHAHBd_rKlc6CnNArsJiWZiGOd76z" }),
  lecture("extended-python", 36, "Базові операції над масивами: арифметичні операції, порівняння елементів, векторизація (NumPy)", { file: "1Splg2PAzEbxNef6oLUxT-oGEEV92XQOR", slides:"112aFfdooLYfaTqwJD9fZfq080a5szMC1" }),
  practical("extended-python", 37, "Арифметичні операції, порівняння та векторизація обчислень (NumPy)", { file: "1Pp5gZBvpuY8j58gpULiH6ydQ5k_ztS6f" }),
  lecture("extended-python", 37, "Індексація та зрізи масивів. Математичні функції NumPy", { file: "1qa1q2yOqEczvkZEZAZafhxewUehuFkhU", slides:"11XY87SknwkuyBAJkkM1Ho02gL8ROW86V" }),
  practical("extended-python", 38, "Застосування NumPy для розв’язання прикладних задач", { file: "1xseAmQbv0fHzZFIeZpPys3ndupIfZ7Om" }),
  lecture("extended-python", 38, "Основи бібліотеки Pandas. Series та DataFrame", { file: "1DubWfptVzRLPdF-o1edY_feEzJDu4FDs", slides:"1BcjH7zYtUS7dEEFWhfkO40XNWoaODi4R" }),
  practical("extended-python", 39, "Створення Series та DataFrame у бібліотеці Pandas", { file: "1cQkbqPUSH_rObBQuH1voetl2JB0KJ3G0" }),
  practical("extended-python", 40, "Створення DataFrame зі списків, словників та масивів. Імпорт CSV та Excel", { file: "1JQSbQGzKK1YO1IyD53OSlDMtNaPcmqDW" }),
  practical("extended-python", 41, "Базові операції Pandas: Перегляд, вибір, фільтрація та сортування даних", { file: "1iSmUr0XtBUtdxBFJAFJGVHV8lJPaUC4d" }),
  practical("extended-python", 42, "Обчислення статистичних показників та експорт даних з Pandas", { file: "1vh6MUD47RUnKE1X37qjS21zRJWBhfXGq" }),
  lecture("extended-python", 39, "Вступ до регулярних виразів. Поняття та призначення регулярних виразів", { file: "1AbKqLbk4CBUtdFb9QJps4nbshWgW-hgM", slides:"10vSe4CcGcsyHxyM1OIxg4WNZcdN7crXo" }),
  practical("extended-python", 43, "Пошук слів у тексті за допомогою регулярних виразів", { file: "1UiHCHR-YN4cO0eQmVGQJxGEBAIU9dvjF" }),
  lecture("extended-python", 40, "Модуль re: функції match(), search(), findall()", { file: "1wegmLdDDxbuqereQT2XAzD9-g3-PlujV", slides:"1aWHYoLK_vqez60EknH-Q9DAGJUJoNjvQ" }),
  practical("extended-python", 44, "Використання match(), search(), findall()", { file: "1Nx_wl7Shgn8kNqnaQPnQjzjI6MRmTo-r" }),
  lecture("extended-python", 41, "Основні елементи синтаксису RegEx", { file: "1hi7C3jYpae1_RYiRIJItPJ0pJFpakTNq", slides:"1ZP400Ufc7kPYoiWXSxenc49iYfAb6S4M" }),
  practical("extended-python", 45, "Функції split() та sub(). Заміна текстових фрагментів", { file: "11z-XOB2JxGBImEqiDNYx37bZ9i_-CiJo" }),
  practical("extended-python", 46, "Практичне використання регулярних виразів для пошуку та обробки текстових даних", { file: "1AK3Gr_AeBH4I9fekXkdLWQ8favgHuMTH" }),
  lecture("extended-python", 42, "Робота з мережею в Python (модулі socket, requests).", { file: "11q454uZDjwp4uo95AFrp_NHYCg_SsCsx", slides:"17MbmFHNe_IRm2BgajDNPdlfauCBur4k8" }),
  practical("extended-python", 47, "Створення мережевих програм із використанням модуля socket", { file: "1-sBmC0H7gG9vhW9jxC_X9eqjjkbJY2E5" }),
  lecture("extended-python", 43, "Призначення та можливості модуля requests у Python", { file: "1UjIiE6RYXLYgeIi7EQ0vuDchZtxKxITk", slides:"1nXmBkdR_dzAOxWQMPn3Ux62XUsvHEDpu" }),
  practical("extended-python", 48, "Основні методи модуля requests: GET, POST", { file: "1FXsBOPgV88r-f9S5xQWlLxduqEC5_dZT" }),
  practical("extended-python", 49, "Основні методи модуля requests: PUT, DELETE", { file: "11s4Fy-AvY1XyssUwFYV6jtvy6A6XBLny" }),
  lecture("extended-python", 44, "Тестування програмного забезпечення", { file: "1ZZ677gvXIZfgnET7cgfLP6uec52kRXKq", slides:"19HMXrEELbRhz0vfCvdGd8hR2zWOmJzzN" }),
  practical("extended-python", 50, "Основні види тестування програм: модульне, інтеграційне, системне, приймальне", { file: "1Ib5GEc_9IJu5wyqVMXDwOM9BoOv0oUWF" }),
  lecture("extended-python", 45, "Налагодження (Debugging). Методи та підходи до його проведення", { file: "1KJxIYFvDdozWg4czOPgdEBls0-s83Is8", slides:"1n5Y8HrE1_rrPDMA4esz6GapGLeUafZOV" }),
  practical("extended-python", 51, "Інструменти налагодження програм на Python: pdb, IDE", { file: "19Mh6XNpvNwC5o6nQueqar886vR90E_Q-" }),
  
  // ── Розділ 9. Розробка застосунків ──
  lecture("app-development", 46, "Інтерфейс користувача (GUI) і створення віконних додатків", { file: "1Bw5kgXJokBSy3VkSuiYSi2tyw4xC3Hyz", slides:"1T1XEyGC4rnv9MtQrm5i7WKjAzdsxhpsh" }),
  lecture("app-development", 47, "Створення вікон та налаштування їх властивостей у Python", { file: "1JqgIRUlGbhwSqwzuk13-xCB2bvK7jMcM", slides:"12AI-NLXvL7L22welL3JHnxJHMBqvnLNg" }),
  practical("app-development", 52, "Створення базового вікна застосунку з Tkinter для взаємодії з користувачем", { file: "1fiX8Dai9nD8Bga-C5gnlk5uAsJxSQIZb" }),
  practical("app-development", 53, "Налаштування властивостей вікон та використання вікон повідомлень у Python (Tkinter)", { file: "1N7Pdcp162CFwygnJRDNL4Dvz13O6JNlU" }),
  lecture("app-development", 48, "Події. Обробка подій натискання кнопок", { file: "1NV_-kEmtNNllt92wu5BYc5_Vr3rRJdpB", slides: "1sjJ-ZumRmi_JX7UzR6sO1VjhuEeLLbZ7" }),
  lecture("app-development", 49, "Кнопки та їх властивості. Методи кнопок", { file: "16rVR6d6Wh5rx_W0jWFyyEKDu9N-o3JR1", slides:"1ZmUm4dyNgXfAutDriMNxl_E1yJxyp4fu" }),
  practical("app-development", 54, "Написання віконного додатку з використанням віджета Button в Tkinter", { file: "1VnEHucxRLBYoan18h6sUG5d7NjYTLiwx" }),
  lecture("app-development", 50, "Написи та їх властивості", { file: "19M7XpAiwyVCG0n_bBjtHNpM0s4H6U5LG", slides:"1Kn1fov92ae_acHNwjLFeMLV-n9OAWJ5C" }),
  practical("app-development", 55, "Написи та їх властивості", { file: "12oZOx5Qj5Pr2ECauUyThIBJMwTj95jXd" }),
  lecture("app-development", 51, "Робота з мітками та текстовими полями", { file: "1XCRfnWeTvCRcHu3GtxlYHUqy3D0tgLUb", slides:"1XCRfnWeTvCRcHu3GtxlYHUqy3D0tgLUb" }),
  practical("app-development", 56, "Написання віконного додатку з використанням віджета Text в Tkinter", { file: "15bLPO2EjPcvQuqudEVvDnVmbvdFAtFLu" }),
  lecture("app-development", 52, "Робота з чекбоксами, радіокнопками та перемикачами", { file: "1ya9oyfp8JIGdp3e8dpmlkSxP5fadE7M_", slides:"1xYSBtmgYa75oGlo0cTRUuLUY70GRQg6N" }),
  practical("app-development", 57, "Створення перемикачів (Radiobutton, Checkbutton) у Python Tkinter", { file: "1FghYb0Mfsl6JXEyLrsUD_iS6HFjwaGYk" }),
  practical("app-development", 58, "Розробка програм з використанням елементів управління Tkinter", { file: "1rBMI6SSlM0BAFQCSJR0pee2h8ehdzwxJ" }),
  practical("app-development", 59, "Створення графічної програми тестування з інформатики засобами Tkinter", { file: "10pA14urpxQR7bPx_wSpQVJRWT4wC9Cwl" }),
  lecture("app-development", 53, "Зображення основних графічних об’єктів у Python", { file: "18cmd-jkkqcpJ4ntrXOYZJrg83sJ7dEZe", slides:"" }),
  practical("app-development", 60, "Створення графічних примітивів у Python з використанням бібліотеки Tkinter", { file: "1ZuFKxF490K2Qjw0_5LkgQXYtOxkN_MG8" }),
  practical("app-development", 61, "Створення складних графічних об'єктів у Python (Tkinter Canvas)", { file: "16t2NQAuX2-7Y19skTXBWASNfWidwdoUY" }),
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
