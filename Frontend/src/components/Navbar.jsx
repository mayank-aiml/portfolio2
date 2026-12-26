import { useEffect, useState } from "react";
import {
  CloseIcon,
  GithubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedinIcon,
  MenuIcon,
  TwitterIcon,
} from "./Icons.jsx";

export default function Navbar({ personal, socials, onOpenArcade }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY && !menuOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  const handle =
    personal.handle ||
    (personal.name || "DEVELOPER").trim().toUpperCase().replace(/\s+/g, "_");

  const socialItems = [
    socials?.github && { href: socials.github, label: "GitHub", Icon: GithubIcon },
    socials?.linkedin && { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    socials?.instagram && { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    socials?.twitter && { href: socials.twitter, label: "Twitter", Icon: TwitterIcon },
    socials?.website && { href: socials.website, label: "Website", Icon: GlobeIcon },
  ].filter(Boolean);

  return (
    <header className={`site-header ${hidden ? "is-hidden" : ""}`}>
      <nav className="header-nav">
        <a
          href="#/flappy"
          className="brand-link"
          title="Click for a random game!"
          onClick={(e) => {
            if (onOpenArcade) {
              e.preventDefault();
              onOpenArcade();
            }
          }}
        >
          <span>&gt;</span> {handle}
        </a>

        <div className="header-actions">
          {socialItems.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="icon-square"
            >
              <Icon size={16} />
            </a>
          ))}
          <a href="#contact" className="btn-signal">
            [ CONTACT ]
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="icon-square menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-links">
            <a href="#skills" onClick={() => setMenuOpen(false)}>02 // WHAT I DO</a>
            <a href="#proficiency" onClick={() => setMenuOpen(false)}>03 // PROFICIENCY</a>
            <a href="#education" onClick={() => setMenuOpen(false)}>04 // EDUCATION</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>05 // EXPERIENCE</a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>06 // PROJECTS</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>07 // CONTACT</a>
          </div>
          <div className="mobile-menu-socials">
            {socialItems.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="icon-square"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
