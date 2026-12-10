import "./style.css";
import Reveal from "../Reveal";
import type { CareerProfile, PortfolioContent } from "../../data/content";

type ProjectProfile = Exclude<CareerProfile, "support">;

interface ProjectsProps {
  text: PortfolioContent;
  profile: ProjectProfile;
}

export default function Projects({ text, profile }: ProjectsProps) {
  const projectContent = text.projects.profileContent[profile];
  const projects = text.projects.items.filter((project) => project.profiles.includes(profile));

  return (
    <section className="content-section projects-section section-shell" id="projetos">
      <Reveal>
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">{text.projects.eyebrow}</p>
            <h2>{text.projects.title}</h2>
            <p className="section-intro">{projectContent.intro}</p>
          </div>
          <a
            className="text-link"
            href="https://github.com/SamuelWSGIT"
            target="_blank"
            rel="noreferrer"
          >
            {text.projects.github} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>

      {projects.length > 0 ? (
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal className="project-card" delay={index * 90} key={project.name}>
              <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
                <span className="project-art-index">0{index + 1}</span>
                <span className="project-art-title">{project.name}</span>
                <span className="project-art-shape" />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span>{project.category}</span>
                  {index === 0 && <span className="featured-label">{text.projects.featured}</span>}
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label={text.projects.technologies}>
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={project.repository} target="_blank" rel="noreferrer">
                    {text.projects.code} <span aria-hidden="true">↗</span>
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    {text.projects.demo} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal className="project-empty">
          <span aria-hidden="true">◈</span>
          <p role="status">{projectContent.empty}</p>
        </Reveal>
      )}
    </section>
  );
}
