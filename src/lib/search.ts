import {
  materials,
  getSection,
  typeLabels,
  type Material,
  type MaterialType,
} from "@/data/materials";

// Нижній регістр і один вид апострофа: «об’єкт», «об'єкт», «обʼєкт» — те саме.
// Кожен символ замінюється рівно одним, тож позиції збігаються з оригіналом
// (це потрібно для підсвічування).
export function normalize(text: string): string {
  return text.toLowerCase().replace(/[’ʼ`‘]/g, "'");
}

// Слова, що задають тип: «лекція 5», «пр 3», «практична цикли»
function typeOf(t: string): MaterialType | null {
  if (/^(л|лек|лекц|лекці[яїюй]?)$/.test(t)) return "lecture";
  if (/^(пр|пз|практ\S*)$/.test(t)) return "practical";
  return null;
}

interface Entry {
  material: Material;
  title: string; // нормалізована назва
  rest: string; // усе інше, за чим шукаємо
}

// Готуємо рядки для пошуку один раз, при завантаженні модуля
const index: Entry[] = materials.map((m) => {
  const section = getSection(m.section);
  return {
    material: m,
    title: normalize(m.title),
    rest: normalize(
      [
        typeLabels[m.type],
        m.description ?? "",
        section ? `розділ ${section.number} ${section.title}` : "",
      ].join(" "),
    ),
  };
});

// Розбиваємо запит на слова
export function tokenize(query: string): string[] {
  return normalize(query).split(/\s+/).filter(Boolean);
}

const isNumber = (t: string) => /^\d+([.,]\d+)?$/.test(t);

// Грубо відкидаємо закінчення, щоб «цикли» знаходило «циклами», а
// «функціями» — «функції». Лишаємо щонайменше 4 літери.
function stem(t: string): string {
  if (t.length < 5) return t;
  return t.slice(0, Math.max(4, t.length - (t.length >= 7 ? 3 : 2)));
}

// Кожне слово запиту має десь знайтись. Число шукає точний номер матеріалу
// (щоб «1» не знаходило 10–19), а «лекція» / «пр» — лише цей тип.
// Збіг у назві важить більше, ніж в описі.
export function searchMaterials(query: string): Material[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const found: { material: Material; score: number; order: number }[] = [];

  index.forEach((entry, order) => {
    let score = 0;
    for (const t of tokens) {
      const type = typeOf(t);
      if (type) {
        if (entry.material.type !== type) return;
      } else if (isNumber(t)) {
        if (entry.material.number !== Number(t.replace(",", "."))) return;
        score += 5;
      } else if (entry.title.startsWith(t) || entry.title.includes(" " + t)) {
        score += 4; // слово в назві з початку
      } else if (entry.title.includes(t)) {
        score += 3; // точний збіг усередині назви
      } else if (entry.title.includes(stem(t))) {
        score += 2; // інша форма слова в назві
      } else if (entry.rest.includes(stem(t))) {
        score += 1; // знайшлося в описі, розділі чи типі
      } else {
        return; // слово не знайшлося, матеріал не підходить
      }
    }
    found.push({ material: entry.material, score, order });
  });

  // Спершу кращі збіги, а за однакових — порядок робочої програми
  return found
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((f) => f.material);
}

// Ділить назву на шматки, щоб підсвітити знайдені слова
export function highlight(
  title: string,
  tokens: string[],
): { text: string; match: boolean }[] {
  const lower = normalize(title);
  const marked = new Array<boolean>(title.length).fill(false);

  for (const token of tokens) {
    if (isNumber(token) || typeOf(token)) continue;
    const t = stem(token);
    let from = lower.indexOf(t);
    while (from !== -1) {
      marked.fill(true, from, from + t.length);
      from = lower.indexOf(t, from + t.length);
    }
  }

  const parts: { text: string; match: boolean }[] = [];
  for (let i = 0; i < title.length; i++) {
    const last = parts[parts.length - 1];
    if (last && last.match === marked[i]) last.text += title[i];
    else parts.push({ text: title[i], match: marked[i] });
  }
  return parts;
}