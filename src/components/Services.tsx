import { ArrowRight } from "lucide-react";
import { externalLinkProps, whatsappLink, whatsappMessages } from "../config/site";
import { services } from "../data/services";
import { Reveal } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { TiltCard } from "./ui/TiltCard";

export function Services() {
  return (
    <section id="servicos" className="section" aria-labelledby="servicos-title">
      <div className="container">
        <SectionHead
          id="servicos-title"
          title="Nossos Serviços"
          subtitle="Soluções completas para o seu negócio."
        />

        <div className="services__grid">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.id} delay={(i % 3) * 0.1}>
                <TiltCard className="neon service">
                  <span className="service__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{s.title}</h3>
                  <p className="service__headline">{s.headline}</p>
                  <p className="service__desc">{s.description}</p>
                  <a
                    className="service__link"
                    href={whatsappLink(whatsappMessages.service(s.title))}
                    {...externalLinkProps}
                  >
                    Solicitar informações
                    <ArrowRight aria-hidden="true" />
                    <span className="sr-only"> sobre {s.title} pelo WhatsApp</span>
                  </a>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
