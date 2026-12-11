import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#schedule", label: "Расписание" },
  { href: "#quiz", label: "Подобрать спектакль" },
  { href: "#kids", label: "Детям" },
  { href: "#visit", label: "Как добраться" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-background/90 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_1px_0_0_var(--color-border)]" : ""}`}>
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="shrink-0">
          <Logo invert className="h-9 sm:h-10" />
        </a>
        <nav className="ml-auto hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/85 transition-colors hover:text-accent">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+74956941289" className="ml-auto hidden items-center gap-1.5 text-sm text-foreground/75 hover:text-accent md:inline-flex lg:ml-0">
          <Phone className="h-3.5 w-3.5" /> +7 495 694-12-89
        </a>
        <a href="#schedule" className="ml-auto inline-flex items-center rounded-full bg-gold px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 md:ml-0">
          Билеты
        </a>
      </div>
    </header>
  );
}
