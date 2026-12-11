import { MapPin } from "lucide-react";

export function Memories() {
  return (
    <section className="border-t border-border bg-night">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-4xl font-semibold italic text-accent sm:text-6xl">«Помнишь, как мы ходили в театр?»</h2>
        <p className="mt-6 text-lg leading-relaxed text-foreground/85">Детский восторг, смех рядом, разговор после спектакля. Из таких вечеров и складываются самые тёплые воспоминания о праздниках. Позовите тех, с кем давно хотели провести время.</p>
        <a href="#schedule" className="mt-8 inline-flex rounded-full bg-gold px-7 py-3.5 font-semibold text-primary-foreground shadow-glow">Выбрать день</a>
      </div>
    </section>
  );
}

const venues = [
  { name: "Основная сцена", address: "Тверской бульвар, 23", note: "Все спектакли программы, кроме «Письма для Деда Мороза»" },
  { name: "Филиал", address: "Сытинский переулок, 3, стр. 5", note: "«Письмо для Деда Мороза»" },
];
const faq = [
  ["Как купить билеты?", "Выберите спектакль и время, нажмите «Купить билеты» и перейдите к выбору мест."],
  ["Какой спектакль выбрать для ребёнка?", "В семейной программе — «Письмо для Деда Мороза», «Аленький цветочек» и «Три Ивана». «Письмо для Деда Мороза» рекомендовано дошкольникам и младшим школьникам."],
  ["Когда приходить?", "Вход в фойе Основной сцены открывается за час до начала, в Филиале — за 45 минут. В Филиал лучше не опаздывать: зал камерный, после начала спектакля можно не попасть."],
  ["Где проходит новогодняя сказка?", "В Филиале театра: Сытинский переулок, 3, стр. 5. Это в нескольких минутах от Основной сцены."],
];

export function Practical() {
  return (
    <section id="visit" className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-4xl font-semibold text-accent sm:text-5xl">Всё для вашего театрального дня</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {venues.map((v) => (
            <div key={v.name} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-display text-2xl font-semibold">{v.name}</h3>
              <p className="mt-1 text-foreground/85">{v.address}</p>
              <p className="mt-2 text-sm text-foreground/65">{v.note}</p>
              <a href={`https://yandex.ru/maps/?text=${encodeURIComponent(`Москва, ${v.address}`)}`} target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent underline-offset-4 hover:underline">
                <MapPin className="h-4 w-4" /> Построить маршрут
              </a>
            </div>
          ))}
        </div>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold">
                {q}<span className="text-2xl text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-foreground/80">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-night">
      <div className="snowfall pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden />
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-4xl font-semibold text-accent sm:text-6xl">Пусть в планах на праздники будет театр</h2>
        <p className="mt-5 text-lg text-foreground/85">Выберите день. Позовите близких. Ваша праздничная история начинается с билета.</p>
        <a href="#schedule" className="mt-8 inline-flex rounded-full bg-gold px-7 py-3.5 font-semibold text-primary-foreground shadow-glow">Расписание и билеты</a>
      </div>
    </section>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <a href="#schedule" className="flex w-full justify-center rounded-full bg-gold py-3.5 font-semibold text-primary-foreground">Расписание и билеты</a>
    </div>
  );
}
