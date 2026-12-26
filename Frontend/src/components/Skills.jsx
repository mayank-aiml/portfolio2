import Reveal from "./Reveal.jsx";
import SkillIcon from "./SkillIcon.jsx";

export default function Skills({ summary, skills = [] }) {
  return (
    <section id="skills" className="terminal-section">
      <span aria-hidden="true" className="section-watermark">
        02
      </span>

      <Reveal>
        <p className="section-eyebrow">
          <span className="slash">//</span>
          <span>SECTION_02</span>
        </p>

        <h2 className="section-heading">WHAT I DO.</h2>

        {summary && <p className="skills-intro">{summary}</p>}

        <div className="divider" />

        <div className="skills-rows">
          {skills.map((group) => (
            <div className="skill-row" key={group.category}>
              <div>
                <h3 className="skill-row-title">
                  <span>&gt; </span>
                  {group.category}
                </h3>
                {group.points?.length > 0 && (
                  <ul className="dash-list">
                    {group.points.map((point) => (
                      <li key={point}>
                        <span className="dash">-</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="skill-badges">
                {group.items.map((item, idx) => {
                  const label = typeof item === "string" ? item : item.name;
                  return (
                    <span
                      className="skill-badge reveal-badge"
                      key={label}
                      style={{ transitionDelay: `${idx * 45}ms` }}
                    >
                      <SkillIcon name={label} />
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
