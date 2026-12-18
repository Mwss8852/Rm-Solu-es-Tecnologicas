import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star, User } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { testimonials } from "../data/testimonials";
import { Reveal } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";

const GAP = 22;

function usePerView() {
  const calc = () => (window.innerWidth < 700 ? 1 : window.innerWidth < 1050 ? 2 : 3);
  const [n, setN] = useState(calc);
  useEffect(() => {
    const onResize = () => setN(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return n;
}

export function Testimonials() {
  const reduce = useReducedMotion();
  const perView = usePerView();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [vw, setVw] = useState(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);

  const max = Math.max(0, testimonials.length - perView);
  const cardW = vw ? (vw - GAP * (perView - 1)) / perView : 0;

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setVw(el.clientWidth));
    ro.observe(el);
    setVw(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => setIndex((i) => Math.min(i, max)), [max]);

  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(max, i))), [max]);

  useEffect(() => {
    if (reduce || paused || max === 0) return;
    const t = window.setInterval(() => setIndex((i) => (i >= max ? 0 : i + 1)), 6500);
    return () => window.clearInterval(t);
  }, [reduce, paused, max]);

  const onDown = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (dx < -50) go(index + 1);
    else if (dx > 50) go(index - 1);
  };

  return (
    <section id="depoimentos" className="section" aria-labelledby="depoimentos-title">
      <div className="container">
        <SectionHead
          id="depoimentos-title"
          title="Depoimentos"
          subtitle="O que nossos clientes dizem sobre a RM."
        />

        <Reveal>
          <div
            className="carousel"
            role="region"
            aria-roledescription="carrossel"
            aria-label="Depoimentos de clientes"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div
              className="carousel__viewport"
              ref={viewportRef}
              onPointerDown={onDown}
              onPointerUp={onUp}
              onPointerCancel={() => (startX.current = null)}
            >
              <motion.div
                className="carousel__track"
                style={{ gap: GAP }}
                animate={{ x: cardW ? -index * (cardW + GAP) : 0 }}
                transition={{ type: "spring", stiffness: 210, damping: 30 }}
              >
                {testimonials.map((t, i) => (
                  <article
                    key={t.id}
                    className={`testimonial neon${t.placeholder ? " testimonial--ph" : ""}`}
                    style={{
                      width: cardW || `calc((100% - ${GAP * (perView - 1)}px) / ${perView})`,
                    }}
                    aria-roledescription="slide"
                    aria-label={`${i + 1} de ${testimonials.length}`}
                  >
                    {t.placeholder && <span className="tag-example">Exemplo</span>}
                    <Quote className="testimonial__quote" aria-hidden="true" />
                    <div className="stars" role="img" aria-label={`Avaliação: ${t.rating} de 5 estrelas`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className={n <= t.rating ? "" : "off"} aria-hidden="true" />
                      ))}
                    </div>
                    <p>{t.text}</p>
                    <div className="testimonial__who">
                      <span className="avatar">
                        {t.photo ? (
                          <img
                            src={`${import.meta.env.BASE_URL}${t.photo}`}
                            alt={`Foto de ${t.name}`}
                            loading="lazy"
                            draggable={false}
                          />
                        ) : (
                          <User aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <strong>{t.name}</strong>
                        <span>{t.company}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>

            {max > 0 && (
              <div className="carousel__controls">
                <button
                  type="button"
                  className="arrow"
                  onClick={() => go(index - 1)}
                  disabled={index === 0}
                  aria-label="Depoimento anterior"
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <div className="dots" role="group" aria-label="Escolher depoimento">
                  {Array.from({ length: max + 1 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      className="dot"
                      aria-current={i === index ? "true" : undefined}
                      aria-label={`Ir para o depoimento ${i + 1}`}
                      onClick={() => go(i)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="arrow"
                  onClick={() => go(index + 1)}
                  disabled={index === max}
                  aria-label="Próximo depoimento"
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
