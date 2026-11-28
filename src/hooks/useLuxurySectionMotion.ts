import { useScrollReveal } from "./useScrollReveal";
import { useReducedMotion } from "./useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT } from "../motion/presets";

type Options = {
  threshold?: number;
  enterY?: number;
};

/** Bidirectional scroll reveal tuned for premium enter/exit timing. */
export function useLuxurySectionMotion<T extends HTMLElement = HTMLElement>(
  options: Options = {}
) {
  const { threshold = 0.14, enterY: enterOverride } = options;
  const reduced = useReducedMotion();
  const { ref, visible, direction } = useScrollReveal<T>(threshold, "0px 0px -5% 0px");

  const enterY = enterOverride ?? (direction === "down" ? 56 : -40);
  const exitY = direction === "down" ? -32 : 44;

  const motionState = reduced
    ? { opacity: visible ? 1 : 0.4 }
    : {
        opacity: visible ? 1 : 0,
        y: visible ? 0 : exitY,
        scale: visible ? 1 : 0.985,
      };

  const transition = {
    duration: visible ? DURATION.section + 0.15 : DURATION.exit,
    ease: visible ? EASE_ENTER : EASE_EXIT,
  };

  return { ref, visible, direction, enterY, motionState, transition };
}