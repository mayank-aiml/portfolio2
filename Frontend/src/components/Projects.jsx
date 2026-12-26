import Reveal from "./Reveal.jsx";
import { ExternalLinkIcon, GithubIcon } from "./Icons.jsx";

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="terminal-section">
      <span aria-hidden="true" className="section-watermark">
        06
      </span>

      <Reveal>
        <p className="section-eyebrow">
          <span className="slash">//</span>
          <span>SECTION_06</span>
        </p>

        <h2 className="section-heading">PROJECTS.</h2>

        <div className="two-col-grid">
          {projects.map((project, idx) => {
            const label =
              project.id || `PROJ_${String(idx + 1).padStart(3, "0")}`;
            return (
              <article
                className="brutalist-card reveal-badge"
                key={`${label}-${idx}`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <p className="proj-id">[{label}]</p>
                <h3 className="proj-title">
                  <span className="glitch" data-text={project.name}>
                    {project.name}
                  </span>
                </h3>
                <div className="divider-xs" />
                <p className="proj-desc">{project.description}</p>

                {(project.repoLink || project.liveLink) && (
                  <div className="proj-links">
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="proj-link-btn"
                      >
                        <GithubIcon size={14} />
                        GITHUB
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="proj-link-btn"
                      >
                        <ExternalLinkIcon size={14} />
                        LIVE DEMO
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
