import { motion } from "framer-motion";
import { useState } from "react";
import { WireframeWord } from "./WireframeWord";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import type { HeroLine } from "../content/portfolioContent";
import { DURATION, EASE_ENTER } from "../motion/presets";

const lineRevealTall = {
  hidden: {
    opacity: 0,
    y: 96,
    clipPath: "inset(100% 0 0 0)",
  },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: DURATION.hero, ease: EASE_ENTER },
  },
};

const lineRevealCompact = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.hero * 0.75, ease: EASE_ENTER },
  },
};

type Props = {
  line: HeroLine;
  className: string;
  index: number;
};

export function HeroAnimatedLine({ line, className, index }: Props) {
  const reduced = useReducedMotion();
  const isNarrow = useMediaQuery("(max-width: 640px)");
  const [live, setLive] = useState(false);
  const floatDuration = 4.5 + index * 0.35;
  const reveal = isNarrow ? lineRevealCompact : lineRevealTall;

  return (
    <motion.span
      className={className}
      variants={reduced ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : reveal}
      initial={reduced ? undefined : "hidden"}
      animate={
        reduced
          ? { opacity: 1 }
          : live && !line.wireframe
            ? {
                y: [0, -3, 2, -1, 0],
                opacity: [1, 0.96, 1, 0.98, 1],
              }
            : live && line.wireframe
              ? { y: [0, -2, 1, 0], opacity: 1 }
              : "show"
      }
      transition={
        live && !line.wireframe
          ? {
              duration: floatDuration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.08,
            }
          : live && line.wireframe
            ? {
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined
      }
      onAnimationComplete={() => {
        if (!reduced) setLive(true);
      }}
    >
      {line.wireframe ? <WireframeWord word={line.text} /> : line.text}
    </motion.span>
  );
}