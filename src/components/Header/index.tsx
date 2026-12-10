import { useState } from "react";
import "./style.css";
import type { CareerProfile, Locale, PortfolioContent } from "../../data/content";
import type { Theme } from "../../types";

interface HeaderProps {
  text: PortfolioContent;
  theme: Theme;
  language: Locale;
  profile: CareerProfile;
  onThemeChange: () => void;
  onLanguageChange: () => void;
}

export default function Header({
  text,
  theme,
  language,
  profile,
  onThemeChange,
  onLanguageChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "#sobre", label: text.nav.about },
    profile === "support"
      ? { href: "#experiencia-bbts", label: text.nav.experience }
      : { href: "#projetos", label: text.nav.projects },
    { href: "#trilha", label: text.nav.learningPath },
    { href: "#atuacao", label: text.nav.careerAreas },
    { href: "#curriculos", label: text.nav.resume },
    { href: "#contato", label: text.nav.contact },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#inicio" aria-label="Samuel Almeida — início">
          <span className="brand-mark">SA</span>
          <span className="brand-name">Samuel Almeida</span>
        </a>

        <button
          className="menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? text.nav.closeMenu : text.nav.menu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <div className="header-tools">
            <button
              className="icon-button text-control"
              type="button"
              onClick={onLanguageChange}
              aria-label={text.nav.language}
              title={text.nav.language}
            >
              {language === "pt" ? "EN" : "PT"}
            </button>
            <button
              className="icon-button theme-control"
              type="button"
              onClick={onThemeChange}
              aria-label={theme === "dark" ? text.nav.light : text.nav.dark}
              title={theme === "dark" ? text.nav.light : text.nav.dark}
            >
              <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
