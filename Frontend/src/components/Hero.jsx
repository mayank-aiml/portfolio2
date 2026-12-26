import { useEffect, useMemo, useState } from "react";
import { GithubIcon, GlobeIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "./Icons.jsx";

function CountUp({ target, suffix }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <div className="stat-value">
      {value}
      <span>{suffix}</span>
    </div>
  );
}

export default function Hero({ personal, socials, stats = [] }) {
  const firstName = (
    personal.firstName ||
    (personal.name || "DEV").trim().split(/\s+/)[0]
  ).toUpperCase();

  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    setTypedCount(0);
    const id = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= firstName.length) {
          clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, 95);
    return () => clearInterval(id);
  }, [firstName]);

  const particles = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        top: `${(i * 61) % 100}%`,
        duration: `${7 + (i % 8)}s`,
        delay: `${(i % 10) * 0.35}s`,
      })),
    []
  );

  const socialItems = [
    socials?.github && { href: socials.github, label: "GitHub", Icon: GithubIcon },
    socials?.linkedin && { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    socials?.instagram && { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    socials?.twitter && { href: socials.twitter, label: "Twitter", Icon: TwitterIcon },
    socials?.website && { href: socials.website, label: "Website", Icon: GlobeIcon },
  ].filter(Boolean);

  return (
    <section id="hero" className="hero-section">
      <div aria-hidden="true" className="particles-layer">
        {particles.map((p, idx) => (
          <span
            key={idx}
            className="particle-dot"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="hero-inner">
        <p className="section-eyebrow">
          <span className="slash">//</span>
          <span>SECTION_01</span>
        </p>

        <h1 className="hero-title">
          <span className="line">HI ALL,</span>
          <span className="line">
            I&apos;M{" "}
            <span className="cursor">
              {firstName.split("").map((ch, idx) => (
                <span
                  key={idx}
                  className={`hero-char ${idx < typedCount ? "typed" : ""}`}
                >
                  {ch}
                </span>
              ))}
            </span>
          </span>
        </h1>

        <p className="hero-tagline">{personal.tagline}</p>

        <div className="hero-ctas">
          {personal.resumeUrl && (
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-signal"
            >
              [ SEE MY RESUME ]
            </a>
          )}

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

      {stats.length > 0 && (
        <div className="stats-bar">
          {stats.map((stat) => (
            <div className="stat-cell" key={stat.label}>
              <CountUp target={stat.value} suffix={stat.suffix || ""} />
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
