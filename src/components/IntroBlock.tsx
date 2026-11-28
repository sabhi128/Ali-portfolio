import { motion } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT } from "../motion/presets";
import "./IntroBlock.css";

export function IntroBlock() {
  const { intro } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.15);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 40 : -30;

  return (
    <section id="about" className="intro section-block content-wrap" ref={ref}>
      <motion.h2
        className="section-title section-title--accent"
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.25 }
            : {
                opacity: visible ? 1 : 0,
                y: visible ? 0 : enterY,
                scale: visible ? 1 : 0.96,
              }
        }
        transition={{
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
        whileHover={{ x: 8 }}
      >
        {intro.heading}
      </motion.h2>
      <motion.p
        className="intro__body body-long"
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.25 }
            : {
                opacity: visible ? 1 : 0,
                y: visible ? 0 : enterY * 0.8,
              }
        }
        transition={{
          delay: visible ? 0.12 : 0,
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
      >
        {intro.body}
      </motion.p>
    </section>
  );
}