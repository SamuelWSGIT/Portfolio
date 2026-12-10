import "./style.css";
import Reveal from "../Reveal";
import type { PortfolioContent } from "../../data/content";

interface FooterProps {
  text: PortfolioContent;
}

const contactLinks = [
  {
    id: "whatsapp",
    href: "https://wa.me/5561981982879",
    icon: "/icons/contact/whatsapp.webp",
    external: true,
  },
  {
    id: "teams",
    href: "https://teams.microsoft.com/l/chat/0/0?users=samuel.wow27%40hotmail.com",
    icon: "/icons/contact/teams.ico",
    external: true,
  },
  {
    id: "email",
    href: "mailto:mail.samuel.contato@gmail.com",
    icon: "/icons/contact/email.ico",
    external: false,
  },
  {
    id: "github",
    href: "https://github.com/SamuelWSGIT",
    icon: "/icons/contact/github.ico",
    external: true,
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/samuellkq/",
    icon: "/icons/contact/linkedin.ico",
    external: true,
  },
  {
    id: "discord",
    href: "https://discord.com/users/276380508533948416",
    icon: "/icons/contact/discord.ico",
    external: true,
  },
] as const;

export default function Footer({ text }: FooterProps) {
  return (
    <footer className="site-footer section-shell" id="contato">
      <Reveal className="footer-main">
        <div>
          <p className="eyebrow">{text.footer.eyebrow}</p>
          <h2>{text.footer.title}</h2>
          <p className="footer-intro">{text.footer.intro}</p>
        </div>
        <nav className="footer-socials" aria-label={text.footer.contacts.label}>
          {contactLinks.map((contact) => (
            <a
              className={`footer-social-link footer-social-link-${contact.id}`}
              href={contact.href}
              key={contact.id}
              aria-label={text.footer.contacts[contact.id]}
              title={text.footer.contacts[contact.id]}
              target={contact.external ? "_blank" : undefined}
              rel={contact.external ? "noopener noreferrer" : undefined}
            >
              <img src={contact.icon} alt="" width="24" height="24" />
            </a>
          ))}
        </nav>
      </Reveal>
      <div className="footer-bottom">
        <span>{text.footer.rights}</span>
        <span>{text.footer.location}</span>
        <a href="#inicio">{text.footer.top}</a>
      </div>
    </footer>
  );
}
