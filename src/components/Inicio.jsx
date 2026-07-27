import "./Inicio.css";
import artigo from "../assets/image/artigo.jpeg";

const DIFERENCIAIS = [
  { icon: "bi-people", label: "Atendimento humanizado" },
  { icon: "bi-shield-check", label: "Atuação estratégica e personalizada" },
  { icon: "bi-file-earmark-text", label: "Acompanhamento em todas as etapas" },
  { icon: "bi-award", label: "Compromisso com o seu direito" },
];

export default function Inicio() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__eyebrow">Advocacia previdenciária</span>

          <h1 className="hero__title">
            Direitos que <em>transformam</em> vidas.
          </h1>

          <p className="hero__subtitle">
            Atendimento próximo, humanizado e estratégico para te ajudar a
            conquistar o que é seu por direito.
          </p>

          <div className="hero__actions">
            <a
              href="https://wa.me/5511945810254"
              target="_blank"
              rel="noreferrer"
              className="hero__btn hero__btn--primary"
            >
              <i className="bi bi-whatsapp" aria-hidden="true"></i>
              <span>Falar comigo</span>
            </a>

            <a href="#sobre" className="hero__btn hero__btn--ghost">
              <span>Saiba seus direitos</span>
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="hero__media">
          <img src={artigo} alt="Gabrielle Costa" className="hero__image" />
        </div>
      </div>

      <div className="container">
        <ul className="hero__diferenciais">
          {DIFERENCIAIS.map((item, index) => (
            <li key={item.label} style={{ "--delay": `${0.15 * index}s` }}>
              <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
