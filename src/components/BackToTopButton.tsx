"use client";

import { useEffect, useState } from "react";
import { AnimatedArrowUp } from "./AnimatedIcons";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    scrollTo(0, { duration: 1.15 });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-40 size-11 rounded-lg bg-[#0f172a] hover:bg-[#008744] active:scale-[0.97] text-[#00FF6E] hover:text-white border border-[var(--border-dark-subtle)] hover:border-[var(--border-accent)] shadow-[0_8px_24px_rgba(15,23,42,0.22)] flex items-center justify-center cursor-pointer transition-[opacity,transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744] ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <AnimatedArrowUp className="size-[18px]" />
    </button>
  );
}
