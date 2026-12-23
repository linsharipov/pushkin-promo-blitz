import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/promo/Header";
import { VpnNotice } from "@/components/promo/VpnNotice";
import { Hero } from "@/components/promo/Hero";
import { Quiz } from "@/components/promo/Quiz";
import { FairyTale } from "@/components/promo/FairyTale";
import { Krause } from "@/components/promo/Krause";
import { Schedule } from "@/components/promo/Schedule";
import { Memories, Practical, FinalCta, MobileBar } from "@/components/promo/Closing";
import { Footer } from "@/components/promo/Footer";

const TITLE = "Праздники с хорошим сюжетом — Новый год и каникулы в Театре Пушкина";
const DESCRIPTION = "31 декабря — 10 января в Театре Пушкина: комедии, детективы и сказки для всей семьи. Расписание, билеты и тест «Какой спектакль подойдёт именно вам?».";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.promo-teatrpushkin.ru/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://www.promo-teatrpushkin.ru/" }],
  }),
  component: HolidayLanding,
});

function HolidayLanding() {
  return (
    <div className="min-h-screen bg-background pb-20 text-foreground md:pb-0">
      <Header />
      <VpnNotice />
      <main>
        <Hero />
        <Quiz />
        <FairyTale />
        <Krause />
        <Schedule />
        <Memories />
        <Practical />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </div>
  );
}
