import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_PREMIUM } from "../motion/presets";

type Props = {
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

export function PressableButton({
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  onClick,
}: Props) {
  const reduced = useReducedMotion();
  const base = variant === "primary" ? "btn-primary" : "btn-secondary";

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} pressable ${className}`.trim()}
      whileHover={
        reduced || disabled
          ? undefined
          : {
              scale: 1.03,
              y: -2,
              transition: { duration: DURATION.hover, ease: EASE_PREMIUM },
            }
      }
      whileTap={
        reduced || disabled
          ? undefined
          : {
              scale: 0.96,
              y: 1,
              transition: { duration: DURATION.press, ease: EASE_PREMIUM },
            }
      }
    >
      <motion.span
        className="pressable__label"
        whileTap={reduced ? undefined : { y: 2 }}
        transition={{ duration: 0.08 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}