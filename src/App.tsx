import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { SelectorRow } from "./components/SelectorRow";
import { IntroBlock } from "./components/IntroBlock";
import { WorkGrid } from "./components/WorkGrid";
import { MetricsStrip } from "./components/MetricsStrip";
import { ExperienceSection } from "./components/ExperienceSection";
import { Testimonials } from "./components/Testimonials";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { PageAmbient } from "./components/PageAmbient";
import { SmoothScroll } from "./components/SmoothScroll";
import "./styles/global.css";

export default function App() {
  return (
  <>
      <SmoothScroll />
      <PageAmbient />
      <ScrollProgress />
    <div className="page-shell">
      <Nav />
      <main>
        <Hero />
        <SelectorRow />
        <IntroBlock />
        <WorkGrid />
        <MetricsStrip />
        <ExperienceSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  </>
  );
}