import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PressableButton } from "./PressableButton";
import { DURATION, EASE_ENTER, EASE_EXIT, EASE_PREMIUM } from "../motion/presets";
import "./ContactSection.css";

export function ContactSection() {
  const { contact } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.12);
  const reduced = useReducedMotion();
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const enterY = direction === "down" ? 40 : -28;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!email.includes("@") || message.length < 8) {
      setError("Add a valid email and at least eight characters in the message.");
      setSent(false);
      return;
    }

    setError(null);
    setSent(true);
    window.location.href = `mailto:${contact.email}?subject=Portfolio%20inquiry&body=${encodeURIComponent(message)}`;
  }

  return (
    <section
      id="contact"
      className="contact section-block content-wrap"
      ref={ref}
      aria-labelledby="contact-heading"
    >
      <motion.h2
        id="contact-heading"
        className="section-title"
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.3 }
            : { opacity: visible ? 1 : 0, y: visible ? 0 : enterY }
        }
        transition={{
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
        whileHover={{ x: 6 }}
      >
        {contact.heading}
      </motion.h2>
      <motion.p
        className="contact__lede body-long"
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.3 }
            : { opacity: visible ? 1 : 0, y: visible ? 0 : enterY * 0.8 }
        }
        transition={{
          delay: visible ? 0.1 : 0,
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
      >
        {contact.body}
      </motion.p>

      <motion.form
        className="contact__form"
        onSubmit={onSubmit}
        noValidate
        initial="hidden"
        animate={visible ? "show" : "hidden"}
        variants={{
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
        }}
      >
        {[
          { name: "email", label: "Email", type: "email" as const },
          { name: "message", label: "Message", type: "textarea" as const },
        ].map((field) => (
          <motion.label
            key={field.name}
            className="contact__field"
            variants={{
              hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 24, x: -16 },
              show: {
                opacity: 1,
                y: 0,
                x: 0,
                transition: { duration: DURATION.card, ease: EASE_ENTER },
              },
            }}
          >
            <span className="body-micro">{field.label}</span>
            {field.type === "email" ? (
              <input
                name={field.name}
                type="email"
                autoComplete="email"
                className={
                  error ? "contact__input contact__input--error" : "contact__input"
                }
              />
            ) : (
              <textarea
                name={field.name}
                rows={4}
                className={
                  error ? "contact__input contact__input--error" : "contact__input"
                }
              />
            )}
          </motion.label>
        ))}
        <AnimatePresence mode="wait">
          {error && (
            <motion.p
              key="err"
              className="contact__error body-micro"
              role="alert"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            >
              {error}
            </motion.p>
          )}
          {sent && (
            <motion.p
              key="ok"
              className="contact__ok body-micro"
              role="status"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_ENTER }}
            >
              Handoff ready — your mail client opens with the draft.
            </motion.p>
          )}
        </AnimatePresence>
        <motion.div
          variants={{
            hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: DURATION.card, ease: EASE_ENTER },
            },
          }}
        >
          <PressableButton type="submit">{contact.cta}</PressableButton>
        </motion.div>
      </motion.form>
    </section>
  );
}