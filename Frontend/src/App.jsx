import { useEffect, useState } from "react";
import portfolioData from "@personal/portfolioData.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Proficiency from "./components/Proficiency.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import ArcadeHub from "./components/ArcadeHub.jsx";

const ARCADE_MODES = ["flappy", "pacman", "snake", "dino", "hacked"];

function getModeFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  return ARCADE_MODES.includes(hash) ? hash : null;
}

export default function App() {
  const { personal, stats, socials, skills, proficiency, education, experience, projects, contact } =
    portfolioData;

  const [arcadeMode, setArcadeMode] = useState(() => getModeFromHash());

  useEffect(() => {
    const onHashChange = () => setArcadeMode(getModeFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (arcadeMode === "hacked") {
      document.title = "⚠ SYSTEM BREACH DETECTED";
    } else if (arcadeMode) {
      document.title = `${arcadeMode.toUpperCase()} | ${personal.name}`;
    } else {
      document.title = `${personal.name} | Developer Portfolio`;
    }
  }, [personal.name, arcadeMode]);

  const openRandomArcade = (exclude = null) => {
    const pool = exclude ? ARCADE_MODES.filter((m) => m !== exclude) : ARCADE_MODES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    window.location.hash = `#/${pick}`;
    setArcadeMode(pick);
  };

  const handleBack = () => {
    window.location.hash = "";
    setArcadeMode(null);
  };

  if (arcadeMode) {
    const handle =
      personal.handle ||
      (personal.name || "DEVELOPER").trim().toUpperCase().replace(/\s+/g, "_");
    return (
      <ArcadeHub
        mode={arcadeMode}
        handle={handle}
        onBack={handleBack}
        onRandom={() => openRandomArcade(arcadeMode)}
      />
    );
  }

  return (
    <div className="grid-overlay">
      <div aria-hidden="true" className="scanlines" />
      <div className="site-shell">
        <Navbar
          personal={personal}
          socials={socials}
          onOpenArcade={() => openRandomArcade()}
        />
        <main>
          <Hero personal={personal} socials={socials} stats={stats} />
          <Skills summary={personal.summary} skills={skills} />
          <Proficiency proficiency={proficiency} />
          <Education education={education} />
          <Experience experience={experience} />
          <Projects projects={projects} />
          <Contact personal={personal} socials={socials} contact={contact} />
        </main>
      </div>
    </div>
  );
}
