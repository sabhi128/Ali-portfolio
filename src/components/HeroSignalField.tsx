import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { portfolioContent } from "../content/portfolioContent";
import "./HeroSignalField.css";

const FOCUS_LABELS = portfolioContent.signalLabels;

export function HeroSignalField() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const fieldRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.8 });
  const gradPos = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const drift = useTransform(smoothX, [0, 1], [-18, 18]);

  const onPointer = useCallback(
    (clientX: number) => {
      const el = fieldRef.current;
      if (!el) return;
      const { left, width } = el.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - left) / width));
      pointerX.set(ratio);
      const index = Math.min(
        FOCUS_LABELS.length - 1,
        Math.floor(ratio * FOCUS_LABELS.length)
      );
      setActive(index);
    },
    [pointerX]
  );

  useEffect(() => {
    if (reduced) return;
    const el = fieldRef.current;
    if (!el) return;

    const ambient = window.setInterval(() => {
      pointerX.set(0.35 + Math.sin(Date.now() / 4000) * 0.12);
    }, 80);

    return () => window.clearInterval(ambient);
  }, [pointerX, reduced]);

  return (
    <div
      className="signal-field"
      ref={fieldRef}
      onPointerMove={(e) => onPointer(e.clientX)}
      onPointerLeave={() => pointerX.set(0.5)}
      role="presentation"
    >
      <motion.div
        className="signal-field__ambient"
        style={{ x: reduced ? 0 : drift }}
        aria-hidden
      />
      <motion.div
        className="signal-field__beam"
        style={{
          backgroundPositionX: reduced ? "50%" : gradPos,
        }}
        aria-hidden
      />
      <ul className="signal-field__ticks">
        {FOCUS_LABELS.map((label, i) => (
          <li key={label}>
            <motion.button
              type="button"
              className={
                i === active
                  ? "signal-field__tick signal-field__tick--on"
                  : "signal-field__tick"
              }
              onClick={() => {
                pointerX.set((i + 0.5) / FOCUS_LABELS.length);
                setActive(i);
              }}
              initial={false}
              animate={{
                opacity: i === active ? 1 : 0.45,
                y: i === active ? 0 : 4,
              }}
              whileHover={
                reduced
                  ? undefined
                  : { scale: 1.02, y: -2, transition: { duration: 0.12 } }
              }
              whileTap={reduced ? undefined : { scale: 0.97 }}
              transition={{
                duration: reduced ? 0.15 : 0.45,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <span className="signal-field__index">0{i + 1}</span>
              <span className="signal-field__label">{label}</span>
            </motion.button>
          </li>
        ))}
      </ul>
      <motion.p
        className="signal-field__readout body-micro"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      >
        {FOCUS_LABELS[active]} / editorial cadence
      </motion.p>
    </div>
  );
}