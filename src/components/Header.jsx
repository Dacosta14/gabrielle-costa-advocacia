import { useEffect, useState } from "react";
import "./Header.css";
import logo from "../assets/image/logo.png";

const LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre mim", href: "#sobre" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Artigos", href: "#artigos" },
  { label: "Perguntas frequentes", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__logo">
          <img
            src={logo}
            alt="Gabrielle Costa Advocacia"
            className="header__logo-img"
          />
          <span className="header__logo-text">
            Gabrielle Costa
            <small>Advocacia Previdenciária</small>
          </span>
        </a>

        <nav className={`header__nav ${menuOpen ? "is-open" : ""}`}>
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="https://wa.me/5511945810254"
          target="_blank"
          rel="noreferrer"
          className="header__cta"
        >
          Entre em contato <i className="bi bi-whatsapp" aria-hidden="true"></i>
        </a>

        <button
          className="header__burger"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
