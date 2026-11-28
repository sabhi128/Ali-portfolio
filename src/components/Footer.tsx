import { motion } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT, EASE_PREMIUM } from "../motion/presets";
import "./Footer.css";

export function Footer() {
  const { footer, wordmark, links, education } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.08);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 32 : -24;

  return (
    <motion.footer
      className="footer section-block content-wrap"
      ref={ref}
      animate={
        reduced
          ? { opacity: visible ? 1 : 0.4 }
          : { opacity: visible ? 1 : 0, y: visible ? 0 : enterY }
      }
      transition={{
        duration: visible ? DURATION.section : DURATION.exit,
        ease: visible ? EASE_ENTER : EASE_EXIT,
      }}
    >
      <motion.p
        className="footer__mark"
        whileHover={{ x: 8, color: "var(--accent-yellow)" }}
        transition={{ duration: 0.15, ease: EASE_PREMIUM }}
      >
        {wordmark}
      </motion.p>
      <p className="footer__edu body-micro">{education}</p>
      <ul className="footer__links">
        {links.map((link, i) => (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, x: -12 }}
            animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ delay: 0.08 * i, duration: DURATION.card, ease: EASE_ENTER }}
            whileHover={{ y: -3 }}
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link body-micro"
            >
              {link.label}
            </a>
          </motion.li>
        ))}
      </ul>
      <p className="footer__note body-micro">
        © {footer.year} — {footer.note}
      </p>
    </motion.footer>
  );
}