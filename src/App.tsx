import { useEffect, useState } from "react";
import About from "./components/About";
import CareerAreas from "./components/CareerAreas";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import LearningPath from "./components/LearningPath";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import { content } from "./data/content";
import type { CareerProfile, Locale } from "./data/content";
import type { Theme } from "./types";

function getStoredValue<T extends string>(
  key: string,
  fallback: T,
  allowedValues: readonly T[],
): T {
  try {
    const storedValue = window.localStorage.getItem(key);
    return allowedValues.find((value) => value === storedValue) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    getStoredValue<Theme>("portfolio-theme", "dark", ["light", "dark"]),
  );
  const [language, setLanguage] = useState<Locale>(() =>
    getStoredValue<Locale>("portfolio-language", "pt", ["pt", "en"]),
  );
  const [careerProfile, setCareerProfile] = useState<CareerProfile>("support");
  const text = content[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.profile = careerProfile;
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = language === "pt" ? "Samuel Almeida — Portfólio" : "Samuel Almeida — Portfolio";
    try {
      window.localStorage.setItem("portfolio-theme", theme);
      window.localStorage.setItem("portfolio-language", language);
    } catch {
      // Preferences still work for the current visit when storage is unavailable.
    }
  }, [theme, language, careerProfile]);

  return (
    <>
      <a className="skip-link" href="#main">
        {text.skip}
      </a>
      <Header
        text={text}
        theme={theme}
        language={language}
        profile={careerProfile}
        onThemeChange={() => setTheme(theme === "dark" ? "light" : "dark")}
        onLanguageChange={() => setLanguage(language === "pt" ? "en" : "pt")}
      />
      <main id="main">
        <Hero text={text} profile={careerProfile} onProfileChange={setCareerProfile} />
        <About text={text} />
        {careerProfile === "support" ? (
          <Experience text={text} />
        ) : (
          <Projects text={text} profile={careerProfile} />
        )}
        <LearningPath text={text.learningPath} />
        <CareerAreas text={text.careerAreas} />
        <Resume text={text} profile={careerProfile} />
      </main>
      <Footer text={text} />
    </>
  );
}
