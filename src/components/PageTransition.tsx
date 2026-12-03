"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_EXPO_OUT } from "@/lib/motion";

let hasMountedInitialPage = false;

export function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [shouldAnimateEntry] = useState(() => {
    if (typeof window === "undefined") return false;
    return hasMountedInitialPage;
  });
  const [shutterDone, setShutterDone] = useState(!shouldAnimateEntry);

  useEffect(() => {
    hasMountedInitialPage = true;
  }, []);

  useEffect(() => {
    if (!shouldAnimateEntry) return;

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    if (shouldReduceMotion) return;

    const fallbackTimer = window.setTimeout(() => {
      setShutterDone(true);
    }, 750);

    return () => window.clearTimeout(fallbackTimer);
  }, [shouldAnimateEntry, shouldReduceMotion]);

  const showShutter = shouldAnimateEntry && !shouldReduceMotion && !shutterDone;

  return (
    <>
      {showShutter && (
        <div
          aria-hidden="true"
          data-page-shutter="active"
          className="fixed inset-0 z-[60] pointer-events-none overflow-hidden"
        >
          {/* Trailing emerald cinema frame */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.56, delay: 0.04, ease: EASE_EXPO_OUT }}
            style={{ transformOrigin: "right center" }}
            onAnimationComplete={() => setShutterDone(true)}
            className="absolute inset-0 bg-[#008744]"
          />

          {/* Leading obsidian cinema wipe */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 0.46, ease: EASE_EXPO_OUT }}
            style={{ transformOrigin: "right center" }}
            className="absolute inset-0 bg-[#0f172a]"
          />
        </div>
      )}

      {/* Opacity-only reveal preserves position:sticky and position:fixed descendants */}
      <motion.div
        initial={shouldAnimateEntry && !shouldReduceMotion ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.42,
          delay: shouldAnimateEntry && !shouldReduceMotion ? 0.14 : 0,
          ease: EASE_EXPO_OUT,
        }}
        className="w-full min-h-screen"
      >
        {children}
      </motion.div>
    </>
  );
}
