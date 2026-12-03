"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { motion, useInView } from "motion/react";
import { EASE_EXPO_OUT } from "@/lib/motion";

interface ImagePlaceholderProps {
  label: string;
  dimensions: string;
  hint?: string;
  aspectClass?: string;
  src?: string;
  alt?: string;
  priority?: boolean;
  framed?: boolean;
  className?: string;
}

/**
 * Aspect-locked lazy-load media slot with curved curtain + micro-zoom reveal
 * and diagonal light shimmer while loading. Guarantees 0.000 CLS.
 */
export function ImagePlaceholder({
  label,
  dimensions,
  hint,
  aspectClass = "aspect-[16/9]",
  src,
  alt,
  priority = false,
  framed = true,
  className = "",
}: ImagePlaceholderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const nearView = useInView(containerRef, { once: true, margin: "300px 0px" });
  const inView = useInView(containerRef, { once: true, amount: 0.12 });
  const [imgLoaded, setImgLoaded] = useState(false);

  const shouldLoadImage = priority || nearView;

  // Ensure already-cached images reveal immediately after hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const id = window.requestAnimationFrame(() => setImgLoaded(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, [src, shouldLoadImage]);

  const isRevealed = src
    ? (priority || inView) && imgLoaded
    : priority || inView;

  const frameClasses = framed
    ? "rounded-xl border border-[var(--border-subtle)]"
    : "";

  return (
    <div
      ref={containerRef}
      className={`group relative w-full overflow-hidden bg-[#f8fafc] bg-placeholder-grid ${aspectClass} ${frameClasses} ${className}`.trim()}
    >
      {/* Subtle diagonal shimmer active before the reveal completes */}
      {!isRevealed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="animate-lazy-shimmer absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
        </div>
      )}

      {/* Curved clip-path curtain + micro-zoom GPU reveal */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        initial={{
          clipPath: "inset(0% 0% 100% 0%)",
          scale: 1.035,
          opacity: 0.25,
        }}
        animate={
          isRevealed
            ? {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                opacity: 1,
              }
            : {
                clipPath: "inset(0% 0% 100% 0%)",
                scale: 1.035,
                opacity: 0.25,
              }
        }
        transition={{
          duration: 0.85,
          ease: EASE_EXPO_OUT,
        }}
      >
        {src ? (
          shouldLoadImage ? (
            <Image
              ref={imgRef}
              src={src}
              alt={alt ?? label}
              fill
              priority={priority}
              loading={priority ? undefined : "eager"}
              onLoad={() => setImgLoaded(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1040px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
          ) : null
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 left-3.5 size-3.5 border-t border-l border-[var(--border-strong)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 right-3.5 size-3.5 border-t border-r border-[var(--border-strong)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 left-3.5 size-3.5 border-b border-l border-[var(--border-strong)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 right-3.5 size-3.5 border-b border-r border-[var(--border-strong)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />

            <div className="size-10 rounded-lg bg-white border border-[var(--border-subtle)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-center text-[#008744] mb-3 transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:-translate-y-0.5 group-hover:scale-105">
              <ImageIcon className="size-4" aria-hidden="true" />
            </div>

            <p className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] max-w-[300px]">
              {label}
            </p>

            {hint && (
              <p className="font-sans text-[12px] leading-4 text-[#64748b] max-w-[340px] mt-1">
                {hint}
              </p>
            )}

            <span className="mt-2.5 font-mono text-[11px] leading-4 text-[#94a3b8] tabular-nums">
              {dimensions}
            </span>
          </div>
        )}
      </motion.div>

      {/* Single curved specular gloss sweep once revealed */}
      {isRevealed && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          initial={{ x: "-140%", opacity: 0.7 }}
          animate={{ x: "380%", opacity: 0 }}
          transition={{ duration: 1.05, ease: EASE_EXPO_OUT }}
          style={{ skewX: "-18deg" }}
        />
      )}
    </div>
  );
}
