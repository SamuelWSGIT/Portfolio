import "./style.css";
import Reveal from "../Reveal";
import type { CareerProfile, PortfolioContent } from "../../data/content";

const profileOptions: CareerProfile[] = ["support", "fullstack", "soc"];
const portraitImages: Record<CareerProfile, string> = {
  support: "/img/samuel-tech-portrait.webp",
  fullstack: "/img/samuel-tech-portrait-fullstack.webp",
  soc: "/img/samuel-tech-portrait-soc.webp",
};
const birthDate = { year: 1993, month: 5, day: 26 };
const birthdayCalendar = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

interface HeroProps {
  text: PortfolioContent;
  profile: CareerProfile;
  onProfileChange: (profile: CareerProfile) => void;
}

function getCurrentAge() {
  const dateParts = birthdayCalendar.formatToParts(new Date());
  const year = Number(dateParts.find((part) => part.type === "year")?.value);
  const month = Number(dateParts.find((part) => part.type === "month")?.value);
  const day = Number(dateParts.find((part) => part.type === "day")?.value);
  const beforeBirthday = month < birthDate.month || (month === birthDate.month && day < birthDate.day);

  return year - birthDate.year - Number(beforeBirthday);
}

export default function Hero({ text, profile, onProfileChange }: HeroProps) {
  const selectedProfile = text.hero.profiles[profile];
  const selectedResume = text.resume.roles.find((role) => role.id === profile);
  const details = text.hero.portraitDetails;

  return (
    <section className="hero-section section-shell" id="inicio" data-profile={profile}>
      <div className="hero-copy">
        <Reveal>
          <p className="eyebrow">
            <span className="status-dot" />
            {text.hero.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h1>{text.hero.title}</h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="hero-intro">{selectedProfile.intro}</p>
        </Reveal>
        <Reveal delay={200}>
          <div className="profile-switcher" role="group" aria-label={text.hero.profilePickerLabel}>
            {profileOptions.map((option) => (
              <button
                className="profile-option"
                type="button"
                key={option}
                aria-pressed={profile === option}
                onClick={() => onProfileChange(option)}
              >
                {text.hero.profiles[option].label}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={240}>
          <div className="hero-actions">
            {profile === "fullstack" && (
              <a className="button button-primary" href="#projetos">
                {text.hero.primary}
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <a
              className="button button-secondary"
              href={selectedResume?.file ?? "#curriculos"}
              download={selectedResume?.file ? true : undefined}
            >
              {selectedProfile.resumeAction}
            </a>
          </div>
        </Reveal>
        <Reveal delay={300}>
          <div className="social-links" aria-label={text.hero.socialLabel}>
            <a href="https://github.com/SamuelWSGIT" target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/samuellkq/" target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="mailto:mail.samuel.contato@gmail.com">
              E-mail <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal className="hero-visual" delay={120}>
        <div className="portrait-frame">
          <div className="portrait-orbit" aria-hidden="true" />
          <img
            src={portraitImages[profile]}
            alt={text.hero.portraitAlt}
            className="portrait-image"
            width={1152}
            height={1152}
            decoding="async"
          />
          <span className="portrait-tint" aria-hidden="true" />
          <div className="portrait-details">
            <div className="portrait-detail-card portrait-identity">
              <span className="focus-label">{details.nameLabel}</span>
              <strong>Samuel Almeida</strong>
              <span className="portrait-detail-meta">{getCurrentAge()} {details.years} · {details.gender}</span>
            </div>
            <div className="portrait-detail-card portrait-location">
              <span className="focus-label">{details.cityLabel}</span>
              <strong>{details.city}</strong>
            </div>
          </div>
          <div className="portrait-caption">
            <span className="caption-dot" />
            {selectedProfile.imageKeywords}
          </div>
          <div className="focus-card">
            <span className="focus-label">{text.hero.focus}</span>
            <strong>{selectedProfile.knowledge}</strong>
          </div>
        </div>
      </Reveal>

      <div
        className="interest-strip"
        aria-label={`${text.hero.interestsLabel}: ${text.hero.interests.join(", ")}`}
      >
        <span className="interest-label">{text.hero.interestsLabel}</span>
        <ul className="interest-tags">
          {text.hero.interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
        <span className="interest-mark" aria-hidden="true">
          ✦
        </span>
      </div>
    </section>
  );
}
