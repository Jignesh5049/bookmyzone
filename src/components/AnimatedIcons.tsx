"use client";

import { motion } from "motion/react";
import { EASE_EXPO_OUT, EASE_QUINT_OUT } from "@/lib/motion";

interface IconProps {
  className?: string;
  active?: boolean;
}

/**
 * Dual-track arrow that glides right and re-enters on parent `.group` hover.
 */
export function AnimatedArrowRight({ className = "size-4" }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4"
      >
        <path d="M3.5 8h9" />
        <path d="M9 4.5L12.5 8 9 11.5" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full absolute inset-0 -translate-x-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0"
      >
        <path d="M3.5 8h9" />
        <path d="M9 4.5L12.5 8 9 11.5" />
      </svg>
    </span>
  );
}

/**
 * Mirrored dual-track left arrow for navigation and back links.
 */
export function AnimatedArrowLeft({ className = "size-4" }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-4"
      >
        <path d="M12.5 8h-9" />
        <path d="M7 4.5L3.5 8 7 11.5" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full absolute inset-0 translate-x-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0"
      >
        <path d="M12.5 8h-9" />
        <path d="M7 4.5L3.5 8 7 11.5" />
      </svg>
    </span>
  );
}

export function AnimatedArrowDown({ className = "size-4" }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-4"
      >
        <path d="M8 3.5v9" />
        <path d="M4.5 9L8 12.5 11.5 9" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full absolute inset-0 -translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        <path d="M8 3.5v9" />
        <path d="M4.5 9L8 12.5 11.5 9" />
      </svg>
    </span>
  );
}

export function AnimatedArrowUp({ className = "size-[18px]" }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4"
      >
        <path d="M8 12.5v-9" />
        <path d="M4.5 7L8 3.5 11.5 7" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full absolute inset-0 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        <path d="M8 12.5v-9" />
        <path d="M4.5 7L8 3.5 11.5 7" />
      </svg>
    </span>
  );
}

export function AnimatedCalendarIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`.trim()}
    >
      <rect x="2.5" y="3.5" width="13" height="12" rx="2" />
      <path d="M2.5 7.5h13" />
      <path
        d="M6 2v3M12 2v3"
        className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] origin-center group-hover:-translate-y-[0.8px]"
      />
      <path
        d="M6.5 11.5l1.6 1.5 3.4-3.2"
        className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center group-hover:scale-110"
      />
    </svg>
  );
}

export function AnimatedMenuIcon({
  open,
  className = "size-[18px]",
}: {
  open: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={`shrink-0 ${className}`.trim()}
    >
      <motion.path
        d="M3.5 5.5h13"
        animate={open ? { y: 4.5, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.28, ease: EASE_EXPO_OUT }}
        style={{ originX: "10px", originY: "5.5px" }}
      />
      <motion.path
        d="M3.5 10h13"
        animate={open ? { opacity: 0, scaleX: 0.3 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2, ease: EASE_QUINT_OUT }}
        style={{ originX: "10px", originY: "10px" }}
      />
      <motion.path
        d="M3.5 14.5h13"
        animate={open ? { y: -4.5, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.28, ease: EASE_EXPO_OUT }}
        style={{ originX: "10px", originY: "14.5px" }}
      />
    </svg>
  );
}

export function AnimatedCheckIcon({
  active = true,
  className = "size-4",
}: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`.trim()}
    >
      <circle cx="9" cy="9" r="6.75" className="opacity-30" />
      <motion.path
        d="M6.2 9.2l2 2 3.8-4"
        initial={false}
        animate={{ pathLength: active ? 1 : 0.4, opacity: active ? 1 : 0.5 }}
        transition={{ duration: 0.38, ease: EASE_EXPO_OUT }}
      />
    </svg>
  );
}

export function AnimatedWrenchIcon({
  active = false,
  className = "size-3.5",
}: IconProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`.trim()}
      animate={{ rotate: active ? -18 : 0 }}
      transition={{ duration: 0.35, ease: EASE_EXPO_OUT }}
    >
      <path d="M11.5 3.5a3.5 3.5 0 0 0-4.4 4.4L3.2 11.8a1.4 1.4 0 0 0 2 2l3.9-3.9a3.5 3.5 0 0 0 4.4-4.4l-2 2-1.8-.4-.4-1.8 2.2-1.8z" />
    </motion.svg>
  );
}

export function AnimatedClockIcon({
  active = false,
  className = "size-4",
}: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`.trim()}
    >
      <circle cx="9" cy="9" r="6.75" />
      <motion.path
        d="M9 5.5V9l2.5 1.5"
        animate={{ rotate: active ? 30 : 0 }}
        transition={{ duration: 0.45, ease: EASE_QUINT_OUT }}
        style={{ originX: "9px", originY: "9px" }}
      />
    </svg>
  );
}

export function AnimatedTrendingIcon({
  active = true,
  className = "size-4",
}: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`.trim()}
    >
      <motion.path
        d="M2.5 12.5l4-4 3 2.5 5.5-5.5"
        initial={false}
        animate={{ pathLength: active ? 1 : 0.7 }}
        transition={{ duration: 0.55, ease: EASE_EXPO_OUT }}
      />
      <path d="M11.5 5.5H15v3.5" />
    </svg>
  );
}

export function AnimatedGamepadIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 ${className}`.trim()}
    >
      <rect x="2" y="5" width="14" height="8" rx="3" />
      <path d="M5.5 7.5v3M4 9h3" />
      <circle cx="11.5" cy="8.2" r="0.6" fill="currentColor" />
      <circle cx="13.5" cy="9.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function AnimatedHeadsetIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-110 ${className}`.trim()}
    >
      <rect x="2.5" y="6" width="13" height="6.5" rx="2.2" />
      <path d="M5.5 6V4.5a3.5 3.5 0 0 1 7 0V6" />
      <path d="M7.5 12.5l1.5-1.5 1.5 1.5" />
    </svg>
  );
}

export function AnimatedTrophyIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:-translate-y-0.5 group-hover:scale-110 ${className}`.trim()}
    >
      <path d="M5.5 3.5h7v4a3.5 3.5 0 0 1-7 0v-4z" />
      <path d="M5.5 5H3.5a1.5 1.5 0 0 0 0 3h2M12.5 5h2a1.5 1.5 0 0 1 0 3h-2" />
      <path d="M9 11v3M6.5 14.5h5" />
    </svg>
  );
}

export function AnimatedAwardIcon({ className = "size-4" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:rotate-6 group-hover:scale-110 ${className}`.trim()}
    >
      <circle cx="9" cy="7" r="4" />
      <path d="M6.8 10.4L6 15.5l3-1.6 3 1.6-.8-5.1" />
    </svg>
  );
}
