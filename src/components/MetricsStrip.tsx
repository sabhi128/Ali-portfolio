import { motion } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AnimateMetric } from "./AnimateMetric";
import { DURATION, EASE_ENTER, EASE_EXIT } from "../motion/presets";
import "./MetricsStrip.css";

export function MetricsStrip() {
  const { metrics } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.15);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 28 : -20;

  return (
    <section
      id="proof"
      className="metrics section-block content-wrap"
      ref={ref}
      aria-label="Proof metrics"
    >
      <motion.hr
        className="divider"
        initial={false}
        animate={{ scaleX: visible ? 1 : 0 }}
        transition={{ duration: DURATION.section, ease: EASE_ENTER }}
        style={{ transformOrigin: "left center" }}
      />
      <motion.ul
        className="metrics__list"
        initial="hidden"
        animate={visible ? "show" : "hidden"}
        variants={{
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
        }}
      >
        {metrics.map((m) => (
          <motion.li
            key={m.label}
            className="metrics__item"
            variants={{
              hidden: reduced ? { opacity: 0 } : { opacity: 0, y: enterY, x: -12 },
              show: {
                opacity: 1,
                y: 0,
                x: 0,
                transition: { duration: DURATION.card, ease: EASE_ENTER },
              },
            }}
            transition={{ duration: DURATION.exit, ease: EASE_EXIT }}
            whileHover={reduced ? undefined : { x: 6 }}
          >
            <AnimateMetric value={m.value} active={visible} />
            <span className="metrics__label body-micro">{m.label}</span>
          </motion.li>
        ))}
      </motion.ul>
      <motion.hr
        className="divider"
        initial={false}
        animate={{ scaleX: visible ? 1 : 0 }}
        transition={{ delay: visible ? 0.15 : 0, duration: DURATION.section, ease: EASE_ENTER }}
        style={{ transformOrigin: "right center" }}
      />
    </section>
  );
}