import Reveal from "./Reveal.jsx";

export default function Education({ education = [] }) {
  if (!education.length) return null;

  return (
    <section id="education" className="terminal-section">
      <span aria-hidden="true" className="section-watermark">
        04
      </span>

      <Reveal>
        <p className="section-eyebrow">
          <span className="slash">//</span>
          <span>SECTION_04</span>
        </p>

        <h2 className="section-heading">EDUCATION.</h2>

        <div className="edu-grid">
          {education.map((edu, idx) => (
            <article className="edu-card" key={`${edu.institution}-${idx}`}>
              <div className="edu-main">
                <h3>{edu.institution}</h3>
                <p className="edu-degree">{edu.degree}</p>
                {edu.period && <p className="edu-period">{edu.period}</p>}
              </div>

              {edu.cgpa && (
                <div className="edu-cgpa">
                  <span className="edu-cgpa-label">CGPA</span>
                  <span className="edu-cgpa-value">{edu.cgpa}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
