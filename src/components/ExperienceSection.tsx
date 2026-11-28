import { motion } from "framer-motion";
import { portfolioContent, type ExperienceRole } from "../content/portfolioContent";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { DURATION, EASE_ENTER, EASE_EXIT } from "../motion/presets";
import "./ExperienceSection.css";

function ExperienceCard({
  role,
  index,
}: {
  role: ExperienceRole;
  index: number;
}) {
  const { ref, visible, direction } = useScrollReveal<HTMLLIElement>(0.18);
  const reduced = useReducedMotion();
  const enterY = direction === "down" ? 52 : -40;
  const enterX = index % 2 === 0 ? -20 : 20;
  const settled = { opacity: 1, y: 0, x: 0, scale: 1 };
  const hidden = reduced
    ? { opacity: 0 }
    : {
        opacity: 0,
        y: enterY,
        x: enterX,
        scale: 0.98,
      };

  return (
    <motion.li
      ref={ref}
      className="experience__item"
      initial={false}
      animate={visible ? settled : hidden}
      transition={{
        duration: visible ? DURATION.section : DURATION.exit,
        ease: visible ? EASE_ENTER : EASE_EXIT,
      }}
    >
      <motion.article
        className="experience__card"
        whileHover={
          reduced
            ? undefined
            : {
                y: -6,
                transition: { duration: 0.15, ease: EASE_ENTER },
              }
        }
      >
        <motion.span
          className="experience__dot"
          aria-hidden
          animate={
            reduced
              ? { opacity: 1 }
              : { opacity: visible ? 1 : 0, scale: visible ? 1 : 0.5 }
          }
          transition={{ duration: visible ? 0.35 : 0.2, ease: visible ? EASE_ENTER : EASE_EXIT }}
        />
        <header className="experience__card-head">
          <motion.span
            className="experience__index body-micro"
            animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: visible ? DURATION.card : DURATION.exit, delay: visible ? 0.05 : 0 }}
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
          <div className="experience__meta-row">
            <h3 className="experience__title">{role.title}</h3>
            {role.current && (
              <span className="experience__badge body-micro">Present</span>
            )}
          </div>
          <p className="experience__company">
            {role.company}
            <span className="experience__emp"> · {role.employment}</span>
          </p>
          <p className="experience__when body-micro">
            {role.dates} · {role.duration}
          </p>
          <p className="experience__where body-micro">{role.location}</p>
        </header>

        <motion.p
          className="experience__summary body-long"
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            delay: visible ? 0.08 : 0,
            duration: visible ? DURATION.card : DURATION.exit,
            ease: visible ? EASE_ENTER : EASE_EXIT,
          }}
        >
          {role.summary}
        </motion.p>

        {role.projects && role.projects.length > 0 && (
          <ul className="experience__projects">
            {role.projects.map((p, i) => (
              <motion.li
                key={p}
                className="body-micro"
                animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{
                  delay: visible ? 0.12 + i * 0.04 : 0,
                  duration: visible ? DURATION.card : DURATION.exit,
                }}
              >
                {p}
              </motion.li>
            ))}
          </ul>
        )}

        <motion.ul
          className="experience__skills"
          initial={false}
          animate={visible ? "show" : "hidden"}
          variants={{
            show: { transition: { staggerChildren: 0.05, delayChildren: 0.14 } },
          }}
        >
          {role.skills.map((skill) => (
            <motion.li
              key={skill}
              variants={{
                hidden: { opacity: 0, y: 8 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <span className="tag">{skill}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.article>
    </motion.li>
  );
}

export function ExperienceSection() {
  const { experience } = portfolioContent;
  const { ref, visible, direction } = useScrollReveal<HTMLElement>(0.06);
  const reduced = useReducedMotion();
  const headY = direction === "down" ? 36 : -28;

  return (
    <section
      id="experience"
      className="experience section-block content-wrap"
      ref={ref}
      aria-labelledby="experience-heading"
    >
      <motion.div
        className="experience__head"
        initial={false}
        animate={
          reduced
            ? { opacity: visible ? 1 : 0.35 }
            : {
                opacity: visible ? 1 : 0,
                y: visible ? 0 : headY,
                scale: visible ? 1 : 0.97,
              }
        }
        transition={{
          duration: visible ? DURATION.section : DURATION.exit,
          ease: visible ? EASE_ENTER : EASE_EXIT,
        }}
      >
        <p className="experience__eyebrow body-micro">{experience.eyebrow}</p>
        <h2 id="experience-heading" className="section-title">
          {experience.sectionTitle}
        </h2>
      </motion.div>

      <div className="experience__track" aria-hidden="true">
        <motion.span
          className="experience__track-line"
          initial={false}
          animate={{ scaleY: visible ? 1 : 0.2, opacity: visible ? 1 : 0.4 }}
          transition={{
            duration: visible ? DURATION.hero : DURATION.exit,
            ease: visible ? EASE_ENTER : EASE_EXIT,
          }}
        />
      </div>

      <ol className="experience__list">
        {experience.roles.map((role, index) => (
          <ExperienceCard key={role.id} role={role} index={index} />
        ))}
      </ol>
    </section>
  );
}