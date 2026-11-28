import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./PageAmbient.css";

export function PageAmbient() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div className="page-ambient" aria-hidden>
      <motion.div
        className="page-ambient__orb page-ambient__orb--a"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          opacity: [0.25, 0.45, 0.3, 0.25],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="page-ambient__orb page-ambient__orb--b"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -10, 0],
          opacity: [0.15, 0.35, 0.2, 0.15],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}