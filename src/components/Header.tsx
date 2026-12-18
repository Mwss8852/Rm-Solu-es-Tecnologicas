import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { externalLinkProps, navItems, whatsappLink, whatsappMessages } from "../config/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { WhatsappIcon } from "./ui/BrandIcons";
import { Logo } from "./ui/Logo";

const ids = navItems.map((n) => n.id);

export function Header() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth > 980 && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const cta = whatsappLink(whatsappMessages.general);

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header__inner">
          <Logo />

          <nav className="nav" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-marker"
                    className="nav__marker"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="header__cta">
            <a className="btn btn--whats btn--sm" href={cta} {...externalLinkProps}>
              <WhatsappIcon />
              Fale Conosco
            </a>
            <button
              type="button"
              className="burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Navegação mobile">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className="mobile-link"
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.045 }}
                >
                  {item.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </motion.a>
              ))}
            </nav>
            <a
              className="btn btn--whats"
              href={cta}
              onClick={() => setOpen(false)}
              {...externalLinkProps}
            >
              <WhatsappIcon />
              Fale Conosco
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
