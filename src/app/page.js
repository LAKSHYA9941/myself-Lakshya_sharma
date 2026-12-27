import LandingSection from "./components/Landingsection";
import WipeSection from "./components/WipeSection";
import Work from "./pages/Work";
import About from "./pages/About";
import Techstack from "./pages/Techstack";
import Contacts from "./pages/Contacts";

export default function Page() {
  return (
    <main id="main" tabIndex={-1} className="relative bg-[#0A0A0A]">
      <LandingSection />

      <WipeSection id="work" theme="light" prev="dark">
        <Work />
      </WipeSection>

      <WipeSection id="about" theme="dark" prev="light">
        <About />
      </WipeSection>

      <WipeSection id="stack" theme="light" prev="dark">
        <Techstack />
      </WipeSection>

      <WipeSection id="contact" theme="dark" prev="light">
        <Contacts />
      </WipeSection>
    </main>
  );
}
