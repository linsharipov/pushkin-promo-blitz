import krause from "@/assets/posters/krause.webp";
import scarletFlower from "@/assets/posters/scarlet-flower.webp";
import threeIvans from "@/assets/posters/three-ivans-stage.webp";
import mousetrap from "@/assets/posters/mousetrap.webp";
import servant from "@/assets/posters/servant.webp";
import shakespeare from "@/assets/posters/shakespeare.webp";
import handsomeMan from "@/assets/posters/handsome-man.webp";
import inspector from "@/assets/posters/inspector.webp";
import tartuffe from "@/assets/posters/tartuffe.webp";

import figaro from "@/assets/posters/figaro.webp";
import letter from "@/assets/posters/letter-ded-moroz.webp";

// Replace the matching .webp file to swap a show photo; crops remain per-show.
export type Category = "kids" | "love" | "comedy" | "detective";
export type Stage = "Основная сцена" | "Филиал";

export type ShowInfo = {
  title: string;
  categories: Category[];
  badge: string;
  invite: string;
  description: string;
  poster?: string;
  posterPosition?: string;
  posterWidth?: number;
  posterHeight?: number;
};

export type Performance = { start: string; stage: Stage; title: string; href: string; badge?: string };

const posterSizes: Record<string, readonly [number, number]> = {
  [krause]: [892, 1390],
  [scarletFlower]: [1054, 1600],
  [threeIvans]: [678, 974],
  [mousetrap]: [598, 1042],
  [servant]: [816, 1274],
  [shakespeare]: [708, 1356],
  [handsomeMan]: [1600, 1062],
  [inspector]: [812, 1096],
  [tartuffe]: [978, 1318],
  [letter]: [1600, 1222],
  [figaro]: [1600, 1067],
};
const withPoster = (info: Omit<ShowInfo, "poster">, poster: string): ShowInfo => {
  const size = posterSizes[poster];
  return { ...info, poster, ...(size ? { posterWidth: size[0], posterHeight: size[1] } : {}) };
};

export const LETTER = "Письмо для Деда Мороза";
export const KRAUSE = "Семейка Краузе";

export const showInfo: ShowInfo[] = [
  withPoster({ title: LETTER, categories: ["kids"], badge: "Новогодняя сказка · Филиал", invite: "Подарите детям новогоднее приключение.", description: "Музыкальная сказка для самых юных зрителей и их родителей." }, letter),
  withPoster({ title: KRAUSE, categories: ["comedy"], badge: "Последние показы", invite: "Успейте познакомиться или встретиться ещё раз.", description: "Современная комедия с детективной линией: герои учатся встречать сюрпризы жизни с улыбкой." }, krause),
  withPoster({ title: "Аленький цветочек", categories: ["kids"], badge: "Сказка", invite: "Покажите детям сказку, которую любите сами.", description: "Сказка Аксакова про верность и милосердие — и про чудеса, на которые способна настоящая любовь." }, scarletFlower),
  withPoster({ title: "Три Ивана", categories: ["kids"], badge: "Музыкальная сказка", invite: "Отправляйтесь за приключениями всей семьёй.", description: "Яркая музыкальная сказка о том, что героями не рождаются, а становятся." }, threeIvans),
  withPoster({ title: "Влюблённый Шекспир", categories: ["love"], badge: "Единственный показ", invite: "Пригласите на свидание — в театр.", description: "Романтическая история: молодой гений находит вдохновение благодаря любви.", posterPosition: "50% 20%" }, shakespeare),
  withPoster({ title: "Женитьба Фигаро", categories: ["love", "comedy"], badge: "Два вечера", invite: "Добавьте в каникулы красивой неразберихи.", description: "Лёгкая, изящная комедия, в которой ловкий Фигаро опять обыгрывает всех." }, figaro),
  withPoster({ title: "Красавец мужчина", categories: ["comedy"], badge: "Единственный показ", invite: "Внешность обманчива. Вечер обещает быть интересным.", description: "Комедия Островского о красоте, обмане и любви в новом прочтении." }, handsomeMan),
  withPoster({ title: "Слуга двух господ", categories: ["comedy"], badge: "Единственный показ", invite: "Соберите друзей. Дальше начнётся представление.", description: "Комедия дель-арте с прыжками на батуте и остроумной импровизацией.", posterPosition: "50% 0%" }, servant),
  withPoster({ title: "Тартюф", categories: ["comedy"], badge: "Последний вечер каникул", invite: "Проверьте, легко ли вас очаровать.", description: "Остроумная и злободневная комедия Мольера: обаятельный лицемер Тартюф искушает и героев, и зал." }, tartuffe),
  withPoster({ title: "Мышеловка", categories: ["detective"], badge: "Единственный показ", invite: "Снег за окном. Подозреваемые — все.", description: "Самый известный детектив Агаты Кристи: сюжет с резкими поворотами и финал, который не угадать.", posterPosition: "50% 5%" }, mousetrap),
  withPoster({ title: "Инспектор пришёл", categories: ["detective"], badge: "Единственный показ", invite: "Для вечера, который продолжится разговором.", description: "Стильный психологический детектив: маленькое зло оборачивается большой трагедией." }, inspector),
];

export const infoFor = (title: string) => showInfo.find((s) => s.title === title);

const BASE = "https://tickets-external.mos.ru/widget/wv2/ticket-selection";
const main = (e: number, p: number) => `${BASE}?eventId=${e}&performanceId=${p}&agentId=museum110_notmos&system_name=pushkin`;
const branch = (p: number) => `${BASE}?eventId=159067&performanceId=${p}&agentId=museum110_notmos`;
const M: Stage = "Основная сцена";
const F: Stage = "Филиал";

export const performances: Performance[] = [
  { start: "2026-12-31T18:00:00+03:00", stage: M, title: KRAUSE, href: main(68690, 59617574) },
  { start: "2027-01-02T19:00:00+03:00", stage: M, title: KRAUSE, href: main(68690, 60719058), badge: "Последний показ" },
  { start: "2027-01-03T12:00:00+03:00", stage: M, title: "Аленький цветочек", href: main(90922, 60719040) },
  { start: "2027-01-03T19:00:00+03:00", stage: M, title: "Мышеловка", href: main(68652, 60823571) },
  { start: "2027-01-04T12:00:00+03:00", stage: M, title: "Три Ивана", href: main(71670, 60719049) },
  { start: "2027-01-04T19:00:00+03:00", stage: M, title: "Слуга двух господ", href: main(68708, 60824001) },
  { start: "2027-01-05T11:00:00+03:00", stage: F, title: LETTER, href: branch(63005127) },
  { start: "2027-01-05T14:00:00+03:00", stage: F, title: LETTER, href: branch(63328831) },
  { start: "2027-01-05T19:00:00+03:00", stage: M, title: "Влюблённый Шекспир", href: main(68640, 60824043) },
  { start: "2027-01-06T11:00:00+03:00", stage: F, title: LETTER, href: branch(63328834) },
  { start: "2027-01-06T14:00:00+03:00", stage: F, title: LETTER, href: branch(63328837) },
  { start: "2027-01-06T19:00:00+03:00", stage: M, title: "Женитьба Фигаро", href: main(71672, 60835785) },
  { start: "2027-01-07T11:00:00+03:00", stage: F, title: LETTER, href: branch(63328842) },
  { start: "2027-01-07T14:00:00+03:00", stage: F, title: LETTER, href: branch(63328845) },
  { start: "2027-01-07T19:00:00+03:00", stage: M, title: "Женитьба Фигаро", href: main(71672, 60835871) },
  { start: "2027-01-08T19:00:00+03:00", stage: M, title: "Красавец мужчина", href: main(71673, 60836761) },
  { start: "2027-01-09T12:00:00+03:00", stage: M, title: "Три Ивана", href: main(71670, 60719054) },
  { start: "2027-01-09T19:00:00+03:00", stage: M, title: "Инспектор пришёл", href: main(73630, 60720167) },
  { start: "2027-01-10T12:00:00+03:00", stage: M, title: "Аленький цветочек", href: main(90922, 60719043) },
  { start: "2027-01-10T19:00:00+03:00", stage: M, title: "Тартюф", href: main(71607, 60837812) },
];

/** Performances whose start time has not yet passed, in chronological order. */
export function upcoming(now: number, list: Performance[] = performances): Performance[] {
  return list
    .filter((p) => Date.parse(p.start) > now)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}

export const upcomingOf = (title: string, now: number) => upcoming(now).filter((p) => p.title === title);

/* ---------- Quiz ---------- */
export type Company = "kids" | "couple" | "friends" | "family";
export type Mood = "laugh" | "love" | "mystery" | "miracle";
export type QuizResult = { key: "fairy" | "love" | "comedy" | "detective"; text: string; titles: string[] };

const RESULTS: Record<QuizResult["key"], QuizResult> = {
  fairy: { key: "fairy", text: "Ваш сюжет — сказка. Тот случай, когда дети и взрослые смотрят в одну сторону.", titles: [LETTER, "Аленький цветочек", "Три Ивана"] },
  love: { key: "love", text: "Ваш сюжет — о любви. Осталось пригласить того, с кем хочется его посмотреть.", titles: ["Влюблённый Шекспир", "Женитьба Фигаро"] },
  comedy: { key: "comedy", text: "Ваш сюжет — комедия. Зовите тех, с кем смешнее всего.", titles: [KRAUSE, "Слуга двух господ", "Красавец мужчина", "Тартюф"] },
  detective: { key: "detective", text: "Ваш сюжет — детектив. Версии можно строить вслух только после финала.", titles: ["Мышеловка", "Инспектор пришёл"] },
};

export function quizResult(company: Company, mood: Mood): QuizResult {
  if (company === "kids" || mood === "miracle") return RESULTS.fairy;
  if (mood === "love") return RESULTS.love;
  if (mood === "laugh") return RESULTS.comedy;
  return RESULTS.detective;
}

/** Titles to show for a result: the matching ones still on, or the whole remaining programme. */
export function resultTitles(result: QuizResult, now: number): { titles: string[]; fallback: boolean } {
  const left = upcoming(now);
  const matching = result.titles.filter((t) => left.some((p) => p.title === t));
  if (matching.length > 0) return { titles: matching, fallback: false };
  return { titles: [...new Set(left.map((p) => p.title))], fallback: true };
}

/* ---------- Dates (Moscow time) ---------- */
const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const WEEKDAYS = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
const msk = (iso: string) => new Date(Date.parse(iso) + 3 * 3600_000);

export const dayKey = (iso: string) => msk(iso).toISOString().slice(0, 10);
export const timeOf = (iso: string) => msk(iso).toISOString().slice(11, 16);
export function dayLabel(iso: string) {
  const d = msk(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()] ?? ""}, ${WEEKDAYS[d.getUTCDay()] ?? ""}`;
}
export function sessionLabel(iso: string) {
  const d = msk(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()] ?? ""}, ${timeOf(iso)}`;
}
