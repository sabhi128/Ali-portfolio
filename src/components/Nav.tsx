import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollDirection } from "../hooks/useScrollDirection";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_PREMIUM } from "../motion/presets";
import "./Nav.css";

export function Nav() {
  const { nav, activeNavId, wordmark, lang } = portfolioContent;
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const direction = useScrollDirection();
  const reduced = useReducedMotion();
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 48);
    if (reduced || y < 120) {
      setHidden(false);
      return;
    }
    setHidden(direction === "down" && y > 200);
  });

  return (
    <motion.header
      className={scrolled ? "nav nav--scrolled content-wrap" : "nav content-wrap"}
      initial={{ y: -24, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: 1,
      }}
      transition={{ duration: DURATION.card, ease: EASE_PREMIUM }}
      style={{ position: "sticky", top: 0, zIndex: 50 }}
    >
      <motion.a
        href="#"
        className="nav__wordmark"
        whileHover={{ x: 4, color: "var(--accent-yellow)" }}
        transition={{ duration: 0.1, ease: EASE_PREMIUM }}
      >
        {wordmark}
      </motion.a>
      <nav className="nav__links" aria-label="Primary">
        {nav.map((item, i) => (
          <motion.a
            key={item.id}
            href={item.href}
            className={
              item.id === activeNavId ? "nav__link nav__link--active" : "nav__link"
            }
            aria-current={item.id === activeNavId ? "page" : undefined}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.35, ease: EASE_PREMIUM }}
            whileHover={{ y: -2 }}
          >
            {item.label}
            {item.id === activeNavId && (
              <motion.span
                className="nav__dot"
                aria-hidden
                layoutId="nav-dot"
                transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              />
            )}
          </motion.a>
        ))}
      </nav>
      <motion.p
        className="nav__lang"
        aria-label="Language"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.1 }}
      >
        <span className="nav__lang-active">{lang.active}</span>
        <span className="nav__lang-sep">/</span>
        <span className="nav__lang-muted">{lang.other}</span>
      </motion.p>
    </motion.header>
  );
}