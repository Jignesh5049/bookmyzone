/**
 * Centralized non-linear curved easing tokens and spring physics for BookMyZone.
 * Never use linear easing on UI, scroll, or text animations.
 */

/** Primary curved ease-out expo for text reveals, curtains, and entrances */
export const EASE_EXPO_OUT = [0.16, 1, 0.3, 1] as const;

/** Smooth quintic ease-out for scene transitions, charts, and panels */
export const EASE_QUINT_OUT = [0.22, 1, 0.36, 1] as const;

/** Tactile micro-overshoot curve for interactive icon and button feedback */
export const EASE_TACTILE = [0.34, 1.4, 0.64, 1] as const;

/** Spring configuration for shared layoutId gliding pills */
export const SPRING_PILL = {
  type: "spring",
  stiffness: 420,
  damping: 34,
  mass: 0.75,
} as const;

/** Exponential ease-out curve for Lenis inertial scrolling */
export const LENIS_EASING = (t: number): number =>
  Math.min(1, 1.001 - Math.pow(2, -10 * t));
