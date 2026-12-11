import type { Performance } from "./shows";
import { sessionLabel } from "./shows";

export function DateButtons({ list }: { list: Performance[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((p) => (
        <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer"
          className="rounded-full border border-accent/60 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground">
          {sessionLabel(p.start)}
        </a>
      ))}
    </div>
  );
}
