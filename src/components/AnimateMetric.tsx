import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER } from "../motion/presets";

type Props = {
  value: string;
  active: boolean;
};

function parseNumeric(value: string): { num: number; suffix: string } | null {
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return null;
  return { num: parseFloat(match[1]), suffix: match[2] };
}

export function AnimateMetric({ value, active }: Props) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    animationRef.current?.stop();
    animationRef.current = null;

    const parsed = parseNumeric(value);

    if (reduced || !parsed) {
      setShown(value);
      return;
    }

    if (!active) {
      const dec = parsed.num % 1 !== 0 ? 1 : 0;
      setShown(`${(0).toFixed(dec)}${parsed.suffix}`);
      return;
    }

    const dec = parsed.num % 1 !== 0 ? 1 : 0;
    const controls = animate(0, parsed.num, {
      duration: DURATION.hero * 0.85,
      ease: EASE_ENTER,
      onUpdate: (v) => {
        setShown(`${v.toFixed(dec)}${parsed.suffix}`);
      },
      onComplete: () => {
        setShown(value);
      },
    });

    animationRef.current = controls;

    return () => {
      controls.stop();
    };
  }, [active, value, reduced]);

  return <span className="metrics__value section-title">{shown}</span>;
}