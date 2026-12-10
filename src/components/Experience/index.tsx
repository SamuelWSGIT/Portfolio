import "./style.css";
import Reveal from "../Reveal";
import type { PortfolioContent } from "../../data/content";

interface ExperienceProps {
  text: PortfolioContent;
}

export default function Experience({ text }: ExperienceProps) {
  const experience = text.supportExperience;

  return (
    <section
      className="content-section support-experience-section section-shell"
      id="experiencia-bbts"
      aria-labelledby="support-experience-title"
    >
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{experience.eyebrow}</p>
          <h2 id="support-experience-title">{experience.title}</h2>
          <p className="section-intro">{experience.intro}</p>
        </div>
      </Reveal>

      <div className="support-experience-grid">
        {experience.highlights.map((highlight, index) => (
          <Reveal delay={index * 90} key={highlight.title}>
            <article className="support-experience-card">
              <span className="support-experience-index">0{index + 1}</span>
              <h3>{highlight.title}</h3>
              <ul className="support-experience-list">
                {highlight.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
