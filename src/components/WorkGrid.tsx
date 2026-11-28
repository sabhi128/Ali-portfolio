import { motion } from "framer-motion";
import { portfolioContent } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT, EASE_PREMIUM } from "../motion/presets";
import "./WorkGrid.css";

export function WorkGrid() {
  const { work } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.08);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 44 : -32;
  const headY = direction === "down" ? 32 : -24;

  return (
    <section
      id="work"
      className="work section-block content-wrap"
      ref={ref}
      aria-labelledby="work-heading"
    >
      <motion.div
        className="work__head"
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.3 }
            : {
                opacity: visible ? 1 : 0,
                y: visible ? 0 : headY,
              }
        }
        transition={{
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
      >
        <motion.p
          id="work-heading"
          className="work__eyebrow body-micro"
          whileHover={{ x: 6, color: "var(--text-primary)" }}
        >
          {work.eyebrow}
        </motion.p>
        <h2 className="section-title">{work.sectionTitle}</h2>
      </motion.div>
      <motion.div
        className="work__bento"
        initial="hidden"
        animate={visible ? "show" : "hidden"}
        variants={{
          show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
        }}
      >
        {work.items.map((item) => (
          <motion.article
            key={item.id}
            className={`work__tile work__tile--${item.span ?? "default"}`}
            variants={{
              hidden: reduced
                ? { opacity: 0 }
                : { opacity: 0, y: enterY, scale: 0.98 },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: DURATION.card, ease: EASE_ENTER },
              },
            }}
            whileHover={
              reduced
                ? { opacity: 0.95 }
                : {
                    y: -8,
                    transition: { duration: 0.15, ease: EASE_PREMIUM },
                  }
            }
            animate={visible ? "show" : "hidden"}
            transition={{ duration: DURATION.exit, ease: EASE_EXIT }}
          >
            <div className="work__frame">
              <motion.img
                src={item.image}
                alt=""
                className="work__preview"
                loading="lazy"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              />
            </div>
            <div className="work__meta">
              <h3 className="work__title">{item.title}</h3>
              <div className="work__tags">
                {item.tags.map((t) => (
                  <motion.span
                    key={t}
                    className="tag"
                    whileHover={{
                      borderColor: "var(--accent-yellow)",
                      color: "var(--accent-yellow)",
                    }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              <p className="work__desc body-long">{item.description}</p>
              <motion.a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="work__live body-micro"
                whileHover={{ x: 6, color: "var(--accent-red)" }}
                transition={{ duration: 0.12 }}
              >
                Live site — {new URL(item.href).hostname.replace(/^www\./, "")}
              </motion.a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}