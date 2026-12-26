import { useInView } from "./Reveal.jsx";

export default function Proficiency({ proficiency }) {
  const [ref, visible] = useInView(0.2);

  if (!proficiency?.bars?.length) return null;

  return (
    <section id="proficiency" className="terminal-section">
      <span aria-hidden="true" className="section-watermark">
        03
      </span>

      <div ref={ref} className={`reveal ${visible ? "is-visible" : ""}`}>
        <div className="proficiency-wrap">
          <div>
            <p className="section-eyebrow">
              <span className="slash">//</span>
              <span>SECTION_03</span>
            </p>
            <h2 className="section-heading">PROFICIENCY.</h2>
            {proficiency.subtitle && (
              <p className="proficiency-subtitle">{proficiency.subtitle}</p>
            )}
          </div>

          <div className="proficiency-grid">
            {proficiency.bars.map((bar) => (
              <div key={bar.label}>
                <div className="proficiency-meta">
                  <span className="proficiency-label">{bar.label}</span>
                  <span className="proficiency-pct">{bar.percent}%</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={visible ? bar.percent : 0}
                  className="progress-brutalist"
                >
                  <div style={{ width: visible ? `${bar.percent}%` : "0%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
