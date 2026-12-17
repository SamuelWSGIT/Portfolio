import "./style.css";
import Reveal from "../Reveal";
import type { PortfolioContent } from "../../data/content";

interface AboutProps {
  text: PortfolioContent;
}

export default function About({ text }: AboutProps) {
  return (
    <section className="content-section section-shell" id="sobre">
      <div className="about-intro-row">
        <Reveal className="about-heading-reveal">
          <div className="section-heading">
            <p className="eyebrow">{text.about.eyebrow}</p>
            <h2>{text.about.title}</h2>
            <p className="section-intro">{text.about.intro}</p>
          </div>
        </Reveal>
        <Reveal className="about-profile-card" delay={90}>
          <img
            src="/img/samuel-profile-about.jpeg"
            alt={text.about.portraitAlt}
            width={536}
            height={536}
            loading="lazy"
            decoding="async"
          />
          <div className="about-profile-copy">
            <span className="about-profile-label">{text.about.profileLabel}</span>
            <strong>Samuel Almeida</strong>
            <span className="about-profile-caption">{text.about.profileCaption}</span>
          </div>
          <span className="about-profile-mark" aria-hidden="true">✦</span>
        </Reveal>
      </div>

      <div className="about-grid">
        <Reveal className="panel experience-panel">
          <div className="panel-heading">
            <span className="panel-index">01</span>
            <h3>{text.about.experience}</h3>
          </div>
          <div className="timeline-item">
            <span className="timeline-marker" aria-hidden="true" />
            <div>
              <p className="timeline-period">{text.about.period}</p>
              <h4>{text.about.jobTitle}</h4>
              <p className="timeline-company">{text.about.company}</p>
              <ul className="detail-list">
                {text.about.jobDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal className="panel learning-panel" delay={90}>
          <div className="panel-heading">
            <span className="panel-index">02</span>
            <h3>{text.about.learning}</h3>
          </div>
          <div className="learning-card">
            <span className="learning-icon" aria-hidden="true">
              ◈
            </span>
            <div>
              <h4>{text.about.learningTitle}</h4>
              <p>{text.about.learningDetails}</p>
              <p className="learning-note">{text.about.learningNote}</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="panel skills-panel" delay={150}>
          <div className="panel-heading">
            <span className="panel-index">03</span>
            <h3>{text.about.skills}</h3>
          </div>
          <div className="skill-groups">
            {text.about.skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h4>{group.title}</h4>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
