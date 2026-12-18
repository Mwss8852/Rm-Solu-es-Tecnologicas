import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { externalLinkProps, whatsappLink, whatsappMessages } from "../config/site";
import { WhatsappIcon } from "./ui/BrandIcons";

export function WhatsAppButton() {
  const [hint, setHint] = useState(false);

  // Mostra o tooltip rapidamente na primeira visita para chamar atenção.
  useEffect(() => {
    const show = window.setTimeout(() => setHint(true), 3200);
    const hide = window.setTimeout(() => setHint(false), 7200);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return (
    <motion.div
      className="wa-float"
      initial={{ opacity: 0, scale: 0.4, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
    >
      <a
        href={whatsappLink(whatsappMessages.general)}
        aria-label="Fale conosco pelo WhatsApp"
        {...externalLinkProps}
      >
        <WhatsappIcon />
      </a>
      <span className={`wa-tip${hint ? " is-open" : ""}`} aria-hidden="true">
        Fale conosco
      </span>
    </motion.div>
  );
}
