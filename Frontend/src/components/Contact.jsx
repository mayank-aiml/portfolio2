import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { GithubIcon, GlobeIcon, InstagramIcon, LinkedinIcon, MailIcon, TwitterIcon } from "./Icons.jsx";

export default function Contact({ personal, socials, contact }) {
  const [imgError, setImgError] = useState(false);

  const initials = (personal.name || "YN")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const socialItems = [
    socials?.github && { href: socials.github, label: "GITHUB", Icon: GithubIcon },
    socials?.linkedin && { href: socials.linkedin, label: "LINKEDIN", Icon: LinkedinIcon },
    socials?.instagram && { href: socials.instagram, label: "INSTAGRAM", Icon: InstagramIcon },
    socials?.twitter && { href: socials.twitter, label: "TWITTER", Icon: TwitterIcon },
    socials?.website && { href: socials.website, label: "WEBSITE", Icon: GlobeIcon },
  ].filter(Boolean);

  return (
    <section id="contact" className="terminal-section">
      <span aria-hidden="true" className="section-watermark">
        07
      </span>

      <Reveal>
        <p className="section-eyebrow">
          <span className="slash">//</span>
          <span>SECTION_07</span>
        </p>

        <div className="contact-grid">
          <div>
            <h2 className="contact-heading">
              {contact?.heading || "REACH OUT TO ME!"}
            </h2>
            <p className="contact-sub">
              {contact?.subtitle ||
                "Discuss a project or just want to say hi? My inbox is open for all."}
            </p>

            {personal.email && (
              <a href={`mailto:${personal.email}`} className="contact-email-btn">
                <MailIcon size={15} />
                <span>{personal.email}</span>
              </a>
            )}

            {socialItems.length > 0 && (
              <div className="contact-socials">
                {socialItems.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="contact-social-btn"
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="contact-avatar-box">
            {personal.avatar && !imgError ? (
              <img
                src={personal.avatar}
                alt={personal.name}
                onError={() => setImgError(true)}
              />
            ) : (
              <span className="contact-avatar-fallback">{initials}</span>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
