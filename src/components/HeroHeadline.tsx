import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { portfolioContent } from "../content/portfolioContent";
import { HeroAnimatedLine } from "./HeroAnimatedLine";
import { useFitHeroTitle } from "../hooks/useFitHeroTitle";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { stagger } from "../motion/presets";
import "./HeroHeadline.css";

export function HeroHeadline() {
  const { hero } = portfolioContent;
  const reduced = useReducedMotion();
  const isNarrow = useMediaQuery("(max-width: 640px)");
  const ref = useRef<HTMLHeadingElement>(null);
  useFitHeroTitle(ref);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduced || isNarrow ? 0 : -80]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, reduced || isNarrow ? 1 : 0.96]);

  return (
    <motion.h1
      ref={ref}
      id="hero-heading"
      className="hero__title display-h1 hero__title--live"
      style={{ y: drift, scale }}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger.section, delayChildren: 0.05 } },
      }}
    >
      <motion.span
        className="hero__title-sheen"
        aria-hidden
        animate={
          reduced
            ? { opacity: 0 }
            : {
                x: ["-120%", "220%"],
                opacity: [0, 0.07, 0],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 2.5,
        }}
      />
      {hero.lines.map((line, index) => {
        const lineClass = [
          "hero__line",
          line.wireframe ? "hero__line--wire" : "",
          line.offset === "soft" ? "hero__line--nudge" : "",
          line.offset === "strong" ? "hero__line--offset" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <HeroAnimatedLine key={line.id} line={line} className={lineClass} index={index} />
        );
      })}
    </motion.h1>
  );
}