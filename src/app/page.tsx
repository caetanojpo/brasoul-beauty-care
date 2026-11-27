import About from "@/features/about";
import Contact from "@/features/contact";
import Footer from "@/features/footer";
import { Navbar } from "@/features/navbar";
import { Header } from "@/features/header/Header";
import PreFooter from "@/features/preFooter";
import Pillars from "@/features/pillars";
import { SoulBrazilSection } from "@/features/soulBrazil";
import { RadiantLine } from "@/features/radiantLine";
import { SublimeLine } from "@/features/sublimeLine";
import { RegenerLine, RenewLine, CureLine, BoosterLine } from "@/features/productLines";
import { DailyGlow } from "@/features/dailyGlow";
import LanguageModal from "@/components/modal/LanguageModal";
import SkipLink from "@/components/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <LanguageModal />
      <Navbar />
      <main id="conteudo">
      <Header />
      <SoulBrazilSection />
      <RadiantLine />
      <SublimeLine />
      <RegenerLine />
      <RenewLine />
      <CureLine />
      <BoosterLine />
      <DailyGlow />
      <Pillars />
      <About />
      <Contact />
      </main>
      <PreFooter />
      <Footer />
    </>
  );
}
