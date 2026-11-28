import React from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT, stagger } from "../../motion/presets";

type Props = {
  className?: string;
  staggerBy?: number;
  childClassName?: string;
  children: React.ReactNode;
};

export function StaggerReveal({
  className,
  staggerBy = stagger.grid,
  childClassName,
  children,
}: Props) {
  const reduced = useReducedMotion();
  const { ref, visible, direction } = useScrollReveal<HTMLDivElement>(0.08);
  const enterY = direction === "down" ? 40 : -28;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={visible ? "show" : "hidden"}
      variants={{
        hidden: { opacity: 1 },
        show: {
          opacity: 1,
          transition: { staggerChildren: staggerBy, delayChildren: 0.06 },
        },
      }}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          className={childClassName}
          variants={{
            hidden: reduced
              ? { opacity: 0 }
              : { opacity: 0, y: enterY, scale: 0.985 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: DURATION.card, ease: EASE_ENTER },
            },
          }}
          animate={visible ? "show" : "hidden"}
          transition={{ duration: DURATION.exit, ease: EASE_EXIT }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}