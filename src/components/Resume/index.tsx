import "./style.css";
import Reveal from "../Reveal";
import type { CareerProfile, PortfolioContent } from "../../data/content";

interface ResumeProps {
  text: PortfolioContent;
  profile: CareerProfile;
}

export default function Resume({ text, profile }: ResumeProps) {
  const activeRole = text.resume.roles.find((role) => role.id === profile);
  const roles = activeRole
    ? [activeRole, ...text.resume.roles.filter((role) => role.id !== profile)]
    : text.resume.roles;

  return (
    <section className="content-section resume-section section-shell" id="curriculos">
      <Reveal>
        <div className="section-heading">
          <p className="eyebrow">{text.resume.eyebrow}</p>
          <h2>{text.resume.title}</h2>
          <p className="section-intro">{text.resume.intro}</p>
        </div>
      </Reveal>

      <div className="resume-grid">
        {roles.map((role, index) => (
          <Reveal
            className={`resume-card${role.id === profile ? " resume-card-active" : ""}`}
            delay={index * 80}
            key={role.title}
          >
            <span className="resume-number">0{index + 1}</span>
            {role.id === profile && (
              <span className="resume-selected-label">{text.resume.selected}</span>
            )}
            <span className="resume-tag">{role.tag}</span>
            <h3>{role.title}</h3>
            <p>{role.description}</p>
            {role.keywords.length > 0 && (
              <div className="resume-keyword-group">
                <ul className="resume-keywords">
                  {role.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </div>
            )}
            {role.learningKeywords.length > 0 && (
              <div className="resume-keyword-group learning-keywords">
                <span className="resume-keyword-label">{text.resume.learningKeywordsLabel}</span>
                <ul className="resume-keywords">
                  {role.learningKeywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </div>
            )}
            {role.file ? (
              <a className="resume-download" href={role.file} download>
                <span>{text.resume.download}</span>
                <span aria-hidden="true">↓</span>
              </a>
            ) : (
              <p className="resume-status" role="status">
                {text.resume.inDevelopment}
              </p>
            )}
          </Reveal>
        ))}
      </div>
      <p className="resume-file-note">{text.resume.available}</p>
    </section>
  );
}
