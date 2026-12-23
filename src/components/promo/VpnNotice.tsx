import { useEffect, useState } from "react";
import { Info, X } from "lucide-react";
import { isVpnNoticeDismissed, rememberVpnNoticeDismissal } from "./VpnNotice.storage";

export function VpnNotice() {
  const [visible, setVisible] = useState(false);
  const [top, setTop] = useState(80);

  useEffect(() => {
    if (isVpnNoticeDismissed(() => window.sessionStorage)) return;

    const header = document.querySelector("header");
    const updateTop = () => setTop((header?.getBoundingClientRect().bottom ?? 68) + 12);
    updateTop();
    const observer = new ResizeObserver(updateTop);
    if (header) observer.observe(header);
    window.addEventListener("resize", updateTop);
    const timer = window.setTimeout(() => setVisible(true), 500);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  function dismiss() {
    setVisible(false);
    rememberVpnNoticeDismissal(() => window.sessionStorage);
  }

  if (!visible) return null;

  return (
    <div
      role="status"
      style={{ top }}
      className="fixed inset-x-4 z-[60] mx-auto flex max-w-[560px] items-center gap-3 rounded-2xl border border-accent/40 bg-card py-3 pl-4 pr-2 text-foreground shadow-lg animate-in fade-in slide-in-from-top-2 duration-300 motion-reduce:animate-none"
    >
      <Info aria-hidden="true" className="h-6 w-6 shrink-0 text-accent" />
      <p className="min-w-0 flex-1 text-sm leading-5 sm:text-base sm:leading-6">
        Для корректной работы сайта рекомендуем отключить VPN
      </p>
      <button
        type="button"
        aria-label="Закрыть уведомление"
        onClick={dismiss}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <X aria-hidden="true" className="h-5 w-5" />
      </button>
    </div>
  );
}