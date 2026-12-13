import Hero from "./components/hero/Hero";
import Manifesto from "./components/hero/Manifesto";
import CompanionStrip from "./components/companions/CompanionStrip";
import Games from "./components/games/Games";
import Community from "./components/community/Community";
import Trust from "./components/trust/Trust";
import Steps from "./components/steps/Steps";
import FinalCTA from "./components/cta/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Manifesto />
      <CompanionStrip />
      <Games />
      <Community />
      <Trust />
      <Steps />
      <FinalCTA />
    </main>
  );
}
