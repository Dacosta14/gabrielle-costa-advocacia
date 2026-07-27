import { Link } from "react-router-dom";
import "./Artigos.css";
import { ARTIGOS } from "./data/artigos";

export default function Artigos() {
  return (
    <section id="artigos" className="artigos">
      <div className="container artigos__grid">
        <div className="artigos__conteudo">
          <header className="artigos__header">
            <div>
              <span className="artigos__eyebrow">Artigos recentes</span>
              <h2 className="artigos__titulo">
                Conteúdo que informa e orienta
              </h2>
            </div>
          </header>

          <div className="artigos__cards">
            {ARTIGOS.map((artigo) => (
              <article className="artigo__card" key={artigo.slug}>
                <Link to={`/artigos/${artigo.slug}`} className="artigo__link">
                  <img src={artigo.imagem} alt="" loading="lazy" />
                  <div className="artigo__body">
                    <h3>{artigo.titulo}</h3>
                    <p>{artigo.resumo}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        <aside className="artigos__cta" aria-labelledby="artigos-cta-title">
          <span className="artigos__cta-eyebrow">Vamos conversar?</span>

          <h3 id="artigos-cta-title">Fale comigo e tire suas dúvidas</h3>

          <p>
            Estou pronta para te ouvir e encontrar o melhor caminho para o seu
            caso.
          </p>

          <a
            href="https://wa.me/5511945810254"
            target="_blank"
            rel="noreferrer"
            className="artigos__cta-btn"
          >
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
            <span>Entrar em contato</span>
          </a>

          <span className="artigos__cta-nota">
            Atendimento online para todo o Brasil.
          </span>
        </aside>
      </div>
    </section>
  );
}
