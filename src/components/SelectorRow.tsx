import { motion } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT, EASE_PREMIUM } from "../motion/presets";
import "./SelectorRow.css";

export function SelectorRow() {
  const { selectorCards } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.1);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 36 : -28;

  return (
    <section id="process" className="selector section-block content-wrap" ref={ref}>
      <motion.div
        className="selector__grid"
        initial="hidden"
        animate={visible ? "show" : "hidden"}
        variants={{
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
        }}
      >
        {selectorCards.map((card) => (
          <motion.article
            key={card.id}
            className="selector__card"
            variants={{
              hidden: reduced ? { opacity: 0 } : { opacity: 0, y: enterY },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: DURATION.card, ease: EASE_ENTER },
              },
            }}
            whileHover={
              reduced
                ? undefined
                : {
                    y: -6,
                    transition: { duration: 0.12, ease: EASE_PREMIUM },
                  }
            }
            animate={visible ? "show" : "hidden"}
            transition={{ duration: DURATION.exit, ease: EASE_EXIT }}
          >
            <motion.span
              className="selector__vlabel"
              aria-hidden
              animate={visible ? { opacity: [0.4, 1, 0.6] } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              {card.verticalLabel}
            </motion.span>
            <span className="selector__id body-micro">{card.id}</span>
            <h2 className="selector__title">{card.title}</h2>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}