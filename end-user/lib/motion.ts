import type { Transition, Variants } from "framer-motion";

// ─── Easing curves ────────────────────────────────────────────────────────────
export const ease = {
  smooth:  [0.16, 1, 0.3, 1]  as [number,number,number,number],
  snappy:  [0.2,  0, 0,   1]  as [number,number,number,number],
  bounce:  [0.34, 1.56, 0.64, 1] as [number,number,number,number],
  in:      [0.4,  0, 1,   1]  as [number,number,number,number],
} as const;

// ─── Transition presets ───────────────────────────────────────────────────────
export const t = {
  slow:         { duration: 0.7,  ease: ease.smooth   } satisfies Transition,
  medium:       { duration: 0.45, ease: ease.smooth   } satisfies Transition,
  fast:         { duration: 0.22, ease: "easeOut"     } satisfies Transition,
  spring:       { type: "spring", stiffness: 220, damping: 30 } satisfies Transition,
  springGentle: { type: "spring", stiffness: 100, damping: 22 } satisfies Transition,
  springSnappy: { type: "spring", stiffness: 350, damping: 35 } satisfies Transition,
} as const;

// ─── Motion variants ──────────────────────────────────────────────────────────
export const v = {
  fadeUp: {
    hidden:  { opacity: 0, y: 28, filter: "blur(6px)"  },
    visible: { opacity: 1, y: 0,  filter: "blur(0px)" },
  } satisfies Variants,

  fadeDown: {
    hidden:  { opacity: 0, y: -20, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0,   filter: "blur(0px)" },
  } satisfies Variants,

  fadeIn: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1 },
  } satisfies Variants,

  scaleIn: {
    hidden:  { opacity: 0, scale: 0.92, filter: "blur(4px)" },
    visible: { opacity: 1, scale: 1,    filter: "blur(0px)" },
  } satisfies Variants,

  slideLeft: {
    hidden:  { opacity: 0, x: -28, filter: "blur(4px)" },
    visible: { opacity: 1, x: 0,   filter: "blur(0px)" },
  } satisfies Variants,

  slideRight: {
    hidden:  { opacity: 0, x: 28, filter: "blur(4px)" },
    visible: { opacity: 1, x: 0,  filter: "blur(0px)" },
  } satisfies Variants,
} as const;

// ─── Stagger helpers ──────────────────────────────────────────────────────────
export const staggerContainer = (
  staggerDelay = 0.09,
  delayChildren = 0,
): Variants => ({
  hidden:  {},
  visible: { transition: { staggerChildren: staggerDelay, delayChildren } },
});

// ─── Page transition ──────────────────────────────────────────────────────────
export const pageVariants: Variants = {
  hidden:  { opacity: 0, y: 10,  filter: "blur(6px)"  },
  visible: {
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.32, ease: ease.smooth },
  },
  exit: {
    opacity: 0, y: -6, filter: "blur(3px)",
    transition: { duration: 0.18, ease: ease.in },
  },
};
