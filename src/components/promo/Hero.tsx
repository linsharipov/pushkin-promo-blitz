import { MapPin } from "lucide-react";
import { SnowGlobe } from "./SnowGlobe";
import { KRAUSE, upcomingOf } from "./shows";
import { useNow } from "./useNow";

export const startQuiz = () => window.dispatchEvent(new Event("quiz:start"));

export function Hero() {
  const now = useNow();
  const showBadge = upcomingOf(KRAUSE, now).length > 0;
  return (
    <section id="top" className="relative isolate overflow-hidden bg-night">
      <div className="snowfall pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-14 pt-8 sm:px-6 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-20">
        <div className="order-2 text-center md:order-1 md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
            Новый год и каникулы в Театре Пушкина · 31 декабря — 10 января
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] text-accent sm:text-7xl">
            Праздники с хорошим сюжетом
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg md:mx-0">
            Выберите спектакль, который станет вашей праздничной историей.
          </p>
          <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center md:justify-start">
            <a href="#schedule" className="inline-flex rounded-full bg-gold px-7 py-3.5 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              Расписание и билеты
            </a>
            <div className="flex flex-col items-center">
              <a href="#quiz" onClick={startQuiz} className="inline-flex rounded-full border border-accent/70 px-7 py-3.5 font-semibold text-accent transition-colors hover:bg-accent/10">
                Подобрать мой спектакль
              </a>
              <span className="mt-1.5 text-xs text-foreground/60">2 вопроса · 20 секунд</span>
            </div>
          </div>
          {showBadge && (
            <a href="#krause" className="mt-7 inline-flex rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-burgundy-foreground sm:text-sm">
              31 декабря · 18:00 · «Семейка Краузе» — последние показы
            </a>
          )}
        </div>
        <div className="order-1 mx-auto w-full max-w-[260px] sm:max-w-[340px] md:order-2 md:max-w-[440px]">
          <SnowGlobe className="drop-shadow-[0_20px_50px_rgb(242_182_61_/_0.25)]" />
          <div className="mt-3 text-center">
            <a href="#visit" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />Тверской бульвар, 23
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
