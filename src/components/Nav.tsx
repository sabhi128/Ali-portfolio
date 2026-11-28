import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollDirection } from "../hooks/useScrollDirection";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_PREMIUM } from "../motion/presets";
import "./Nav.css";

const MOBILE_NAV_MQ = "(max-width: 899px)";

export function Nav() {
  const { nav, activeNavId, wordmark, lang } = portfolioContent;
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const direction = useScrollDirection();
  const reduced = useReducedMotion();
  const isMobileNav = useMediaQuery(MOBILE_NAV_MQ);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 48);
    if (reduced || y < 120) {
      setHidden(false);
      return;
    }
    setHidden(direction === "down" && y > 200);
  });

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!isMobileNav) setMenuOpen(false);
  }, [isMobileNav]);

  useEffect(() => {
    if (!menuOpen || !isMobileNav) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, isMobileNav, closeMenu]);

  useEffect(() => {
    if (menuOpen && isMobileNav) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, isMobileNav]);

  const panelId = "nav-panel";

  return (
    <motion.header
      className={scrolled ? "nav nav--scrolled content-wrap" : "nav content-wrap"}
      initial={{ y: -24, opacity: 0 }}
      animate={{
        y: hidden && !menuOpen ? -100 : 0,
        opacity: 1,
      }}
      transition={{ duration: DURATION.card, ease: EASE_PREMIUM }}
      style={{ position: "sticky", top: 0, zIndex: menuOpen ? 80 : 50 }}
    >
      <motion.a
        href="#"
        className="nav__wordmark"
        whileHover={{ x: 4, color: "var(--accent-yellow)" }}
        transition={{ duration: 0.1, ease: EASE_PREMIUM }}
        onClick={() => menuOpen && closeMenu()}
      >
        {wordmark}
      </motion.a>

      <button
        type="button"
        className={`nav__menu${menuOpen ? " nav__menu--open" : ""}`}
        aria-expanded={menuOpen}
        aria-controls={panelId}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav__menu-bars" aria-hidden>
          <span />
          <span />
          <span />
        </span>
        <span className="nav__menu-label">{menuOpen ? "Close" : "Menu"}</span>
      </button>

      <AnimatePresence>
        {isMobileNav && menuOpen && (
          <motion.button
            type="button"
            className="nav__backdrop"
            aria-label="Close menu"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenu}
          />
        )}
      </AnimatePresence>

      <div
        id={panelId}
        className={menuOpen ? "nav__panel nav__panel--open" : "nav__panel"}
        aria-hidden={isMobileNav && !menuOpen ? true : undefined}
      >
        <nav className="nav__links" aria-label="Primary">
          {nav.map((item, i) => (
            <motion.a
              key={item.id}
              href={item.href}
              className={
                item.id === activeNavId ? "nav__link nav__link--active" : "nav__link"
              }
              aria-current={item.id === activeNavId ? "page" : undefined}
              initial={isMobileNav ? undefined : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isMobileNav ? 0 : 0.05 * i, duration: 0.35, ease: EASE_PREMIUM }}
              whileHover={{ y: -2 }}
              onClick={closeMenu}
              tabIndex={isMobileNav && !menuOpen ? -1 : undefined}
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
      </div>
    </motion.header>
  );
}