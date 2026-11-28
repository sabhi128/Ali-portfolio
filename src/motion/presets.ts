/** Premium motion personality — zero overshoot */
export const EASE_PREMIUM = [0.4, 0, 0.2, 1] as const;
export const EASE_ENTER = [0.16, 1, 0.3, 1] as const;
export const EASE_EXIT = [0.4, 0, 0.6, 1] as const;

export const DURATION = {
  micro: 0.1,
  hover: 0.09,
  press: 0.15,
  card: 0.4,
  section: 0.65,
  hero: 0.9,
  exit: 0.42,
} as const;

export const stagger = {
  tight: 0.05,
  grid: 0.08,
  section: 0.14,
} as const;

export const hoverLift = {
  y: -6,
  transition: { duration: DURATION.hover, ease: EASE_PREMIUM },
};

export const hoverPress = {
  scale: 0.97,
  transition: { duration: DURATION.press, ease: EASE_PREMIUM },
};