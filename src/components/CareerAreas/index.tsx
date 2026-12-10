import type { PortfolioContent } from "../../data/content";
import "./style.css";

interface CareerAreasProps {
  text: PortfolioContent["careerAreas"];
}

export default function CareerAreas({ text }: CareerAreasProps) {
  return (
    <section
      className="content-section section-shell career-areas-section"
      id="atuacao"
      aria-labelledby="career-areas-title"
    >
      <div className="section-heading">
        <h2 id="career-areas-title">{text.title}</h2>
        <p className="section-intro">{text.intro}</p>
      </div>

      <div className="career-areas-grid">
        {text.roles.map((role) => (
          <article className="career-area" key={role.id}>
            <h3>{role.title}</h3>
            {role.status && <p className="career-area-status">{role.status}</p>}
            <p className="career-area-description">{role.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
