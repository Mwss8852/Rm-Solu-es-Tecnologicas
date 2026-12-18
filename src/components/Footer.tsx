import { useEffect, useRef, useState } from "react";
import { externalLinkProps, navItems, site, whatsappLink, whatsappMessages } from "../config/site";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "./ui/BrandIcons";
import { Logo } from "./ui/Logo";

type LegalKind = "terms" | "privacy";

const legalTitles: Record<LegalKind, string> = {
  terms: "Termos de Uso",
  privacy: "Política de Privacidade",
};

function LegalDialog({ kind, onClose }: { kind: LegalKind | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (kind && !dlg.open) dlg.showModal();
    if (!kind && dlg.open) dlg.close();
  }, [kind]);

  return (
    <dialog
      ref={ref}
      className="legal"
      aria-labelledby="legal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {kind && (
        <>
          <h3 id="legal-title">{legalTitles[kind]}</h3>
          <p>
            O texto oficial de {legalTitles[kind]} da {site.name} será publicado em breve. Em caso de
            dúvidas, fale conosco pelo WhatsApp.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a
              className="btn btn--whats btn--sm"
              href={whatsappLink(whatsappMessages.general)}
              {...externalLinkProps}
            >
              <WhatsappIcon />
              Falar no WhatsApp
            </a>
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              Fechar
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

function LegalLink({ kind, onOpen }: { kind: LegalKind; onOpen: (k: LegalKind) => void }) {
  const url = kind === "terms" ? site.legal.termsUrl : site.legal.privacyUrl;
  if (url) {
    return (
      <a className="linkbtn" href={url} {...externalLinkProps}>
        {legalTitles[kind]}
      </a>
    );
  }
  return (
    <button type="button" className="linkbtn" onClick={() => onOpen(kind)}>
      {legalTitles[kind]}
    </button>
  );
}

export function Footer() {
  const [legal, setLegal] = useState<LegalKind | null>(null);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <Logo />
          <div>
            <p className="footer__tag">
              Inovação hoje. <span>Crescimento sempre!</span>
            </p>
            <nav className="footer__nav" aria-label="Rodapé">
              {navItems.map((n) => (
                <a key={n.id} href={`#${n.id}`}>
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="socials">
            <a
              className="social"
              href={whatsappLink(whatsappMessages.general)}
              aria-label="WhatsApp"
              {...externalLinkProps}
            >
              <WhatsappIcon />
            </a>
            <a className="social" href={site.contact.instagram} aria-label="Instagram" {...externalLinkProps}>
              <InstagramIcon />
            </a>
            <a className="social" href={site.contact.facebook} aria-label="Facebook" {...externalLinkProps}>
              <FacebookIcon />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {site.year} RM Soluções Tecnológicas. Todos os direitos reservados.</p>
          <div className="legal-links">
            <LegalLink kind="terms" onOpen={setLegal} />
            <LegalLink kind="privacy" onOpen={setLegal} />
          </div>
        </div>
      </div>
      <LegalDialog kind={legal} onClose={() => setLegal(null)} />
    </footer>
  );
}
