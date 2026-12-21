import { useMemo, useState } from "react";
import { Poster } from "./Poster";
import { dayKey, dayLabel, infoFor, timeOf, upcoming, type Category } from "./shows";
import { useNow } from "./useNow";

const FILTERS: [Category | "all", string][] = [["all", "Все спектакли"], ["kids", "С детьми"], ["love", "О любви"], ["comedy", "Комедии"], ["detective", "Детективы"]];
const REST_DAY = "2027-01-01";

export function Schedule() {
  const now = useNow();
  const [filter, setFilter] = useState<Category | "all">("all");

  const days = useMemo(() => {
    const list = upcoming(now).filter((p) => filter === "all" || (infoFor(p.title)?.categories.includes(filter) ?? false));
    const map = new Map<string, typeof list>();
    for (const p of list) map.set(dayKey(p.start), [...(map.get(dayKey(p.start)) ?? []), p]);
    return [...map.entries()];
  }, [now, filter]);

  const showRest = filter === "all" && now < Date.parse("2027-01-02T00:00:00+03:00");
  const restIndex = days.findIndex(([d]) => d > REST_DAY);

  const rest = (
    <p key="rest" className="py-6 text-center font-display text-xl text-foreground/60">1 января театр отдыхает вместе с вами</p>
  );

  return (
    <section id="schedule" className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-4xl font-semibold leading-tight text-accent sm:text-5xl">Выберите свой спектакль</h2>
        <p className="mt-3 max-w-2xl text-foreground/80">Сказка для всей семьи, комедия для встречи с друзьями или романтическая история, которую хочется посмотреть вдвоём.</p>

        <div className="sticky top-[60px] z-30 -mx-4 mt-8 flex gap-2 overflow-x-auto bg-background/90 px-4 py-3 backdrop-blur sm:mx-0 sm:flex-wrap sm:px-0">
          {FILTERS.map(([v, l]) => (
            <button key={v} type="button" aria-pressed={filter === v} onClick={() => setFilter(v)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === v ? "border-accent bg-accent text-accent-foreground" : "border-border text-foreground/80 hover:border-accent/70"}`}>
              {l}
            </button>
          ))}
        </div>

        {days.length === 0 && <p className="mt-10 text-center text-foreground/60">В этой подборке показов больше нет.</p>}
        <div className="mt-6">
          {days.map(([day, list], i) => (
            <div key={day}>
              {showRest && i === restIndex && rest}
              <h3 className="mt-8 border-b border-border pb-2 font-display text-2xl font-semibold first-letter:uppercase">{dayLabel(list[0]?.start ?? "")}</h3>
              <div className="mt-4 grid gap-5">
                {list.map((p) => {
                  const info = infoFor(p.title);
                  if (!info) return null;
                  return (
                    <article key={p.href} className="grid overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-[280px_minmax(0,1fr)]">
                      <Poster info={info} className="aspect-[4/3] sm:aspect-auto sm:min-h-[220px]" />
                      <div className="flex flex-col p-5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <span className="font-display text-2xl font-semibold text-accent">{timeOf(p.start)}</span>
                          <span className={p.stage === "Филиал" ? "rounded-full border border-accent px-2.5 py-1 font-semibold text-accent" : "text-foreground/65"}>{p.stage === "Филиал" ? "Филиал · Сытинский пер., 3, стр. 5" : p.stage}</span>
                          <span className="rounded-full bg-burgundy px-2.5 py-0.5 text-xs font-semibold text-burgundy-foreground">{p.badge ?? info.badge}</span>
                        </div>
                        <h4 className="mt-2 font-display text-3xl font-semibold leading-tight">{p.title}</h4>
                        <p className="mt-1 text-accent/90">{info.invite}</p>
                        <p className="mt-2 text-sm leading-relaxed text-foreground/75">{info.description}</p>
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex self-start rounded-full bg-gold px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
                          Купить билеты
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
          {showRest && restIndex === -1 && days.length > 0 && rest}
        </div>
      </div>
    </section>
  );
}
