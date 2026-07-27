import "./Especialidades.css";

const ITENS = [
  {
    icon: "bi-person-wheelchair",
    titulo: "BPC / LOAS",
    texto: "Benefício assistencial para idosos e pessoas com deficiência.",
  },
  {
    icon: "bi-heart-pulse",
    titulo: "Salário-Maternidade",
    texto: "Proteção ao direito da mãe durante o período de afastamento.",
  },
  {
    icon: "bi-bandaid",
    titulo: "Auxílio-Acidente",
    texto: "Indenização para quem sofreu redução da capacidade laboral.",
  },
  {
    icon: "bi-universal-access",
    titulo: "Aposentadoria PCD",
    texto: "Regras diferenciadas para pessoas com deficiência.",
  },
  {
    icon: "bi-clock-history",
    titulo: "Aposentadoria por Idade",
    texto: "Planejamento para uma aposentadoria tranquila e segura.",
  },
  {
    icon: "bi-people",
    titulo: "Pensão por Morte",
    texto: "Amparo financeiro para familiares em momentos difíceis.",
  },
  {
    icon: "bi-shield-plus",
    titulo: "Benefícios por Incapacidade",
    texto: "Auxílio-doença, aposentadoria por invalidez e outros benefícios.",
  },
  {
    icon: "bi-hourglass-split",
    titulo: "Aposentadoria por Tempo de Contribuição",
    texto: "Conquista baseada no tempo de contribuição ao INSS.",
  },
];

export default function Especialidades() {
  return (
    <section id="especialidades" className="especialidades">
      <div className="container">
        <span className="especialidades_eyebrown">Especialidades</span>
        <h2 className="especialidades_titulo">Como posso te ajudar</h2>
        <div className="especialidades__grid">
          {ITENS.map((item, i) => (
            <div
              key={item.titulo}
              className="especialidades__card"
              style={{ "--delay": "${0.08 * (i % 4)}s" }}
            >
              {" "}
              <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
