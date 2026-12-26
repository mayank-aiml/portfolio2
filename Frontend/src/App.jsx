import { useEffect } from "react";
import portfolioData from "@personal/portfolioData.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Proficiency from "./components/Proficiency.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const { personal, stats, socials, skills, proficiency, education, experience, projects, contact } =
    portfolioData;

  useEffect(() => {
    document.title = `${personal.name} | Developer Portfolio`;
  }, [personal.name]);

  return (
    <div className="grid-overlay">
      <div aria-hidden="true" className="scanlines" />
      <div className="site-shell">
        <Navbar personal={personal} socials={socials} />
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
