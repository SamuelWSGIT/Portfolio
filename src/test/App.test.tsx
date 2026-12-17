import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import App from "../App";

afterEach(cleanup);

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dataset.theme = "";
  document.documentElement.dataset.profile = "";
  document.documentElement.lang = "pt-BR";
});

describe("portfolio experience", () => {
  it("renders the support profile and portrait in Portuguese", () => {
    const { container } = render(<App />);

    expect(document.documentElement.dataset.profile).toBe("support");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Tecnologia com propósito. Segurança com cuidado.",
      }),
    ).toBeTruthy();
    expect(container.querySelector(".hero-section")?.getAttribute("data-profile")).toBe("support");
    expect(container.querySelector(".focus-card strong")?.textContent).toBe(
      "Suporte técnico · Infraestrutura",
    );
    expect(container.querySelector(".portrait-image")?.getAttribute("src")).toBe(
      "/img/samuel-tech-portrait-generated.png",
    );
    expect(screen.getByRole("button", { name: "Suporte", pressed: true })).toBeTruthy();
    expect(container.querySelectorAll(".hero-actions .button")).toHaveLength(1);
    expect(container.querySelector(".hero-actions .button-secondary")?.textContent).toContain(
      "Baixar currículo de Suporte",
    );
    expect(
      screen.getByRole("img", {
        name: "Retrato ilustrado de Samuel Almeida em estilo tecnológico, com cores do perfil selecionado.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("img", { name: "Foto de Samuel Almeida, profissional de tecnologia." }).getAttribute("src"),
    ).toBe("/img/samuel-profile-about.jpeg");
    expect(
      screen.getByLabelText(
        "Interesses que me movem: Tecnologia, Programação, Informática, Jogos, Cibersegurança",
      ),
    ).toBeTruthy();
    expect(container.querySelector("#projetos")).toBeNull();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Suporte Técnico de TI à alta administração",
      }),
    ).toBeTruthy();
    expect(
      screen.getAllByText(/presidente, vice-presidentes, conselheiros, gerentes-gerais e gerentes executivos/),
    ).toHaveLength(2);
    expect(screen.getByRole("heading", { level: 3, name: "Acessos, certificados e mobilidade" })).toBeTruthy();
    expect(screen.getByText(/certificados digitais, conforme procedimentos autorizados/)).toBeTruthy();
    expect(screen.getByText(/cumprimento de SLAs/)).toBeTruthy();
    expect(screen.getByText(/carreira Full Stack da Alura, concluída.*curso de ITIL/)).toBeTruthy();
    expect(screen.getAllByRole("list").some((list) => list.classList.contains("support-experience-list"))).toBe(true);
    expect(screen.queryByText(/life is simple/i)).toBeNull();
  });

  it("switches profile-specific text, projects, resume and image keywords", () => {
    const { container } = render(<App />);
    const profileGroup = screen.getByRole("group", { name: "Escolha o perfil profissional" });

    expect(container.querySelectorAll(".project-card")).toHaveLength(0);
    expect(container.querySelector("#projetos")).toBeNull();
    expect(screen.getByRole("link", { name: "Experiência profissional" }).getAttribute("href")).toBe(
      "#experiencia-bbts",
    );

    fireEvent.click(within(profileGroup).getByRole("button", { name: "Dev Full Stack" }));

    expect(container.querySelector(".hero-section")?.getAttribute("data-profile")).toBe("fullstack");
    expect(document.documentElement.dataset.profile).toBe("fullstack");
    expect(container.querySelectorAll(".hero-actions .button")).toHaveLength(2);
    expect(container.querySelector(".hero-actions .button-primary")?.textContent).toContain(
      "Conheça meus projetos",
    );
    expect(container.querySelector(".hero-actions .button-secondary")?.textContent).toContain(
      "Baixar currículo Full Stack",
    );
    expect(container.querySelector(".hero-actions .button-secondary")?.getAttribute("href")).toBe(
      "/curriculos/Samuel-Almeida-Full-Stack.pdf",
    );
    expect(container.querySelector(".hero-actions .button-secondary")?.hasAttribute("download")).toBe(
      true,
    );
    expect(container.querySelector(".portrait-image")?.getAttribute("src")).toBe(
      "/img/samuel-tech-portrait-fullstack-generated.png",
    );
    expect(container.querySelectorAll(".project-card")).toHaveLength(3);
    expect(container.querySelector("#experiencia-bbts")).toBeNull();
    expect(screen.getByRole("link", { name: "Projetos" }).getAttribute("href")).toBe("#projetos");
    expect(container.querySelector(".portrait-caption")?.textContent).toContain(
      "React · TypeScript · APIs REST",
    );
    expect(container.querySelector(".focus-card strong")?.textContent).toBe(
      "Dev Full Stack",
    );
    expect(container.querySelector(".resume-card .resume-download")?.getAttribute("href")).toBe(
      "/curriculos/Samuel-Almeida-Full-Stack.pdf",
    );
    expect(
      container.querySelector(".resume-card h3")?.textContent,
    ).toBe("Desenvolvedor Full Stack Júnior");

    fireEvent.click(within(profileGroup).getByRole("button", { name: "Cibersegurança - Blue Team - SOC" }));

    expect(container.querySelector(".hero-section")?.getAttribute("data-profile")).toBe("soc");
    expect(document.documentElement.dataset.profile).toBe("soc");
    expect(container.querySelector(".portrait-image")?.getAttribute("src")).toBe(
      "/img/samuel-tech-portrait-soc-generated.png",
    );
    expect(container.querySelector("#projetos")).not.toBeNull();
    expect(container.querySelectorAll(".project-card")).toHaveLength(0);
    expect(screen.getByText("Ainda não há projetos públicos de SOC ou cibersegurança.")).toBeTruthy();
    expect(container.querySelector(".portrait-caption")?.textContent).toContain(
      "Cibersegurança · Blue Team · SOC",
    );
    expect(container.querySelector(".focus-card strong")?.textContent).toBe(
      "Analista de SOC · Formação Alura",
    );
    expect(screen.getByRole("link", { name: "Currículo SOC em desenvolvimento" }).getAttribute("href"))
      .toBe("#curriculos");
    expect(container.querySelectorAll(".hero-actions .button")).toHaveLength(1);
    expect(container.querySelector(".hero-actions .button-secondary")?.textContent).toContain(
      "Currículo SOC em desenvolvimento",
    );
    expect(container.querySelector(".resume-card h3")?.textContent).toBe("Cibersegurança");
  });

  it("changes language and theme without losing the selected language", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
    fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));

    expect(
      screen.getAllByRole("link", { name: "Download resume PDF" }).map((link) => link.getAttribute("href")),
    ).toEqual([
      "/curriculos/Samuel-Almeida-IT-Support-Analyst-EN.pdf",
      "/curriculos/Samuel-Almeida-Junior-Full-Stack-Developer-EN.pdf",
    ]);
    expect(screen.getByText(/completed Full Stack learning path.*ITIL course/)).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Technology with purpose. Security with care.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "IT technical support for senior leadership",
      }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Meeting rooms and video conferencing" })).toBeTruthy();
    expect(screen.getByText(/generated, installed and configured digital certificates/)).toBeTruthy();
    expect(screen.getByText(/met SLAs and escalated requests/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Professional experience" }).getAttribute("href")).toBe(
      "#experiencia-bbts",
    );
    expect(screen.getByRole("button", { name: "IT Support", pressed: true })).toBeTruthy();
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem("portfolio-language")).toBe("en");
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
  });

  it("closes the mobile navigation after selecting a section", () => {
    render(<App />);

    const menuButton = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(menuButton);
    expect(menuButton.getAttribute("aria-expanded")).toBe("true");
    expect(menuButton.getAttribute("aria-label")).toBe("Fechar menu");

    fireEvent.click(
      within(screen.getByRole("navigation", { name: "Navegação principal" })).getByRole("link", {
        name: "Trilha",
      }),
    );
    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
    expect(menuButton.getAttribute("aria-label")).toBe("Abrir menu");
  });

  it("shows the ordered learning path and potential roles across profiles and languages", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "Trilha" }).getAttribute("href")).toBe("#trilha");
    expect(screen.getByRole("link", { name: "Atuação" }).getAttribute("href")).toBe("#atuacao");

    const steps = within(screen.getByRole("list", { name: "Desenvolvimento web" }));
    expect(steps.getAllByRole("heading", { level: 4 }).map((heading) => heading.textContent)).toEqual([
      "Lógica de programação",
      "HTML e CSS",
      "JavaScript e Git",
      "React e TypeScript",
      "Back-end e integração Full Stack",
    ]);

    fireEvent.click(screen.getByRole("button", { name: "Cibersegurança - Blue Team - SOC" }));
    expect(screen.getByRole("region", { name: "Trilha de aprendizado" })).toBeTruthy();
    const roles = within(screen.getByRole("region", { name: "Áreas de atuação" }));
    expect(roles.getAllByRole("article")).toHaveLength(6);
    expect(roles.getByText("Formação em andamento")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
    expect(screen.getByRole("button", { name: "Cybersecurity - Blue Team - SOC", pressed: true })).toBeTruthy();
    expect(screen.getByRole("list", { name: "Web development" })).toBeTruthy();
    expect(
      within(screen.getByRole("region", { name: "Career paths" })).getByText("Training in progress"),
    ).toBeTruthy();
  });

  it("updates the portrait age on Samuel's birthday in Brasília", () => {
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date("2026-05-26T02:59:00Z"));
      const { rerender } = render(<App />);
      expect(screen.getByText("32 anos · Masculino")).toBeTruthy();
      expect(screen.getByText("Brasília, DF", { exact: true })).toBeTruthy();

      vi.setSystemTime(new Date("2026-05-26T03:00:00Z"));
      rerender(<App />);
      expect(screen.getByText("33 anos · Masculino")).toBeTruthy();

      fireEvent.click(screen.getByRole("button", { name: "Switch to English" }));
      expect(screen.getByText("33 years old · Male")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("provides role-specific sections with the available resume file", () => {
    const { container } = render(<App />);

    expect(screen.getByRole("heading", { level: 3, name: "Analista de Suporte" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Desenvolvedor Full Stack Júnior" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "Cibersegurança" })).toBeTruthy();

    const resumeLinks = screen.getAllByRole("link", { name: "Baixar currículo PDF" });
    expect(resumeLinks).toHaveLength(2);
    expect(resumeLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/curriculos/Samuel-Almeida-Analista-de-Suporte.pdf",
      "/curriculos/Samuel-Almeida-Full-Stack.pdf",
    ]);
    expect(container.querySelector(".resume-status")?.textContent).toBe("Em desenvolvimento");
    expect(screen.queryByText("Palavras-chave")).toBeNull();
    expect(screen.getAllByText("Em formação")).toHaveLength(1);
    expect(screen.getByText("Desenvolvedor Back-end Júnior")).toBeTruthy();
    expect(
      screen.getByText(/Disponível para trabalho remoto, presencial ou híbrido/),
    ).toBeTruthy();
  });

  it("shows icon-only footer contact links with accessible labels", () => {
    const { container } = render(<App />);
    const contacts = within(
      screen.getByRole("navigation", { name: "Canais para propostas de trabalho" }),
    );

    expect(contacts.getAllByRole("link")).toHaveLength(6);
    expect(contacts.getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toBe(
      "https://wa.me/5561981982879",
    );
    expect(contacts.getByRole("link", { name: "Microsoft Teams" }).getAttribute("href")).toContain(
      "samuel.wow27%40hotmail.com",
    );
    expect(contacts.getByRole("link", { name: "Discord" }).getAttribute("href")).toBe(
      "https://discord.com/users/276380508533948416",
    );
    expect(container.querySelector(".footer-socials")?.textContent).toBe("");
    expect(container.textContent).not.toContain("mail.samuel.contato@gmail.com");
    expect(container.textContent).not.toContain("sa.al.ri");
    expect(container.textContent).not.toContain("+55 61 98198-2879");
  });
});
