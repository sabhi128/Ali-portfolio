import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { portfolioContent } from "../content/portfolioContent";
import { HeroHeadline } from "./HeroHeadline";
import { HeroSignalField } from "./HeroSignalField";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { DURATION, EASE_ENTER, EASE_PREMIUM } from "../motion/presets";
import "./Hero.css";

export function Hero() {
  const { hero, wordmark, portrait, role, location } = portfolioContent;
  const reduced = useReducedMotion();
  const isNarrow = useMediaQuery("(max-width: 900px)");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduced || isNarrow ? 0 : 80]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced || isNarrow ? 0 : -40]);
  const ambientX = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -30]);

  return (
    <motion.section
      ref={sectionRef}
      className="hero section-block content-wrap"
      aria-labelledby="hero-heading"
      initial={reduced ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="hero__ambient"
        style={{ x: ambientX }}
        aria-hidden
      />
      <motion.p
        className="hero__wordmark gradient-text"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.section, ease: EASE_PREMIUM }}
      >
        {wordmark}
      </motion.p>
      <motion.p
        className="hero__meta body-micro"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: DURATION.card, ease: EASE_ENTER }}
      >
        <span>{role}</span>
        <span className="hero__meta-sep" aria-hidden="true">
          ·
        </span>
        <span>{location}</span>
      </motion.p>

      <motion.div className="hero__headline-block" style={{ y: copyY }}>
        <div className="hero__stage">
          <div className="hero__headline-col">
            <motion.figure
              className="hero__portrait"
              style={{ y: portraitY }}
              initial={{ opacity: 0, scale: 0.94, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ delay: 0.45, duration: DURATION.hero, ease: EASE_ENTER }}
              whileHover={
                reduced
                  ? undefined
                  : {
                      scale: 1.02,
                      rotate: 0,
                      transition: { duration: 0.35, ease: EASE_PREMIUM },
                    }
              }
            >
              <motion.img
                src={portrait}
                alt="Muhammad Ali, Full Stack Developer and UX Engineer"
                width={320}
                height={400}
                className="hero__portrait-img"
                whileHover={reduced ? undefined : { scale: 1.03 }}
                transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              />
            </motion.figure>
            <HeroHeadline />
          </div>
        </div>
        <motion.p
          className="hero__sub body-long"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: DURATION.section, ease: EASE_ENTER }}
        >
          {hero.subline}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: DURATION.section, ease: EASE_ENTER }}
      >
        <HeroSignalField />
      </motion.div>
    </motion.section>
  );
}