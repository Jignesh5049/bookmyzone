"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_EXPO_OUT, SPRING_PILL } from "@/lib/motion";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { TextReveal } from "./MotionPrimitives";

interface Testimonial {
  id: string;
  tabLabel: string;
  quote: string;
  initials: string;
  name: string;
  role: string;
  imageLabel: string;
  imageSrc: string;
  imageAlt: string;
}

const TESTIMONIALS: ReadonlyArray<Testimonial> = [
  {
    id: "cybervault",
    tabLabel: "CyberVault",
    quote:
      "Friday walk-ins and online reservations finally run on one shared calendar. Automatic loyalty points turned casual weekend visitors into regular weekly squads.",
    initials: "MR",
    name: "Marcus Ray",
    role: "General Manager, CyberVault Game Zone",
    imageLabel: "CyberVault Venue Photo",
    imageSrc: "/images/story-cybervault.jpg",
    imageAlt: "CyberVault modern esports lounge with matte-black gaming stations and warm architectural cove lighting",
  },
  {
    id: "apex",
    tabLabel: "Apex Arena",
    quote:
      "We run gaming PCs alongside pool tables and two box cricket turfs. Having maintenance holds and shift revenue in one place saved hours every night.",
    initials: "KL",
    name: "Karin Lindqvist",
    role: "Co-Founder, Apex Arena & Sports Club",
    imageLabel: "Apex Arena Venue Photo",
    imageSrc: "/images/story-apex-arena.jpg",
    imageAlt: "Apex Arena indoor box cricket turf pitch with black steel framing and spectator lounge",
  },
  {
    id: "metro",
    tabLabel: "Metro Play",
    quote:
      "Front-desk check-in takes seconds even during peak evening rush. We see exact zone revenue and repeat guest visits without touching a spreadsheet.",
    initials: "DT",
    name: "David Tremblay",
    role: "Operations Director, Metro Play & Sports",
    imageLabel: "Metro Play Venue Photo",
    imageSrc: "/images/story-metro-play.jpg",
    imageAlt: "Metro Play urban multi-format game lounge with timber slats, console booths, and billiards area",
  },
];

interface TestimonialsSectionProps {
  showAllLink?: boolean;
}

export function TestimonialsSection({
  showAllLink = true,
}: TestimonialsSectionProps) {
  const [activeId, setActiveId] = useState<string>(TESTIMONIALS[0].id);
  const activeIdx = Math.max(
    0,
    TESTIMONIALS.findIndex((item) => item.id === activeId)
  );
  const active = TESTIMONIALS[activeIdx];

  const stepStory = (delta: number) => {
    const nextIdx =
      (activeIdx + delta + TESTIMONIALS.length) % TESTIMONIALS.length;
    setActiveId(TESTIMONIALS[nextIdx].id);
  };

  return (
    <section
      id="stories"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <TextReveal
              as="h2"
              text="Trusted by operators"
              className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a] mb-2"
            />
            <p className="font-sans text-[15px] leading-6 text-[#475569]">
              One story at a time—select a venue to read how they run daily
              operations.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Customer stories"
            >
              {TESTIMONIALS.map((item) => {
                const selected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`relative h-9 px-3.5 rounded-lg border text-[13px] leading-4 font-medium whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                      selected
                        ? "border-transparent text-[#008744]"
                        : "bg-white border-[var(--border-subtle)] text-[#475569] hover:text-[#0f172a] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="testimonial-tab-pill"
                        transition={SPRING_PILL}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent)]"
                      />
                    )}
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 pl-1">
              <button
                type="button"
                onClick={() => stepStory(-1)}
                aria-label="Previous customer story"
                className="group size-9 rounded-lg border border-[var(--border-subtle)] bg-white hover:bg-[#f8fafc] hover:border-[var(--border-strong)] flex items-center justify-center text-[#334155] cursor-pointer active:scale-[0.96] transition-colors duration-150"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepStory(1)}
                aria-label="Next customer story"
                className="group size-9 rounded-lg border border-[var(--border-subtle)] bg-white hover:bg-[#f8fafc] hover:border-[var(--border-strong)] flex items-center justify-center text-[#334155] cursor-pointer active:scale-[0.96] transition-colors duration-150"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Fixed-height spotlight card prevents any layout shift when switching tabs */}
        <article className="rounded-xl border border-[var(--border-subtle)] bg-[#f8fafc] overflow-hidden grid grid-cols-1 lg:grid-cols-[400px_1fr] [contain:layout_style]">
          <div className="border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
            <ImagePlaceholder
              key={active.id}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-[320px]"
              framed={false}
              src={active.imageSrc}
              alt={active.imageAlt}
              label={active.imageLabel}
              dimensions="800 × 600 px"
            />
          </div>

          <div className="p-6 sm:p-8 lg:p-10 h-[280px] sm:h-[260px] lg:h-[320px] overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: EASE_EXPO_OUT }}
                className="h-full flex flex-col justify-between"
              >
                <div>
                  <Quote
                    className="size-6 text-[#008744] mb-4 shrink-0"
                    aria-hidden="true"
                  />
                  <blockquote className="font-sans font-normal text-[16px] sm:text-[18px] leading-7 text-[#0f172a]">
                    “{active.quote}”
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-[var(--border-subtle)] flex items-center gap-3.5 shrink-0">
                  <div className="size-10 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center shrink-0 font-display font-semibold text-[14px] leading-5 text-[#008744]">
                    {active.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] truncate">
                      {active.name}
                    </div>
                    <div className="font-sans font-normal text-[12px] leading-4 text-[#64748b] truncate">
                      {active.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </article>

        {showAllLink && (
          <div className="mt-6 flex justify-end">
            <Link
              href="/stories"
              className="group inline-flex items-center gap-2 font-sans font-semibold text-[14px] leading-5 text-[#008744] hover:text-[#007339] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
            >
              <span>Read full case studies</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
