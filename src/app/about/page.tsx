import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  AnimatedArrowLeft,
  AnimatedArrowRight,
  AnimatedCalendarIcon,
  AnimatedCheckIcon,
  AnimatedGamepadIcon,
  AnimatedHeadsetIcon,
  AnimatedTrophyIcon,
} from "@/components/AnimatedIcons";
import { BackToTopButton } from "@/components/BackToTopButton";
import { BrandName } from "@/components/BrandName";
import { CornerPixelPattern } from "@/components/CornerPixelPattern";
import { Footer } from "@/components/Footer";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { FadeReveal, TextReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { SectionDivider } from "@/components/SectionDivider";

export const metadata: Metadata = {
  title: "About BookMyZone — Created by The Velnix",
  description:
    "BookMyZone by The Velnix is a cloud SaaS platform for virtual business management of gaming cafes, game zones, pool tables, and box cricket turfs.",
};

interface OverviewRow {
  label: string;
  value: string;
}

const OVERVIEW_ROWS: ReadonlyArray<OverviewRow> = [
  { label: "Category", value: "Virtual Venue Operations SaaS" },
  { label: "Created by", value: "The Velnix" },
  { label: "Gaming", value: "PC cafes, esports labs, console & VR hubs" },
  { label: "Sports", value: "Pool, snooker, box cricket, pickleball & courts" },
  {
    label: "Core modules",
    value: "Bookings, live floor, revenue analytics, maintenance & loyalty",
  },
];

interface VenueCategory {
  Icon: typeof AnimatedGamepadIcon;
  title: string;
  description: string;
}

const VENUE_CATEGORIES: ReadonlyArray<VenueCategory> = [
  {
    Icon: AnimatedGamepadIcon,
    title: "Gaming cafes & esports labs",
    description:
      "Unify walk-in queues and online slot reservations across PC banks, console booths, and sim rigs.",
  },
  {
    Icon: AnimatedHeadsetIcon,
    title: "Game zones & VR hubs",
    description:
      "Coordinate arcades, VR arenas, and party rooms with flexible zone pricing and shift reporting.",
  },
  {
    Icon: AnimatedTrophyIcon,
    title: "Pool & box cricket venues",
    description:
      "Run tables and turf slots smoothly with instant maintenance holds and squad billing.",
  },
];

const OPERATIONS_POINTS: ReadonlyArray<string> = [
  "Walk-in desk and 24/7 online booking synced on one live clock",
  "Customer profiles with visit history, wallet credits, and loyalty tiers",
  "Real-time shift revenue and peak-hour occupancy analytics",
  "One-click maintenance holds that pause bookings during repairs",
];

const VELNIX_POINTS: ReadonlyArray<string> = [
  "Engineered and actively maintained by The Velnix",
  "Built to scale from a single venue to multi-branch chains",
  "Hands-on onboarding for floorplans, pricing rules, and staff training",
];

interface OnboardingStep {
  step: string;
  title: string;
  description: string;
}

const ONBOARDING_STEPS: ReadonlyArray<OnboardingStep> = [
  {
    step: "01",
    title: "Map bays, tables & turfs",
    description:
      "Model your physical zones, hourly rates, and peak-hour buffers cleanly inside the dashboard.",
  },
  {
    step: "02",
    title: "Turn on bookings & loyalty",
    description:
      "Enable online guest slots, front-desk walk-in billing, reward tiers, and maintenance holds.",
  },
  {
    step: "03",
    title: "Operate virtually every day",
    description:
      "Track live sessions, station upkeep, and shift revenue from anywhere without spreadsheets.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar />

      <main className="flex-1 bg-white w-full">
        {/* Breadcrumb Strip */}
        <div className="bg-[#f8fafc]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 font-sans text-[13px] leading-5 text-[#64748b]"
            >
              <Link
                href="/"
                className="hover:text-[#0f172a] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
              >
                Home
              </Link>
              <ChevronRight className="size-3.5 text-[#94a3b8]" aria-hidden="true" />
              <span className="font-medium text-[#0f172a]">About</span>
            </nav>

            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 font-sans text-[13px] leading-5 font-medium text-[#334155] hover:text-[#008744] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
            >
              <AnimatedArrowLeft className="size-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        <SectionDivider />

        {/* Section 1 — Overview & Platform Summary */}
        <section className="bg-[#f8fafc]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-10 lg:gap-12 items-start mb-12">
              <div>
                <FadeReveal immediate delay={0.04} yOffset={10}>
                  <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-4">
                    ABOUT <span className="text-[#0F172A]">BOOKMY</span>ZONE · BY THE VELNIX
                  </p>
                </FadeReveal>

                <TextReveal
                  immediate
                  as="h1"
                  text="Complete virtual management for gaming & sports venues"
                  className="font-display font-semibold text-[32px] sm:text-[40px] md:text-[44px] leading-[1.12] tracking-[-0.02em] text-[#0f172a] mb-5"
                />

                <FadeReveal immediate delay={0.22}>
                  <p className="font-sans font-normal text-[16px] md:text-[18px] leading-relaxed text-[#475569] max-w-[600px]">
                    <BrandName /> replaces paper registers, chat bookings, and
                    manual spreadsheets with one cloud platform engineered by{" "}
                    <strong className="font-semibold text-[#0f172a]">
                      The Velnix
                    </strong>
                    .
                  </p>
                </FadeReveal>
              </div>

              <FadeReveal immediate delay={0.18}>
                <aside className="rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                  <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
                    <h2 className="font-display font-semibold text-[15px] leading-6 text-[#0f172a]">
                      Platform overview
                    </h2>
                  </div>
                  <dl className="divide-y divide-[var(--border-subtle)]">
                    {OVERVIEW_ROWS.map((row) => (
                      <div
                        key={row.label}
                        className="px-6 py-3.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-4 items-baseline"
                      >
                        <dt className="font-sans font-medium text-[13px] leading-5 text-[#64748b]">
                          {row.label}
                        </dt>
                        <dd className="font-sans font-semibold text-[13px] leading-5 text-[#0f172a]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </FadeReveal>
            </div>

            <ImagePlaceholder
              priority
              src="/images/about-showcase.jpg"
              alt="Elevated view of a multi-zone gaming cafe, lounge booths, and indoor sports complex"
              aspectClass="aspect-[16/9]"
              label="The Velnix & BookMyZone Showcase"
              dimensions="1600 × 900 px"
            />
          </div>
        </section>

        <SectionDivider />

        {/* Section 2 — Venues We Manage */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-[640px] mb-10">
              <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-3">
                01 — SUPPORTED SPACES
              </p>
              <TextReveal
                as="h2"
                className="font-display font-semibold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a]"
                segments={[
                  { text: "Spaces you can run on" },
                  { node: <BrandName /> },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VENUE_CATEGORIES.map((category, idx) => {
                const Icon = category.Icon;
                return (
                  <FadeReveal
                    key={category.title}
                    delay={idx * 0.08}
                    className="h-full"
                  >
                    <article className="group relative overflow-hidden h-full rounded-xl bg-white border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-7 transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <CornerPixelPattern />
                      <div className="relative z-10">
                        <div className="size-10 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744] mb-5">
                          <Icon className="size-4" />
                        </div>
                        <h3 className="font-display font-semibold text-[18px] leading-6 text-[#0f172a] mb-2">
                          {category.title}
                        </h3>
                        <p className="font-sans text-[14px] leading-6 text-[#475569]">
                          {category.description}
                        </p>
                      </div>
                    </article>
                  </FadeReveal>
                );
              })}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Section 3 — Operations & The Velnix */}
        <section className="bg-[#f8fafc] py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FadeReveal delay={0.04} className="h-full">
              <div className="h-full rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] flex flex-col justify-between">
                <div className="p-7 md:p-8">
                  <h2 className="font-display font-semibold text-[24px] leading-8 tracking-[-0.02em] text-[#0f172a] mb-2">
                    Daily operational clarity
                  </h2>
                  <p className="font-sans text-[14px] leading-6 text-[#475569]">
                    Every tool needed to keep floors full, equipment tracked,
                    and players returning.
                  </p>
                </div>
                <ul className="px-7 md:px-8 py-6 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-3">
                  {OPERATIONS_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <AnimatedCheckIcon
                        active
                        className="size-4 text-[#008744] mt-0.5"
                      />
                      <span className="font-sans text-[14px] leading-5 text-[#334155]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeReveal>

            <FadeReveal delay={0.12} className="h-full">
              <div className="h-full rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] flex flex-col justify-between">
                <div className="p-7 md:p-8">
                  <h2 className="font-display font-semibold text-[24px] leading-8 tracking-[-0.02em] text-[#0f172a] mb-2">
                    Backed by The Velnix
                  </h2>
                  <p className="font-sans text-[14px] leading-6 text-[#475569]">
                    Designed and supported with long-term reliability for
                    disciplined venue operators.
                  </p>
                </div>
                <ul className="px-7 md:px-8 py-6 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-3">
                  {VELNIX_POINTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <AnimatedCheckIcon
                        active
                        className="size-4 text-[#008744] mt-0.5"
                      />
                      <span className="font-sans font-medium text-[14px] leading-5 text-[#0f172a]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeReveal>
          </div>
        </section>

        <SectionDivider />

        {/* Section 4 — Onboarding Steps */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-[640px] mb-10">
              <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-3">
                02 — HOW ROLLOUT WORKS
              </p>
              <TextReveal
                as="h2"
                text="From floorplan to live operations"
                className="font-display font-semibold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ONBOARDING_STEPS.map((item, idx) => (
                <FadeReveal key={item.step} delay={idx * 0.08} className="h-full">
                  <div className="relative overflow-hidden h-full rounded-xl bg-white border border-[var(--border-subtle)] p-7">
                    <CornerPixelPattern />
                    <div className="relative z-10">
                      <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.12em] uppercase text-[#008744] mb-4 tabular-nums">
                        STEP {item.step} / 03
                      </p>
                      <h3 className="font-display font-semibold text-[18px] leading-6 text-[#0f172a] mb-2">
                        {item.title}
                      </h3>
                      <p className="font-sans text-[14px] leading-6 text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Section 5 — Dark Bottom CTA Band */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <FadeReveal>
              <div className="rounded-xl bg-[#0f172a] border border-[var(--border-dark-subtle)] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-[600px]">
                  <h2 className="font-display font-semibold text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-white mb-3">
                    See how BookMyZone fits your venue
                  </h2>
                  <p className="font-sans text-[15px] leading-6 text-[#cbd5e1]">
                    Schedule an on-site visit or a 30-minute video walkthrough
                    to see the complete workflow live.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                  <Link
                    href="/#assessment"
                    className="group h-11 px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <AnimatedCalendarIcon className="size-4" />
                    <span>Schedule Venue Demo</span>
                    <AnimatedArrowRight className="size-3.5" />
                  </Link>

                  <Link
                    href="/"
                    className="group h-11 px-5 rounded-lg bg-transparent hover:bg-white/5 border border-[var(--border-dark-strong)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <AnimatedArrowLeft className="size-3.5" />
                    <span>Back to Home</span>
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
