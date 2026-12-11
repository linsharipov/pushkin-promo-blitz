import krause from "@/assets/posters/krause.jpg";
import scarletFlower from "@/assets/posters/scarlet-flower.jpg";
import threeIvans from "@/assets/posters/three-ivans-stage.png";
import mousetrap from "@/assets/posters/mousetrap.jpg";
import servant from "@/assets/posters/servant.jpg";
import shakespeare from "@/assets/posters/shakespeare.jpg";
import handsomeMan from "@/assets/posters/handsome-man.jpg";
import inspector from "@/assets/posters/inspector.jpg";
import tartuffe from "@/assets/posters/tartuffe.jpg";

// Photos that do not exist yet: drop a file named figaro.jpg or letter-ded-moroz.jpg
// (also .png/.webp) into src/assets/posters and the card picks it up automatically.
const pending = import.meta.glob<string>("/src/assets/posters/{figaro,letter-ded-moroz}.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const pendingPoster = (name: string) =>
  Object.entries(pending).find(([path]) => path.includes(`/${name}.`))?.[1];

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
};

export type Performance = { start: string; stage: Stage; title: string; href: string };

const withPoster = (info: Omit<ShowInfo, "poster">, poster: string | undefined): ShowInfo =>
  poster ? { ...info, poster } : info;

export const LETTER = "Письмо для Деда Мороза";
export const KRAUSE = "Семейка Краузе";

export const showInfo: ShowInfo[] = [
  withPoster({ title: LETTER, categories: ["kids"], badge: "Новогодняя сказка · Филиал", invite: "Подарите детям встречу с новогодней сказкой.", description: "Музыкальная новогодняя сказка для самых юных зрителей и их родителей." }, pendingPoster("letter-ded-moroz")),
  withPoster({ title: KRAUSE, categories: ["comedy"], badge: "Последние показы", invite: "Успейте познакомиться — или встретиться ещё раз.", description: "Современная комедия с детективной линией: герои учатся встречать сюрпризы жизни с улыбкой." }, krause),
  withPoster({ title: "Аленький цветочек", categories: ["kids"], badge: "Сказка", invite: "Покажите детям сказку, которую любите сами.", description: "Сказка Аксакова про верность и милосердие — и про чудеса, на которые способна настоящая любовь." }, scarletFlower),
  withPoster({ title: "Три Ивана", categories: ["kids"], badge: "Музыкальная сказка", invite: "Отправляйтесь за приключениями всей семьёй.", description: "Яркая сказка с музыкой: героем не рождаются, им становятся." }, threeIvans),
  withPoster({ title: "Влюблённый Шекспир", categories: ["love"], badge: "Единственный показ", invite: "Пригласите на свидание — в театр.", description: "Романтическая история: молодой гений находит вдохновение в любви.", posterPosition: "50% 20%" }, shakespeare),
  withPoster({ title: "Женитьба Фигаро", categories: ["love", "comedy"], badge: "Два вечера", invite: "Добавьте в каникулы красивой неразберихи.", description: "Лёгкая, изящная комедия, в которой ловкий Фигаро опять обыгрывает всех." }, pendingPoster("figaro")),
  withPoster({ title: "Красавец мужчина", categories: ["comedy"], badge: "Единственный показ", invite: "Внешность обманчива. Вечер обещает быть интересным.", description: "Комедия Островского о красоте, обмане и любви в новом прочтении." }, handsomeMan),
  withPoster({ title: "Слуга двух господ", categories: ["comedy"], badge: "Единственный показ", invite: "Соберите друзей. Дальше начнётся представление.", description: "Балаган в духе скоморохов: батут, прыжки и остроумная импровизация.", posterPosition: "50% 0%" }, servant),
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
  { start: "2027-01-02T19:00:00+03:00", stage: M, title: KRAUSE, href: main(68690, 60719058) },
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
