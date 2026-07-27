import { useParams, Link, Navigate } from "react-router-dom";
import { ARTIGOS } from "./data/artigos";
import "./ArtigoDetalhe.css";

function parseCorpo(texto) {
  const linhas = texto
    .trim()
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const blocos = [];
  let listaAtual = null;

  const fecharLista = () => {
    if (listaAtual) {
      blocos.push(listaAtual);
      listaAtual = null;
    }
  };

  linhas.forEach((linha) => {
    if (linha.startsWith("## ")) {
      fecharLista();
      blocos.push({ tipo: "titulo", texto: linha.slice(3) });
    } else if (linha.startsWith("- ")) {
      if (!listaAtual || listaAtual.tipo !== "ul") {
        fecharLista();
        listaAtual = { tipo: "ul", itens: [] };
      }
      listaAtual.itens.push(linha.slice(2));
    } else if (/^\d+\.\s/.test(linha)) {
      if (!listaAtual || listaAtual.tipo !== "ol") {
        fecharLista();
        listaAtual = { tipo: "ol", itens: [] };
      }
      listaAtual.itens.push(linha.replace(/^\d+\.\s/, ""));
    } else if (linha.startsWith("Q: ")) {
      fecharLista();
      blocos.push({ tipo: "pergunta", texto: linha.slice(3) });
    } else if (linha.startsWith("A: ")) {
      fecharLista();
      blocos.push({ tipo: "resposta", texto: linha.slice(3) });
    } else {
      fecharLista();
      blocos.push({ tipo: "paragrafo", texto: linha });
    }
  });
  fecharLista();
  return blocos;
}

export default function ArtigoDetalhe() {
  const { slug } = useParams();
  const artigo = ARTIGOS.find((item) => item.slug === slug);

  if (!artigo) {
    return <Navigate to="/" replace />;
  }

  const relacionados = ARTIGOS.filter((item) => item.slug !== slug).slice(0, 2);
  const blocos = parseCorpo(artigo.textoCompleto);
  let primeiroParagrafo = true;

  return (
    <article className="artigo-detalhe">
      <header className="artigo-detalhe__hero">
        <div className="container">
          <Link to="/" className="artigo-detalhe__voltar">
            ← Voltar para o início
          </Link>
          <span className="artigo-detalhe__eyebrow">Artigo</span>
          <h1 className="artigo-detalhe__titulo">{artigo.titulo}</h1>
          <span className="artigo-detalhe__meta">
            <i className="bi bi-clock" aria-hidden="true"></i> 5 min de leitura
          </span>
        </div>
      </header>

      <div className="container artigo-detalhe__inner">
        <img src={artigo.imagem} alt="" className="artigo-detalhe__imagem" />

        <div className="artigo-detalhe__corpo">
          {blocos.map((bloco, i) => {
            if (bloco.tipo === "titulo") {
              return <h2 key={i}>{bloco.texto}</h2>;
            }
            if (bloco.tipo === "ul") {
              return (
                <ul key={i}>
                  {bloco.itens.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (bloco.tipo === "ol") {
              return (
                <ol key={i}>
                  {bloco.itens.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ol>
              );
            }
            if (bloco.tipo === "pergunta") {
              return (
                <p key={i} className="artigo-detalhe__pergunta">
                  {bloco.texto}
                </p>
              );
            }
            if (bloco.tipo === "resposta") {
              return (
                <p key={i} className="artigo-detalhe__resposta">
                  {bloco.texto}
                </p>
              );
            }
            const isLead = primeiroParagrafo;
            primeiroParagrafo = false;
            return (
              <p
                key={i}
                className={isLead ? "artigo-detalhe__lead" : undefined}
              >
                {bloco.texto}
              </p>
            );
          })}
        </div>

        <div className="artigo-detalhe__cta">
          <div>
            <strong>Ficou com alguma dúvida sobre esse assunto?</strong>
            <p>Fale direto comigo e vamos entender o seu caso.</p>
          </div>
          <a
            href="https://wa.me/5511945810254"
            target="_blank"
            rel="noreferrer"
            className="artigo-detalhe__cta-btn"
          >
            <i className="bi bi-whatsapp" aria-hidden="true"></i>
            <span>Falar com a Gabrielle</span>
          </a>
        </div>

        {relacionados.length > 0 && (
          <div className="artigo-detalhe__relacionados">
            <h2>Leia também</h2>
            <div className="artigo-detalhe__relacionados-grid">
              {relacionados.map((item) => (
                <Link
                  to={`/artigos/${item.slug}`}
                  key={item.slug}
                  className="artigo-detalhe__relacionado-card"
                >
                  <img src={item.imagem} alt="" />
                  <span>{item.titulo}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
