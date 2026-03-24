/**
 * Shared Framer Motion presets for consistent, high-end motion across the landing page.
 */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const transition = {
  /** Editorial, smooth deceleration — headings and large blocks */
  smooth: { duration: 0.85, ease: easeOutExpo },
  /** Slightly faster for secondary copy */
  smoothFast: { duration: 0.65, ease: easeOutExpo },
  /** Cards and interactive surfaces */
  spring: { type: "spring" as const, stiffness: 380, damping: 32, mass: 0.8 },
  springSoft: { type: "spring" as const, stiffness: 140, damping: 26 },
  /** Micro-interactions */
  micro: { type: "spring" as const, stiffness: 500, damping: 35 },
};

/** Re-runs enter/exit animation whenever the element crosses the viewport */
export const viewportScroll = {
  once: false,
  amount: 0.25,
  margin: "0px",
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.smooth,
  },
};

export const fadeUpFast = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.smoothFast,
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transition.springSoft,
  },
};

export const staggerContainer = (stagger = 0.09, delayChildren = 0.06) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.smoothFast,
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transition.smooth,
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transition.smooth,
  },
};
