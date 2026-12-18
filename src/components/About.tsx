import { Check } from "lucide-react";
import { site } from "../config/site";
import { Reveal } from "./ui/Reveal";

const highlights = [
  "Soluções personalizadas",
  "Atendimento próximo e humanizado",
  "Tecnologia de ponta",
  "Suporte contínuo",
  "Resultados reais para o seu negócio",
];

export function About() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className="container about__grid">
        <Reveal x={-30} y={0}>
          <figure className="photo-wrap" style={{ margin: "0 auto" }}>
            <div className="photo neon neon--spin">
              <img
                src={site.media.founderPhoto}
                alt={`${site.founder.name}, fundador da ${site.name}`}
                width={1024}
                height={1536}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="corner corner--tl" aria-hidden="true" />
            <span className="corner corner--br" aria-hidden="true" />
            <figcaption className="nameplate neon">
              <strong>{site.founder.name}</strong>
              <span>{site.founder.role}</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal x={30} y={0} delay={0.1}>
          <div className="about__body">
            <span className="eyebrow">Sobre Nós</span>
            <h2 id="sobre-title">
              Sobre a <em className="grad-text">RM Soluções Tecnológicas</em>
            </h2>
            <p className="about__text">
              Meu nome é {site.founder.name}, e sou o fundador da {site.name}. Nossa missão é
              transformar ideias em soluções digitais, ajudando empresas a crescer com tecnologia,
              inovação e suporte de qualidade.
            </p>
            <p className="about__quote grad-text">Seu sucesso é a nossa prioridade!</p>

            <ul className="checks">
              {highlights.map((h) => (
                <li key={h}>
                  <Check aria-hidden="true" strokeWidth={3} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
