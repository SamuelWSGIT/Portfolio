import type { PortfolioContent } from "../../data/content";
import "./style.css";

interface LearningPathProps {
  text: PortfolioContent["learningPath"];
}

export default function LearningPath({ text }: LearningPathProps) {
  return (
    <section className="content-section section-shell" id="trilha" aria-labelledby="learning-path-title">
      <div className="section-heading">
        <h2 id="learning-path-title">{text.title}</h2>
        <p className="section-intro">{text.intro}</p>
      </div>

      <div className="learning-path-grid">
        {text.tracks.map((track) => {
          const trackTitleId = `learning-track-${track.id}`;

          return (
            <article className="learning-track" key={track.id}>
              <h3 id={trackTitleId}>{track.title}</h3>
              <ol className="learning-steps" aria-labelledby={trackTitleId}>
                {track.steps.map((step) => (
                  <li key={step.title}>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </article>
          );
        })}
      </div>
    </section>
  );
}
