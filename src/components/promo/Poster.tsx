import type { ShowInfo } from "./shows";

/** Large show photo, or an elegant typographic card until a photo is added. */
export function Poster({ info, className = "", priority = false }: { info: ShowInfo; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-placeholder ${className}`}>
      {info.poster ? (
        <img
          src={info.poster}
          width={info.posterWidth}
          height={info.posterHeight}
          alt={`Спектакль «${info.title}» — Театр имени Пушкина`}
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ objectPosition: info.posterPosition ?? "50% 50%" }}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="h-px w-12 bg-accent/70" aria-hidden />
          <span className="font-display text-3xl font-semibold leading-tight text-accent sm:text-4xl">{info.title}</span>
          <span className="h-px w-12 bg-accent/70" aria-hidden />
        </div>
      )}
    </div>
  );
}
