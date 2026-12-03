import type { Metadata } from "next";
import Link from "next/link";
import {
  AnimatedCalendarIcon,
  AnimatedCheckIcon,
} from "@/components/AnimatedIcons";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import {
  HERO_SECTION_BG_STYLE,
  HeroPixelBackground,
} from "@/components/HeroPixelBackground";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { FadeReveal, TextReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { SectionDivider } from "@/components/SectionDivider";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export const metadata: Metadata = {
  title: "Operator Stories — BookMyZone by The Velnix",
  description:
    "Read how gaming cafes, multi-zone arenas, and sports venues run daily walk-ins, bookings, maintenance holds, and loyalty on BookMyZone.",
};

interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

const IMPACT_METRICS: ReadonlyArray<ImpactMetric> = [
  {
    value: "0",
    label: "Double-bookings",
    detail: "Walk-ins and online reservations share one real-time clock",
  },
  {
    value: "< 15s",
    label: "Counter check-in",
    detail: "QR scan or walk-in bay assignment in two clicks",
  },
  {
    value: "1",
    label: "Unified workspace",
    detail: "PC rows, pool tables, and box cricket turfs managed together",
  },
];

interface CaseStudy {
  venue: string;
  location: string;
  format: string;
  imageSrc: string;
  imageAlt: string;
  challenge: string;
  setup: string;
  outcomes: ReadonlyArray<string>;
}

const CASE_STUDIES: ReadonlyArray<CaseStudy> = [
  {
    venue: "CyberVault Game Zone",
    location: "44 PC Rigs · 6 Console Pods",
    format: "ESPORTS LOUNGE",
    imageSrc: "/images/story-cybervault.jpg",
    imageAlt:
      "CyberVault modern esports lounge with matte-black gaming stations and warm architectural cove lighting",
    challenge:
      "Friday evening walk-ins collided with DM-booked reservations while staff tracked overtime manually in spreadsheets.",
    setup:
      "Replaced chat bookings with prepaid QR slots and unified counter timers across every PC row and console booth.",
    outcomes: [
      "Eliminated Friday night seat conflicts completely",
      "Automatic loyalty points lifted repeat weekday visits",
      "Shift close reconciliation dropped from 40 minutes to 3 minutes",
    ],
  },
  {
    venue: "Apex Arena & Sports Club",
    location: "20 PCs · 6 Pool Tables · 2 Cricket Turfs",
    format: "HYBRID VENUE",
    imageSrc: "/images/story-apex-arena.jpg",
    imageAlt:
      "Apex Arena indoor box cricket turf pitch with black steel framing and spectator lounge",
    challenge:
      "Running gaming PCs alongside pool tables and turf courts meant juggling three disconnected booking sheets.",
    setup:
      "Mapped every zone inside one live floor cockpit with independent peak rates and instant maintenance holds.",
    outcomes: [
      "Under-repair units pause online slots automatically",
      "Clear per-zone revenue breakdown after every shift",
      "Single guest wallet works across gaming and turf bookings",
    ],
  },
  {
    venue: "Metro Play & Sports",
    location: "Multi-Branch · Console & Billiards",
    format: "MULTI-FORMAT HUB",
    imageSrc: "/images/story-metro-play.jpg",
    imageAlt:
      "Metro Play urban multi-format game lounge with timber slats, console booths, and billiards area",
    challenge:
      "Front-desk queues slowed down during peak hours whenever groups asked to extend timers or switch pods.",
    setup:
      "Standardized counter check-ins with +30m one-tap extensions, add-on snack tabs, and mobile QR entry passes.",
    outcomes: [
      "Faster peak-hour counter throughput without extra staff",
      "Repeat squad retention tracked cleanly in one CRM",
      "Owners monitor live floor occupancy remotely",
    ],
  },
];

export default function StoriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar />

      <main className="flex-1 bg-white w-full">
        {/* Stories Header Band */}
        <section className="relative overflow-hidden" style={HERO_SECTION_BG_STYLE}>
          <HeroPixelBackground />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-20">
            <div className="max-w-[740px] mb-12">
              <TextReveal
                immediate
                as="h1"
                text="How disciplined venue teams run fuller, calmer shifts."
                className="font-display font-semibold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] mb-5"
              />

              <FadeReveal immediate delay={0.2}>
                <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-relaxed text-[#475569] max-w-[620px]">
                  See how gaming cafes, hybrid arenas, and sports clubs moved
                  off registers and scattered chats onto BookMyZone.
                </p>
              </FadeReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {IMPACT_METRICS.map((metric, idx) => (
                <FadeReveal
                  key={metric.label}
                  immediate
                  delay={0.14 + idx * 0.06}
                  className="h-full"
                >
                  <div className="h-full rounded-xl bg-white border border-[var(--border-subtle)] p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    <p className="font-display font-semibold text-[34px] leading-none tracking-[-0.03em] text-[#008744] tabular-nums mb-2">
                      {metric.value}
                    </p>
                    <h2 className="font-display font-semibold text-[16px] leading-6 text-[#0f172a] mb-1">
                      {metric.label}
                    </h2>
                    <p className="font-sans text-[13px] leading-5 text-[#475569]">
                      {metric.detail}
                    </p>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Interactive Quote Spotlight */}
        <TestimonialsSection showAllLink={false} />

        <SectionDivider />

        {/* Full Case Studies */}
        <section className="bg-[#f8fafc] py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-[620px] mb-12">
              <TextReveal
                as="h2"
                text="Inside three partner floors"
                className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a]"
              />
            </div>

            <div className="flex flex-col gap-8">
              {CASE_STUDIES.map((study, idx) => (
                <FadeReveal key={study.venue} delay={idx * 0.06}>
                  <article className="rounded-xl border border-[var(--border-subtle)] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-[400px_1fr] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    <div className="border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
                      <ImagePlaceholder
                        aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px]"
                        framed={false}
                        src={study.imageSrc}
                        alt={study.imageAlt}
                        label={study.venue}
                        dimensions="800 × 600 px"
                      />
                    </div>

                    <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744]">
                            {study.format}
                          </span>
                          <span className="font-mono text-[12px] leading-4 text-[#64748b] tabular-nums">
                            {study.location}
                          </span>
                        </div>

                        <h3 className="font-display font-semibold text-[22px] leading-7 text-[#0f172a] mb-4">
                          {study.venue}
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748b] mb-1">
                              Before
                            </p>
                            <p className="font-sans text-[13px] leading-5 text-[#475569]">
                              {study.challenge}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#008744] mb-1">
                              With BookMyZone
                            </p>
                            <p className="font-sans text-[13px] leading-5 text-[#334155]">
                              {study.setup}
                            </p>
                          </div>
                        </div>
                      </div>

                      <ul className="pt-5 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {study.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-2">
                            <AnimatedCheckIcon
                              active
                              className="size-4 text-[#008744] mt-0.5"
                            />
                            <span className="font-sans text-[13px] leading-5 text-[#0f172a] font-medium">
                              {outcome}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Dark Bottom CTA Band */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <FadeReveal>
              <div className="rounded-xl bg-[#0f172a] border border-[var(--border-dark-subtle)] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-[600px]">
                  <h2 className="font-display font-semibold text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-white mb-3">
                    Bring the same calm to your venue
                  </h2>
                  <p className="font-sans text-[15px] leading-6 text-[#cbd5e1]">
                    Schedule a walkthrough with The Velnix team and see how
                    fast your floor can launch.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                  <Link
                    href="/pricing"
                    className="group h-11 px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <AnimatedCalendarIcon className="size-4" />
                    <span>View Pricing &amp; Demo</span>
                  </Link>

                  <Link
                    href="/about"
                    className="group h-11 px-5 rounded-lg bg-transparent hover:bg-white/5 border border-[var(--border-dark-strong)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <span>About The Velnix</span>
                  </Link>
                </div>
              </div>
            </FadeReveal>
          </div>
        </section>
      </main>

      <SectionDivider />
      <Footer />
      <BackToTopButton />
    </div>
  );
}
