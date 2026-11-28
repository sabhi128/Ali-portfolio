import React, { useEffect, useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT } from "../../motion/presets";

type Props = Omit<HTMLMotionProps<"div">, "children"> & {
  as?: "div" | "section" | "article";
  delay?: number;
  offset?: number;
  /** If true, stays visible after first enter (no exit) */
  once?: boolean;
  children: React.ReactNode;
};

const tagMap = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
};

export function ScrollReveal({
  as = "div",
  delay = 0,
  offset = 56,
  once = false,
  children,
  className,
  style,
  ...rest
}: Props) {
  const reduced = useReducedMotion();
  const { ref, visible, direction } = useScrollReveal<HTMLDivElement>(0.12);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (visible) setHasEntered(true);
  }, [visible]);

  const isShown = once ? hasEntered : visible;
  const enterY = direction === "down" ? offset : -offset * 0.7;
  const exitY = direction === "down" ? -28 : 36;

  const Comp = tagMap[as];

  return (
    <Comp
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={
        reduced
          ? { opacity: isShown ? 1 : 0.25, y: 0 }
          : {
              opacity: isShown ? 1 : 0,
              y: isShown ? 0 : once ? 0 : exitY,
            }
      }
      variants={{
        hidden: reduced
          ? { opacity: 0.3 }
          : { opacity: 0, y: enterY },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{
        delay: isShown ? delay : 0,
        duration: isShown ? DURATION.section : DURATION.exit,
        ease: isShown ? EASE_ENTER : EASE_EXIT,
      }}
      {...rest}
    >
      {children}
    </Comp>
  );
}