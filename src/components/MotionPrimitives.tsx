"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { EASE_EXPO_OUT } from "@/lib/motion";

export interface TextSegment {
  text?: string;
  node?: ReactNode;
  className?: string;
}

interface TextRevealProps {
  text?: string;
  segments?: ReadonlyArray<TextSegment>;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Word-masked editorial reveal using curved expo-out easing.
 * Observes the un-clipped outer heading element so overflow-hidden word masks
 * never block IntersectionObserver triggers, while keeping 0.000 CLS.
 */
export function TextReveal({
  text,
  segments,
  as = "h2",
  className = "",
  immediate = false,
  delay = 0,
  stagger = 0.038,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: "some" });
  const revealed = immediate || inView;

  const resolvedSegments: ReadonlyArray<TextSegment> =
    segments ?? (text ? [{ text }] : []);

  const tokens: Array<{
    content: ReactNode;
    className?: string;
    isLast: boolean;
  }> = [];

  resolvedSegments.forEach((seg) => {
    if (seg.node !== undefined) {
      tokens.push({ content: seg.node, className: seg.className, isLast: false });
      return;
    }
    const words = (seg.text ?? "").trim().split(/\s+/).filter(Boolean);
    words.forEach((word) => {
      tokens.push({ content: word, className: seg.className, isLast: false });
    });
  });

  if (tokens.length > 0) {
    tokens[tokens.length - 1].isLast = true;
  }

  const Tag = as;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        containerRef.current = node;
      }}
      className={className}
    >
      {tokens.map((token, idx) => (
        <span key={idx} className="inline">
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={`inline-block will-change-transform ${token.className ?? ""}`.trim()}
              initial={{ y: "108%", opacity: 0.001 }}
              animate={
                revealed
                  ? { y: "0%", opacity: 1 }
                  : { y: "108%", opacity: 0.001 }
              }
              transition={{
                duration: 0.62,
                delay: delay + idx * stagger,
                ease: EASE_EXPO_OUT,
              }}
            >
              {token.content}
            </motion.span>
          </span>
          {!token.isLast ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

interface FadeRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
  yOffset?: number;
}

/**
 * Curved GPU-composited container reveal (opacity + translateY only, 0 CLS).
 * Observes a static outer wrapper so translateY never shifts intersection bounds.
 */
export function FadeReveal({
  children,
  className = "",
  immediate = false,
  delay = 0,
  yOffset = 18,
}: FadeRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: "some" });
  const revealed = immediate || inView;

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        className="h-full"
        initial={{ opacity: 0, y: yOffset }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
        transition={{
          duration: 0.65,
          delay,
          ease: EASE_EXPO_OUT,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}

/**
 * Ease-out-quart rAF numeric counter with fixed tabular numerals (0 CLS).
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 520,
  className = "",
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const currentRef = useRef<number>(value);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === value) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      currentRef.current = value;
      const id = window.requestAnimationFrame(() => setDisplayValue(value));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Curved ease-out quartic (never linear)
      const eased = 1 - Math.pow(1 - t, 4);
      const next = startVal + (value - startVal) * eased;
      currentRef.current = next;
      setDisplayValue(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentRef.current = value;
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, duration]);

  const locale = prefix === "₹" ? "en-IN" : "en-US";
  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString(locale);

  return (
    <span className={`tabular-nums ${className}`.trim()}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
