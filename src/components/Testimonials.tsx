import { motion } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT, EASE_PREMIUM } from "../motion/presets";
import "./Testimonials.css";

export function Testimonials() {
  const { testimonials } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.12);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 36 : -28;

  return (
    <section
      id="voices"
      className="voices section-block content-wrap"
      ref={ref}
      aria-labelledby="voices-heading"
    >
      <motion.h2
        id="voices-heading"
        className="section-title"
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.3 }
            : { opacity: visible ? 1 : 0, y: visible ? 0 : enterY }
        }
        transition={{
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
      >
        Voices
      </motion.h2>
      <motion.div
        className="voices__row"
        initial="hidden"
        animate={visible ? "show" : "hidden"}
        variants={{
          show: { transition: { staggerChildren: 0.12 } },
        }}
      >
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={t.name + i}
            className="voices__quote"
            variants={{
              hidden: reduced ? { opacity: 0 } : { opacity: 0, y: enterY, x: i % 2 ? 20 : -20 },
              show: {
                opacity: 1,
                y: 0,
                x: 0,
                transition: { duration: DURATION.card + 0.1, ease: EASE_ENTER },
              },
            }}
            whileHover={
              reduced
                ? undefined
                : {
                    y: -6,
                    borderColor: "var(--accent-red)",
                    transition: { duration: 0.15, ease: EASE_PREMIUM },
                  }
            }
            animate={visible ? "show" : "hidden"}
            transition={{ duration: DURATION.exit, ease: EASE_EXIT }}
          >
            <p className="body-long">{t.quote}</p>
            <footer className="voices__attr body-micro">
              <cite>{t.name}</cite>
              <span className="voices__role">{t.role}</span>
            </footer>
          </motion.blockquote>
        ))}
      </motion.div>
    </section>
  );
}