import { Poster } from "./Poster";
import { KRAUSE, dayKey, infoFor, upcomingOf } from "./shows";
import { useNow } from "./useNow";

export function Krause() {
  const now = useNow();
  const left = upcomingOf(KRAUSE, now);
  const info = infoFor(KRAUSE);
  if (left.length === 0 || !info) return null;
  const nye = left.find((p) => dayKey(p.start) === "2026-12-31");
  const jan2 = left.find((p) => dayKey(p.start) === "2027-01-02");
  return (
    <section id="krause" className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center">
        <Poster info={info} className="aspect-[4/5] rounded-2xl" />
        <div>
          <span className="inline-flex rounded-full bg-burgundy px-3 py-1 text-xs font-semibold text-burgundy-foreground">Последние показы</span>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-accent sm:text-5xl">Проводите год с «Семейкой Краузе»</h2>
          <p className="mt-4 leading-relaxed text-foreground/85">Современная комедия с детективной линией — о том, как встречать сюрпризы жизни с улыбкой. Десять лет в репертуаре! На каникулах спектакль сыграют в последний раз.</p>
          {nye && (
            <div className="mt-6 rounded-2xl border border-accent/60 bg-burgundy p-5">
              <p className="font-display text-xl font-semibold text-accent">31 декабря · 18:00 — завершите год в театре и успейте к бою курантов.</p>
              <a href={nye.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full bg-gold px-6 py-3 font-semibold text-primary-foreground">Билеты на 31 декабря</a>
            </div>
          )}
          {jan2 && (
            <div className="mt-4 rounded-2xl border border-border bg-card p-5">
              <span className="mb-2 inline-flex rounded-full bg-burgundy px-3 py-1 text-xs font-semibold text-burgundy-foreground">Последний показ</span>
              <p className="font-display text-xl font-semibold">2 января · 19:00 — начните каникулы с комедии.</p>
              <a href={jan2.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-full border border-accent px-6 py-3 font-semibold text-accent hover:bg-accent/10">Билеты на 2 января</a>
            </div>
          )}
          <p className="mt-4 text-sm text-foreground/60">Основная сцена</p>
        </div>
      </div>
    </section>
  );
}
