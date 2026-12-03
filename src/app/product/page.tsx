import type { Metadata } from "next";
import Link from "next/link";
import { Award, CalendarCheck, Monitor, TrendingUp } from "lucide-react";
import {
  AnimatedCalendarIcon,
  AnimatedCheckIcon,
} from "@/components/AnimatedIcons";
import { BackToTopButton } from "@/components/BackToTopButton";
import { CornerPixelPattern } from "@/components/CornerPixelPattern";
import { Footer } from "@/components/Footer";
import {
  HERO_SECTION_BG_STYLE,
  HeroPixelBackground,
} from "@/components/HeroPixelBackground";
import { FadeReveal, TextReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ScrollytellingShowcase } from "@/components/ScrollytellingShowcase";
import { SectionDivider } from "@/components/SectionDivider";
import { VenueGallerySection } from "@/components/VenueGallerySection";

export const metadata: Metadata = {
  title: "Product — BookMyZone by The Velnix",
  description:
    "Explore BookMyZone's unified bookings, live floor & maintenance holds, shift revenue analytics, and guest CRM & loyalty engine.",
};

interface ModuleHighlight {
  label: string;
  summary: string;
  Icon: typeof CalendarCheck;
}

const MODULE_HIGHLIGHTS: ReadonlyArray<ModuleHighlight> = [
  {
    label: "Bookings & Walk-Ins",
    summary: "Shared real-time clock across web slots and counter queues",
    Icon: CalendarCheck,
  },
  {
    label: "Live Floor & Holds",
    summary: "Active timers, +30m extensions, and instant repair blocks",
    Icon: Monitor,
  },
  {
    label: "Shift Revenue",
    summary: "Zone-by-zone totals and hourly occupancy curves",
    Icon: TrendingUp,
  },
  {
    label: "Guest Loyalty CRM",
    summary: "Player profiles, member wallets, and automatic rewards",
    Icon: Award,
  },
];

interface CapabilityBlock {
  kicker: string;
  title: string;
  description: string;
  Icon: typeof CalendarCheck;
  bullets: ReadonlyArray<string>;
}

const CAPABILITY_BLOCKS: ReadonlyArray<CapabilityBlock> = [
  {
    kicker: "SCHEDULING ENGINE",
    title: "Conflict-free bookings & walk-ins",
    description:
      "Front-desk walk-ins and 24/7 online reservations read from the same live inventory so double-bookings cannot happen.",
    Icon: CalendarCheck,
    bullets: [
      "QR self-check-in for prepaid online guests",
      "Automatic buffer minutes between court or VR slots",
      "Instant bay or table swaps mid-session",
      "Unified waitlists during Friday and weekend peaks",
    ],
  },
  {
    kicker: "FLOOR OPERATIONS",
    title: "Live cockpit & maintenance tracking",
    description:
      "Monitor every PC rig, console pod, pool table, and turf court on one dark-mode floor board built for fast counter glances.",
    Icon: Monitor,
    bullets: [
      "One-click +30m session extensions at checkout",
      "Maintenance holds block online slots automatically",
      "Service notes logged directly on equipment units",
      "Zone filters across gaming, pool, and box cricket",
    ],
  },
  {
    kicker: "FINANCIAL CLARITY",
    title: "Shift, zone & peak-hour analytics",
    description:
      "Replace end-of-night spreadsheet reconciliation with live shift totals, average ticket tracking, and zone performance.",
    Icon: TrendingUp,
    bullets: [
      "Day vs 7-day occupancy and gross revenue curves",
      "Per-zone contribution across bays, tables, and turfs",
      "Counter add-on tabs for snacks and gear rentals",
      "Clear handoff summaries between staff shifts",
    ],
  },
  {
    kicker: "PLAYER RETENTION",
    title: "Centralized CRM & loyalty tiers",
    description:
      "Turn occasional weekend walk-ins into regular squads with visit history, prepaid wallet balances, and instant point redemptions.",
    Icon: Award,
    bullets: [
      "Points auto-credited on every completed booking",
      "Prepaid wallets and squad pass balances",
      "Gold, Silver, and VIP tier recognition at check-in",
      "Complete visit and favorite-bay history per guest",
    ],
  },
];

export default function ProductPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar />

      <main className="flex-1 bg-white w-full">
        {/* Product Hero Band */}
        <section className="relative overflow-hidden" style={HERO_SECTION_BG_STYLE}>
          <HeroPixelBackground />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-20">
            <div className="max-w-[760px] mb-12">
              <TextReveal
                immediate
                as="h1"
                text="Every tool to run a calmer, faster venue shift."
                className="font-display font-semibold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] mb-5"
              />

              <FadeReveal immediate delay={0.2}>
                <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-relaxed text-[#475569] max-w-[620px] mb-8">
                  BookMyZone unifies front-desk queues, online bookings, live
                  unit timers, maintenance holds, and repeat-guest loyalty in
                  one cloud SaaS workspace.
                </p>
              </FadeReveal>

              <FadeReveal immediate delay={0.28}>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/pricing"
                    className="group h-11 px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
                  >
                    <AnimatedCalendarIcon className="size-4" />
                    <span>Schedule a Demo</span>
                  </Link>

                  <Link
                    href="/venues"
                    className="group h-11 px-5 rounded-lg bg-white hover:bg-[#f1f5f9] active:scale-[0.98] border border-[var(--border-strong)] inline-flex items-center justify-center gap-2 text-[#1e293b] font-sans font-medium text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
                  >
                    <span>Explore Supported Venues</span>
                  </Link>
                </div>
              </FadeReveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MODULE_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <FadeReveal
                    key={item.label}
                    immediate
                    delay={0.14 + idx * 0.06}
                    className="h-full"
                  >
                    <div className="h-full rounded-xl bg-white border border-[var(--border-subtle)] p-5 flex flex-col gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                      <div className="size-9 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744]">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="font-display font-semibold text-[16px] leading-6 text-[#0f172a] mb-1">
                          {item.label}
                        </h2>
                        <p className="font-sans text-[13px] leading-5 text-[#475569]">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </FadeReveal>
                );
              })}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Interactive Scrollytelling Walkthrough */}
        <ScrollytellingShowcase />

        <SectionDivider />

        {/* Core Capabilities Deep Dive */}
        <section
          id="capabilities"
          className="scroll-mt-[72px] lg:scroll-mt-20 bg-[#f8fafc]"
        >
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
            <div className="max-w-[640px] mb-12">
              <TextReveal
                as="h2"
                text="Four connected modules, zero spreadsheets"
                className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a]"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {CAPABILITY_BLOCKS.map((block, idx) => {
                const Icon = block.Icon;
                return (
                  <FadeReveal
                    key={block.title}
                    delay={idx * 0.08}
                    className="h-full"
                  >
                    <article className="relative h-full rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <CornerPixelPattern />
                      <div className="relative z-10 p-7 sm:p-8">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="size-9 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744] shrink-0">
                            <Icon className="size-4" aria-hidden="true" />
                          </div>
                          <span className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744]">
                            {block.kicker}
                          </span>
                        </div>

                        <h3 className="font-display font-semibold text-[20px] leading-7 text-[#0f172a] mb-2">
                          {block.title}
                        </h3>
                        <p className="font-sans text-[14px] leading-6 text-[#475569]">
                          {block.description}
                        </p>
                      </div>

                      <ul className="relative z-10 px-7 sm:px-8 py-6 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-3">
                        {block.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <AnimatedCheckIcon
                              active
                              className="size-4 text-[#008744] mt-0.5"
                            />
                            <span className="font-sans text-[14px] leading-5 text-[#334155]">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </FadeReveal>
                );
              })}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* On the Floor Visual Showcase */}
        <VenueGallerySection />

        <SectionDivider />

        {/* Dark Bottom CTA Band */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <FadeReveal>
              <div className="rounded-xl bg-[#0f172a] border border-[var(--border-dark-subtle)] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-[600px]">
                  <h2 className="font-display font-semibold text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-white mb-3">
                    Ready to see BookMyZone on your floor?
                  </h2>
                  <p className="font-sans text-[15px] leading-6 text-[#cbd5e1]">
                    Review pricing plans or schedule a guided walkthrough tailored
                    to your bays, tables, or turf courts.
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
                    href="/venues"
                    className="group h-11 px-5 rounded-lg bg-transparent hover:bg-white/5 border border-[var(--border-dark-strong)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <span>Explore Venues</span>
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
