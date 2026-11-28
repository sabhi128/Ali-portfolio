import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER } from "../motion/presets";
import "./WireframeWord.css";

type Props = {
  word: string;
  play?: boolean;
};

const LAYERS = 6;

export function WireframeWord({ word, play = true }: Props) {
  const reduced = useReducedMotion();
  const isNarrow = useMediaQuery("(max-width: 640px)");
  const [live, setLive] = useState(false);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, reduced ? 0 : 32]);
  const parallaxX = useTransform(scrollY, [0, 600], [0, reduced ? 0 : -12]);

  const depthStep = isNarrow ? 2 : 3.5;
  const driftBase = isNarrow ? 3 : 8;

  const onEntranceDone = () => {
    if (!reduced) setLive(true);
  };

  return (
    <motion.span className="wire-word" style={{ y: parallaxY, x: parallaxX }}>
      <span className="wire-word__echo-layer" aria-hidden>
        {Array.from({ length: LAYERS - 1 }, (_, i) => {
          const depth = (i + 1) * depthStep;
          const loopSeconds = 3.8 + i * 0.55;
          const drift = driftBase + i * (isNarrow ? 1.5 : 3);

          return (
            <motion.span
              key={i}
              className="wire-word__echo"
              data-echo={i}
              initial={
                reduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      x: -depth - 40,
                      y: -depth - 40,
                      scale: 1.06,
                    }
              }
              animate={
                !play
                  ? { opacity: 0, x: -depth, y: -depth }
                  : live
                    ? {
                        x: [depth, depth + drift, depth + drift * 0.5, depth + drift, depth],
                        y: [
                          depth,
                          depth + drift * 0.75,
                          depth + drift,
                          depth + drift * 0.55,
                          depth,
                        ],
                        opacity: [
                          0.16 + i * 0.04,
                          0.38,
                          0.26,
                          0.4,
                          0.16 + i * 0.04,
                        ],
                        scale: [
                          1 - i * 0.014,
                          1 - i * 0.01,
                          1 - i * 0.018,
                          1 - i * 0.012,
                          1 - i * 0.014,
                        ],
                      }
                    : {
                        opacity: 0.2 + i * 0.05,
                        x: depth,
                        y: depth,
                        scale: 1 - i * 0.014,
                      }
              }
              transition={
                live
                  ? {
                      duration: loopSeconds,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.12,
                    }
                  : {
                      delay: 0.2 + i * 0.09,
                      duration: DURATION.hero,
                      ease: EASE_ENTER,
                    }
              }
            >
              {word}
            </motion.span>
          );
        })}
      </span>

      <motion.span
        className="wire-word__front"
        initial={reduced ? { opacity: 0 } : { opacity: 0, x: -16 }}
        animate={
          !play
            ? { opacity: 0, x: -16 }
            : live
              ? {
                  opacity: [1, 0.95, 1],
                  x: [0, 1, -1, 0],
                  y: [0, -1, 0],
                }
              : { opacity: 1, x: 0, y: 0 }
        }
        transition={
          live
            ? { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            : {
                delay: 0.35 + LAYERS * 0.05,
                duration: DURATION.hero,
                ease: EASE_ENTER,
              }
        }
        onAnimationComplete={onEntranceDone}
      >
        {word}
      </motion.span>
      <span className="sr-only">{word}</span>
    </motion.span>
  );
}