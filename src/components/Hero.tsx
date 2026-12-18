import { motion, useScroll, useTransform } from "framer-motion";
import { Handshake, Headset, Rocket, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { externalLinkProps, whatsappLink, whatsappMessages } from "../config/site";
import { HeroBackdrop } from "./HeroBackdrop";
import { WhatsappIcon } from "./ui/BrandIcons";

const TITLE: { word: string; accent?: boolean }[] = [
  { word: "Transforme" },
  { word: "seu" },
  { word: "negócio" },
  { word: "com" },
  { word: "tecnologia", accent: true },
  { word: "de" },
  { word: "ponta." },
];

const differentials = [
  { icon: Rocket, label: "Inovação" },
  { icon: ShieldCheck, label: "Qualidade" },
  { icon: Handshake, label: "Parceria" },
  { icon: Headset, label: "Suporte Especializado" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbA = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const orbB = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <section id="inicio" className="hero" ref={ref} aria-labelledby="hero-title">
      <HeroBackdrop />
      <motion.div className="hero__orb hero__orb--a" style={{ y: orbA }} aria-hidden="true" />
      <motion.div className="hero__orb hero__orb--b" style={{ y: orbB }} aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title">
            {TITLE.map(({ word, accent }, i) => (
              <span key={word + i}>
                <span className="word">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className={accent ? "grad-text" : undefined}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
          >
            A RM Soluções Tecnológicas oferece soluções completas para levar sua empresa ao próximo
            nível, com <strong>sites</strong>, sistemas, Agentes de IA, automações e muito mais.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7 }}
          >
            <a
              className="btn btn--whats"
              href={whatsappLink(whatsappMessages.general)}
              {...externalLinkProps}
            >
              <WhatsappIcon />
              Fale Conosco Agora!
            </a>
            <a className="btn btn--ghost" href="#servicos">
              Conheça nossos serviços.
            </a>
          </motion.div>

          <motion.ul
            className="diffs"
            aria-label="Nossos diferenciais"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
          >
            {differentials.map(({ icon: Icon, label }) => (
              <li className="diff" key={label}>
                <Icon aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

      </div>
    </section>
  );
}
