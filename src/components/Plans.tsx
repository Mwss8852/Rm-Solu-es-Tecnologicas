import { ArrowRight, Check, Sparkles } from "lucide-react";
import { externalLinkProps, whatsappLink, whatsappMessages } from "../config/site";
import { plans } from "../data/plans";
import { PlanArt } from "./PlanArt";
import { Reveal } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";
import { TiltCard } from "./ui/TiltCard";

export function Plans() {
  return (
    <section id="planos" className="section" aria-labelledby="planos-title">
      <div className="container">
        <SectionHead
          id="planos-title"
          title="Nossos Planos"
          subtitle="Escolha o plano ideal para o seu negócio."
        />

        <div className="plans__grid">
          {plans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.12}>
              <TiltCard className={`neon plan${plan.featured ? " plan--featured" : ""}`}>
                {plan.featured && (
                  <span className="plan__badge">
                    <Sparkles aria-hidden="true" />
                    Premium
                  </span>
                )}
                <div className="plan__head">
                  <h3>{plan.name}</h3>
                  <span>{plan.category}</span>
                </div>

                <div className="plan__art">
                  {plan.image ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${plan.image}`}
                      alt={`Ilustração do plano ${plan.name}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <PlanArt visual={plan.visual} />
                  )}
                </div>

                <p className="plan__desc">{plan.description}</p>

                {plan.price && <p className="plan__price">{plan.price}</p>}
                {plan.features && plan.features.length > 0 && (
                  <ul className="plan__features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <Check aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                <a
                  className={`btn btn--block ${plan.featured ? "btn--gold" : "btn--blue"}`}
                  href={whatsappLink(whatsappMessages.plan(plan.name))}
                  {...externalLinkProps}
                >
                  Solicitar Plano
                  <ArrowRight aria-hidden="true" />
                  <span className="sr-only"> {plan.name} pelo WhatsApp</span>
                </a>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
