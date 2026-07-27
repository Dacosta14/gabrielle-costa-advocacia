import gabrielle from "../assets/image/gabrielle.jpg";
import "./SobreMim.css";

export default function SobreMim() {
  return (
    <section id="sobre" className="sobre">
      <div className="container sobre__inner">
        <div className="sobre__media">
          <img src={gabrielle} alt="Gabrielle Costa" className="sobre__foto" />
        </div>

        <div className="sobre__conteudo">
          <span className="sobre__eyebrow">Sobre mim</span>
          <h2 className="sobre__titulo">
            Olá, eu sou <br />
            <span>Gabrielle Costa</span>
          </h2>

          <p>
            Sou advogada previdenciarista e minha missão é ajudar pessoas a
            conquistarem seus direitos junto ao INSS.
          </p>
          <p>
            Acredito que cada caso é único e merece atenção, dedicação e
            transparência em cada etapa do processo.
          </p>
          <p>
            Estou aqui para te orientar e caminhar ao seu lado até a conquista
            do seu benefício.
          </p>

          <a href="#especialidades" className="sobre__btn">
            Conhecer mais
          </a>
        </div>
      </div>
    </section>
  );
}
