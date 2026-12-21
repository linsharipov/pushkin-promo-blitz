import { useEffect, useRef, useState } from "react";
import { DateButtons } from "./DateButtons";
import { Poster } from "./Poster";
import { infoFor, quizResult, resultTitles, upcomingOf, type Company, type Mood } from "./shows";
import { useNow } from "./useNow";

const Q1: [Company, string][] = [["kids", "С детьми"], ["couple", "Вдвоём"], ["friends", "С друзьями"], ["family", "С родителями или всей семьёй"]];
const Q2: [Mood, string][] = [["laugh", "Смеяться"], ["love", "Влюбиться в историю"], ["mystery", "Разгадывать тайну"], ["miracle", "Поверить в чудо"]];

type Step = { s: "intro" } | { s: "q1" } | { s: "q2"; company: Company } | { s: "result"; company: Company; mood: Mood };

export function Quiz() {
  const [step, setStep] = useState<Step>({ s: "intro" });
  const now = useNow();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const start = () => setStep({ s: "q1" });
    window.addEventListener("quiz:start", start);
    return () => window.removeEventListener("quiz:start", start);
  }, []);

  const option = "w-full rounded-xl border border-accent/40 bg-card px-5 py-4 text-left text-base font-medium transition-colors hover:border-accent hover:bg-accent/10";

  return (
    <section id="quiz" className="border-t border-border bg-background">
      <div ref={ref} className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-center font-display text-4xl font-semibold text-accent sm:text-5xl">Какой спектакль подойдёт именно вам?</h2>
        {step.s === "intro" && (
          <div className="mt-4 text-center">
            <p className="text-foreground/80">Чтобы увидеть подборку, ответьте на два вопроса.</p>
            <button type="button" onClick={() => setStep({ s: "q1" })} className="mt-6 rounded-full bg-gold px-8 py-3.5 font-semibold text-primary-foreground shadow-glow">
              Начать
            </button>
          </div>
        )}
        {step.s === "q1" && (
          <fieldset className="mx-auto mt-8 max-w-xl">
            <legend className="mb-4 text-center text-sm uppercase tracking-widest text-foreground/60">Вопрос 1 из 2</legend>
            <p className="mb-5 text-center font-display text-3xl font-semibold">С кем вы идёте?</p>
            <div className="grid gap-3">
              {Q1.map(([v, l]) => (
                <button key={v} type="button" className={option} onClick={() => setStep({ s: "q2", company: v })}>{l}</button>
              ))}
            </div>
          </fieldset>
        )}
        {step.s === "q2" && (
          <fieldset className="mx-auto mt-8 max-w-xl">
            <legend className="mb-4 text-center text-sm uppercase tracking-widest text-foreground/60">Вопрос 2 из 2</legend>
            <p className="mb-5 text-center font-display text-3xl font-semibold">Чего хочется от вечера?</p>
            <div className="grid gap-3">
              {Q2.map(([v, l]) => (
                <button key={v} type="button" className={option} onClick={() => setStep({ s: "result", company: step.company, mood: v })}>{l}</button>
              ))}
            </div>
          </fieldset>
        )}
        {step.s === "result" && (() => {
          const result = quizResult(step.company, step.mood);
          const { titles, fallback } = resultTitles(result, now);
          return (
            <div className="mt-8">
              <h3 className="text-center font-display text-3xl font-semibold sm:text-4xl">Ваш праздничный сюжет</h3>
              <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-foreground/85">{result.text}</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {titles.map((t) => {
                  const info = infoFor(t);
                  if (!info) return null;
                  return (
                    <article key={t} className="overflow-hidden rounded-2xl border border-border bg-card">
                      <Poster info={info} className="aspect-[4/3]" />
                      <div className="p-5">
                        <h4 className="font-display text-2xl font-semibold text-accent">{t}</h4>
                        <p className="mt-1 text-sm text-foreground/75">{info.invite}</p>
                        <div className="mt-4"><DateButtons list={upcomingOf(t, now)} /></div>
                      </div>
                    </article>
                  );
                })}
              </div>
              {fallback && titles.length === 0 && <p className="mt-6 text-center text-foreground/70">Программа праздников завершилась.</p>}
              <div className="mt-8 flex flex-col items-center gap-3">
                <a href="#schedule" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-primary-foreground">Посмотреть всё расписание</a>
                <button type="button" onClick={() => setStep({ s: "q1" })} className="text-sm text-accent underline underline-offset-4">Пройти ещё раз</button>
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
