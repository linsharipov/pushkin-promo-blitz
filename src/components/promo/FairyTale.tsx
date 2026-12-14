import { MapPin } from "lucide-react";
import { branchMapUrl } from "./venues";
import { DateButtons } from "./DateButtons";
import { Poster } from "./Poster";
import { LETTER, infoFor, upcomingOf } from "./shows";
import { useNow } from "./useNow";

export function FairyTale() {
  const now = useNow();
  const sessions = upcomingOf(LETTER, now);
  const info = infoFor(LETTER);
  if (sessions.length === 0 || !info) return null;
  return (
    <section id="kids" className="border-t border-border bg-night">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center">
        <Poster info={info} className="aspect-[4/5] rounded-2xl md:order-2" />
        <div>
          <span className="inline-flex rounded-full bg-burgundy px-3 py-1 text-xs font-semibold text-burgundy-foreground">Новогодняя музыкальная сказка · Филиал</span>
          <div className="mt-3"><span className="inline-flex items-center gap-2 rounded-full border border-accent px-3 py-2 text-sm font-semibold text-accent"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />Филиал театра · Сытинский переулок, 3, стр. 5</span></div>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-accent sm:text-5xl">Большое приключение одного маленького письма</h2>
          <p className="mt-3 font-display text-2xl">«Письмо для Деда Мороза»</p>
          <p className="mt-4 leading-relaxed text-foreground/85">Маша, Петя, Катя и Саша ждут Новый год, но ёлки у них нет. Дети пишут Деду Морозу и просят Снеговика отнести послание в сказочный лес. Сможет ли он преодолеть все трудности на своём пути?..</p>
          <p className="mt-3 leading-relaxed text-foreground/85">Сказка в камерном пространстве Филиала: до сцены несколько шагов, а в зале меньше ста зрителей.</p>
          <ul className="mt-5 space-y-1 text-sm text-foreground/75">
            <li className="font-semibold text-foreground">5, 6 и 7 января · 11:00 и 14:00</li>
            <li>Филиал · Сытинский переулок, 3, стр. 5</li>
            <li>Для дошкольников и младших школьников</li>
          </ul>
          <div className="mt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent px-3 py-2 text-sm font-semibold text-accent"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />Филиал театра · Сытинский переулок, 3, стр. 5</span>
            <div className="mt-3"><DateButtons list={sessions} /></div>
          </div>
          <p className="mt-3 text-sm text-foreground/85">Спектакль идёт в Филиале театра, а не на Основной сцене.</p>
          <a href={branchMapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />Построить маршрут</a>
        </div>
      </div>
    </section>
  );
}
