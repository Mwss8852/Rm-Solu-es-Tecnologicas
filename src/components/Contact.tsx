import { ArrowUpRight } from "lucide-react";
import { externalLinkProps, site, whatsappLink, whatsappMessages } from "../config/site";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "./ui/BrandIcons";
import { Reveal } from "./ui/Reveal";

export function Contact() {
  const { contact } = site;
  return (
    <section id="contato" className="section" aria-labelledby="contato-title">
      <div className="container">
        <Reveal>
          <div className="contact__panel neon neon--spin">
            <div className="contact__head">
              <span className="eyebrow">Contato</span>
              <h2 id="contato-title">
                Vamos transformar suas <span className="grad-text">ideias</span> em realidade?
              </h2>
              <p>
                Entre em contato com a RM Soluções Tecnológicas e descubra como podemos ajudar seu
                negócio a crescer.
              </p>
              <a
                className="btn btn--whats"
                href={whatsappLink(whatsappMessages.quote)}
                {...externalLinkProps}
              >
                <WhatsappIcon />
                Solicitar orçamento
              </a>
            </div>

            <div className="channels">
              <article className="channel">
                <span className="channel__icon channel__icon--wa">
                  <WhatsappIcon />
                </span>
                <h3>WhatsApp</h3>
                <p className="num">{contact.whatsappDisplay}</p>
                <p>Atendimento rápido e personalizado</p>
                <a
                  className="btn btn--whats btn--sm"
                  href={whatsappLink(whatsappMessages.general)}
                  {...externalLinkProps}
                >
                  Chamar no WhatsApp
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>

              <article className="channel">
                <span className="channel__icon channel__icon--ig">
                  <InstagramIcon />
                </span>
                <h3>Instagram</h3>
                <p className="num" style={{ fontSize: "1.2rem" }}>
                  {contact.instagramHandle}
                </p>
                <p>Siga-nos e acompanhe nossas novidades</p>
                <a className="btn btn--ghost btn--sm" href={contact.instagram} {...externalLinkProps}>
                  Ver perfil
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>

              <article className="channel">
                <span className="channel__icon channel__icon--fb">
                  <FacebookIcon />
                </span>
                <h3>Facebook</h3>
                <p className="num" style={{ fontSize: "1.2rem" }}>
                  RM Soluções Tecnológicas
                </p>
                <p>Visite nossa página oficial</p>
                <a className="btn btn--ghost btn--sm" href={contact.facebook} {...externalLinkProps}>
                  Ver página
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
