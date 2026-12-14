import { describe, expect, it } from "vitest";
import { performances, quizResult, resultTitles, upcoming, upcomingOf, type Company, type Mood } from "./shows";

const B = "https://tickets-external.mos.ru/widget/wv2/ticket-selection";
const main = (e: number, p: number) => `${B}?eventId=${e}&performanceId=${p}&agentId=museum110_notmos&system_name=pushkin`;
const branch = (p: number) => `${B}?eventId=159067&performanceId=${p}&agentId=museum110_notmos`;

describe("holiday programme", () => {
  it("has 20 performances", () => expect(performances).toHaveLength(20));

  it("labels only the January 2 Krause performance as the final show", () => {
    const krause = performances.filter((p) => p.title === "Семейка Краузе");
    expect(krause.find((p) => p.start === "2027-01-02T19:00:00+03:00")?.badge).toBe("Последний показ");
    expect(krause.find((p) => p.start === "2026-12-31T18:00:00+03:00")?.badge).toBeUndefined();
    expect(performances.filter((p) => p.badge === "Последний показ")).toHaveLength(1);
  });

  it.each([
    ["2026-12-31T18:00", "Основная сцена", "Семейка Краузе", main(68690, 59617574)],
    ["2027-01-02T19:00", "Основная сцена", "Семейка Краузе", main(68690, 60719058)],
    ["2027-01-03T12:00", "Основная сцена", "Аленький цветочек", main(90922, 60719040)],
    ["2027-01-03T19:00", "Основная сцена", "Мышеловка", main(68652, 60823571)],
    ["2027-01-04T12:00", "Основная сцена", "Три Ивана", main(71670, 60719049)],
    ["2027-01-04T19:00", "Основная сцена", "Слуга двух господ", main(68708, 60824001)],
    ["2027-01-05T11:00", "Филиал", "Письмо для Деда Мороза", branch(63005127)],
    ["2027-01-05T14:00", "Филиал", "Письмо для Деда Мороза", branch(63328831)],
    ["2027-01-05T19:00", "Основная сцена", "Влюблённый Шекспир", main(68640, 60824043)],
    ["2027-01-06T11:00", "Филиал", "Письмо для Деда Мороза", branch(63328834)],
    ["2027-01-06T14:00", "Филиал", "Письмо для Деда Мороза", branch(63328837)],
    ["2027-01-06T19:00", "Основная сцена", "Женитьба Фигаро", main(71672, 60835785)],
    ["2027-01-07T11:00", "Филиал", "Письмо для Деда Мороза", branch(63328842)],
    ["2027-01-07T14:00", "Филиал", "Письмо для Деда Мороза", branch(63328845)],
    ["2027-01-07T19:00", "Основная сцена", "Женитьба Фигаро", main(71672, 60835871)],
    ["2027-01-08T19:00", "Основная сцена", "Красавец мужчина", main(71673, 60836761)],
    ["2027-01-09T12:00", "Основная сцена", "Три Ивана", main(71670, 60719054)],
    ["2027-01-09T19:00", "Основная сцена", "Инспектор пришёл", main(73630, 60720167)],
    ["2027-01-10T12:00", "Основная сцена", "Аленький цветочек", main(90922, 60719043)],
    ["2027-01-10T19:00", "Основная сцена", "Тартюф", main(71607, 60837812)],
  ])("%s %s %s has its own ticket link", (start, stage, title, href) => {
    const p = performances.find((x) => x.start === `${start}:00+03:00` && x.title === title);
    expect(p).toEqual({ start: `${start}:00+03:00`, stage, title, href, ...(start === "2027-01-02T19:00" ? { badge: "Последний показ" } : {}) });
  });

  it("drops a performance once its Moscow start time passes", () => {
    const nye = (now: string) => upcomingOf("Семейка Краузе", Date.parse(now)).length;
    expect(nye("2026-12-31T14:59:00Z")).toBe(2);
    expect(nye("2026-12-31T15:00:00Z")).toBe(1);
    expect(nye("2027-01-02T16:00:00Z")).toBe(0);
  });

  const ALL_MOODS: Mood[] = ["laugh", "love", "mystery", "miracle"];
  it("with children always gives the fairy tale", () => {
    for (const m of ALL_MOODS) expect(quizResult("kids", m).titles).toEqual(["Письмо для Деда Мороза", "Аленький цветочек", "Три Ивана"]);
  });
  it.each<[Company, Mood, string[]]>([
    ["couple", "miracle", ["Письмо для Деда Мороза", "Аленький цветочек", "Три Ивана"]],
    ["couple", "love", ["Влюблённый Шекспир", "Женитьба Фигаро"]],
    ["friends", "laugh", ["Семейка Краузе", "Слуга двух господ", "Красавец мужчина", "Тартюф"]],
    ["family", "mystery", ["Мышеловка", "Инспектор пришёл"]],
  ])("%s + %s gives %j", (c, m, titles) => expect(quizResult(c, m).titles).toEqual(titles));

  it("falls back to the remaining programme when all matching shows have passed", () => {
    const now = Date.parse("2027-01-09T17:00:00Z"); // after Инспектор пришёл 9 Jan 19:00
    const r = resultTitles(quizResult("couple", "mystery"), now);
    expect(r.fallback).toBe(true);
    expect(r.titles).toEqual([...new Set(upcoming(now).map((p) => p.title))]);
  });
});
