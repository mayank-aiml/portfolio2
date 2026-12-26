import Reveal from "./Reveal.jsx";

function getInitials(text) {
  return (text || "CO")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Experience({ experience = [] }) {
  if (!experience.length) return null;

  return (
    <section id="experience" className="terminal-section">
      <span aria-hidden="true" className="section-watermark">
        05
      </span>

      <Reveal>
        <p className="section-eyebrow">
          <span className="slash">//</span>
          <span>SECTION_05</span>
        </p>

        <h2 className="section-heading">EXPERIENCE.</h2>

        <div className="two-col-grid">
          {experience.map((exp, idx) => (
            <article className="brutalist-card" key={`${exp.company}-${idx}`}>
              <div className="exp-header">
                <div className="exp-logo">{getInitials(exp.company)}</div>
                <div>
                  <h3 className="exp-company">{exp.company}</h3>
                  <p className="exp-role">{exp.role}</p>
                  {exp.period && <p className="exp-period">{exp.period}</p>}
                </div>
              </div>

              <div className="divider-sm" />

              {exp.summary && (
                <p className="exp-summary">
                  <span>&gt; </span>
                  {exp.summary}
                </p>
              )}

              {exp.bullets?.length > 0 && (
                <ul className="exp-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span className="dash">-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
