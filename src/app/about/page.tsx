import type { Metadata } from "next";
import Link from "next/link";
import { BackToTopButton } from "@/components/BackToTopButton";
import { BrandName } from "@/components/BrandName";
import { CornerPixelPattern } from "@/components/CornerPixelPattern";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About BookMyZone — Created by The Velnix",
  description:
    "Created by The Velnix, BookMyZone is a SaaS platform for virtual business management of gaming cafes, game zones, pool tables, box cricket turfs, and sports venues—covering walk-ins, online booking, customer management, revenue analytics, maintenance, and loyalty programs.",
};

interface OverviewRow {
  label: string;
  value: string;
}

const OVERVIEW_ROWS: ReadonlyArray<OverviewRow> = [
  { label: "Category", value: "Virtual Venue Management SaaS" },
  { label: "Created by", value: "The Velnix" },
  {
    label: "Gaming spaces",
    value: "Gaming cafes, esports labs, console & VR game zones",
  },
  {
    label: "Sports facilities",
    value: "Pool & snooker, box cricket, pickleball, badminton & more",
  },
  {
    label: "Business suite",
    value:
      "Walk-in desk, online booking, customer CRM, analytics & revenue, maintenance, loyalty programs",
  },
];

interface VenueCategory {
  icon: string;
  title: string;
  description: string;
}

const VENUE_CATEGORIES: ReadonlyArray<VenueCategory> = [
  {
    icon: "/assets/bespoke-chip.svg",
    title: "Gaming cafes & esports labs",
    description:
      "Manage walk-in customers and online slot bookings across PC banks, console booths, and sim rigs with QR check-in, customer profiles, loyalty rewards, and revenue tracking.",
  },
  {
    icon: "/assets/bespoke-map.svg",
    title: "Game zones & entertainment hubs",
    description:
      "Run VR arenas, arcade floors, and private party rooms from one virtual business dashboard with zone pricing, shift analytics, group billing, and conflict-free scheduling.",
  },
  {
    icon: "/assets/bespoke-badge.svg",
    title: "Pool, box cricket & other sports",
    description:
      "Manage slot bookings and walk-in traffic for pool and snooker tables, box cricket turfs, pickleball, badminton, and futsal courts with maintenance holds and add-on equipment tabs.",
  },
];

const MAINTENANCE_POINTS: ReadonlyArray<string> = [
  "Walk-in customer queue and 24/7 online booking synchronized on one live calendar",
  "Customer management CRM with visit history, wallet credits, and automated loyalty programs",
  "Real-time revenue, shift, and peak-hour analytics across gaming bays, pool tables, and turfs",
  "Maintenance holds and status tracking that block under-repair equipment or courts from booking",
];

const THE_VELNIX_COMMITMENTS: ReadonlyArray<string> = [
  "Created, engineered, and actively maintained by The Velnix",
  "Built for virtual management of single venues or multi-branch chains",
  "Guided onboarding by The Velnix for zones, pricing rules, CRM, and loyalty",
];

interface OnboardingStep {
  step: string;
  title: string;
  description: string;
}

const ONBOARDING_STEPS: ReadonlyArray<OnboardingStep> = [
  {
    step: "01",
    title: "Map your bays, tables & turfs",
    description:
      "Configure gaming PC rows, game zones, pool tables, box cricket slots, and peak or off-peak pricing around your physical venue.",
  },
  {
    step: "02",
    title: "Enable bookings, CRM & loyalty",
    description:
      "Turn on online guest booking, front-desk walk-in billing, customer profiles, loyalty reward tiers, and maintenance hold rules.",
  },
  {
    step: "03",
    title: "Manage your whole business virtually",
    description:
      "Track live sessions, station maintenance, shift revenue, and customer retention analytics from one cloud dashboard.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar />

      <main className="flex-1 bg-white w-full">
        {/* Section 1 — Distinct Page Header Band */}
        <section className="bg-[#f8fafc] border-b border-[#e2e8f0]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 pb-16 md:pb-20">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#e2e8f0]">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-sans text-[13px] leading-5 text-[#64748b]"
              >
                <Link
                  href="/"
                  className="hover:text-[#0f172a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
                >
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-[#0f172a]">About</span>
              </nav>

              <Link
                href="/"
                className="font-sans text-[13px] leading-5 font-medium text-[#334155] hover:text-[#008744] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
              >
                &larr; Back to Home
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-10 lg:gap-12 items-start">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block size-2 bg-[#008744]"
                    />
                    <span className="font-sans font-bold text-[12px] leading-4 tracking-[0.06em] uppercase text-[#008744]">
                      About BookMyZone
                    </span>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-1 bg-white border border-[#e2e8f0] font-sans font-semibold text-[12px] leading-4 text-[#0f172a]">
                    Created by The Velnix
                  </span>
                </div>

                <h1 className="font-display font-semibold text-[32px] sm:text-[40px] md:text-[44px] leading-[1.12] tracking-[-0.02em] text-[#0f172a] mb-6">
                  Complete virtual management for game zones, cafes &amp; sports
                  venues
                </h1>

                <p className="font-sans font-normal text-[17px] md:text-[18px] leading-[1.6] text-[#475569] mb-4">
                  <BrandName />, created by{" "}
                  <strong className="font-semibold text-[#0f172a]">
                    The Velnix
                  </strong>
                  , is a cloud SaaS platform built to manage, operate, and
                  maintain gaming cafes, game zones, and sports venues including
                  pool, box cricket, and other indoor and outdoor sports.
                </p>

                <p className="font-sans font-normal text-[16px] leading-[1.6] text-[#475569]">
                  Designed for complete virtual business management, it connects
                  walk-in customers, online booking, customer management,
                  analytics and revenue reporting, venue maintenance, and
                  loyalty programs inside one unified system.
                </p>
              </div>

              <aside className="bg-white border border-[#e2e8f0] p-6 md:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <h2 className="font-display font-semibold text-[16px] leading-6 text-[#0f172a] pb-4 border-b border-[#e2e8f0]">
                  Platform overview
                </h2>
                <dl className="divide-y divide-[#f1f5f9]">
                  {OVERVIEW_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-[128px_1fr] gap-1 sm:gap-4 items-baseline"
                    >
                      <dt className="font-sans font-medium text-[13px] leading-5 text-[#64748b]">
                        {row.label}
                      </dt>
                      <dd className="font-sans font-semibold text-[14px] leading-5 text-[#0f172a]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* Section 2 — Venues We Manage */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-[700px] mb-12">
              <div className="flex items-center gap-2 mb-3">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 bg-[#008744]"
                />
                <span className="font-sans font-bold text-[12px] leading-4 tracking-[0.06em] uppercase text-[#008744]">
                  Built for real venues
                </span>
              </div>
              <h2 className="font-display font-semibold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a] mb-3">
                Spaces you can run on <BrandName />
              </h2>
              <p className="font-sans font-normal text-[16px] leading-[1.6] text-[#475569]">
                Manage a dedicated gaming floor or combine PC stations, game
                zones, pool tables, and box cricket turfs inside one cloud
                platform.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VENUE_CATEGORIES.map((category) => (
                <article
                  key={category.title}
                  className="relative overflow-hidden bg-white border border-[#e2e8f0] hover:border-[#008744]/50 shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-7 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <CornerPixelPattern />
                  <div className="relative z-10">
                    <div className="size-10 bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-center mb-6">
                      <img
                        src={category.icon}
                        alt=""
                        className="size-[18px] block"
                      />
                    </div>
                    <h3 className="font-display font-semibold text-[20px] leading-[28px] text-[#0f172a] mb-3">
                      {category.title}
                    </h3>
                    <p className="font-sans font-normal text-[14px] leading-[22px] text-[#475569]">
                      {category.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3 — Operations, Maintenance & Created by The Velnix */}
        <section className="bg-[#f8fafc] border-y border-[#e2e8f0] py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#e2e8f0] p-7 md:p-8">
              <div className="flex items-center gap-2 mb-3">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 bg-[#008744]"
                />
                <span className="font-sans font-bold text-[12px] leading-4 tracking-[0.06em] uppercase text-[#008744]">
                  Virtual business management
                </span>
              </div>
              <h2 className="font-display font-semibold text-[24px] md:text-[28px] leading-[1.2] tracking-[-0.02em] text-[#0f172a] mb-3">
                Built to run and maintain your whole business
              </h2>
              <p className="font-sans font-normal text-[15px] leading-[1.6] text-[#475569] mb-6">
                <BrandName /> replaces paper registers, disconnected chat
                bookings, and manual spreadsheets so operators can manage daily
                traffic, revenue, upkeep, and customer retention from anywhere.
              </p>

              <ul className="flex flex-col gap-3.5">
                {MAINTENANCE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <img
                      src="/assets/check-circle.svg"
                      alt=""
                      className="size-4 shrink-0 mt-1"
                    />
                    <span className="font-sans font-normal text-[14px] leading-[22px] text-[#334155]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#e2e8f0] p-7 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    aria-hidden="true"
                    className="inline-block size-2 bg-[#008744]"
                  />
                  <span className="font-sans font-bold text-[12px] leading-4 tracking-[0.06em] uppercase text-[#008744]">
                    Creator
                  </span>
                </div>
                <h2 className="font-display font-semibold text-[24px] md:text-[28px] leading-[1.2] tracking-[-0.02em] text-[#0f172a] mb-3">
                  Created by The Velnix
                </h2>
                <p className="font-sans font-normal text-[15px] leading-[1.6] text-[#475569] mb-4">
                  <strong className="font-semibold text-[#0f172a]">
                    The Velnix
                  </strong>{" "}
                  designed, engineered, and maintains <BrandName /> to give
                  gaming and sports facility owners complete virtual control of
                  their business.
                </p>
                <p className="font-sans font-normal text-[15px] leading-[1.6] text-[#475569] mb-6">
                  Every release from The Velnix focuses on reliable floor
                  execution—unifying walk-in customers, online reservations,
                  customer profiles, revenue analytics, maintenance holds, and
                  loyalty programs in one SaaS platform.
                </p>
              </div>

              <ul className="pt-5 border-t border-[#f1f5f9] flex flex-col gap-3">
                {THE_VELNIX_COMMITMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <img
                      src="/assets/check-circle.svg"
                      alt=""
                      className="size-4 shrink-0 mt-1"
                    />
                    <span className="font-sans font-medium text-[14px] leading-[22px] text-[#0f172a]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4 — Onboarding Workflow */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-[680px] mb-12">
              <div className="flex items-center gap-2 mb-3">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 bg-[#008744]"
                />
                <span className="font-sans font-bold text-[12px] leading-4 tracking-[0.06em] uppercase text-[#008744]">
                  How it works
                </span>
              </div>
              <h2 className="font-display font-semibold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a] mb-3">
                From floorplan to live virtual management
              </h2>
              <p className="font-sans font-normal text-[16px] leading-[1.6] text-[#475569]">
                Launch cleanly across PC stations, game zones, pool tables, and
                box cricket turfs without interrupting active sessions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ONBOARDING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#e2e8f0] p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block font-mono font-bold text-[13px] leading-4 text-[#008744] bg-[#008744]/8 border border-[#008744]/20 px-2.5 py-1 mb-5 tabular-nums">
                      STEP {item.step}
                    </span>
                    <h3 className="font-display font-semibold text-[20px] leading-[28px] text-[#0f172a] mb-3">
                      {item.title}
                    </h3>
                    <p className="font-sans font-normal text-[14px] leading-[22px] text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5 — Dark Bottom CTA Band */}
        <section className="bg-white pb-16 md:pb-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="bg-[#0f172a] border border-[#1e293b] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-[640px]">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    aria-hidden="true"
                    className="inline-block size-2 bg-[#00e676]"
                  />
                  <span className="font-sans font-bold text-[12px] leading-4 tracking-[0.06em] uppercase text-[#00e676]">
                    Get started
                  </span>
                </div>
                <h2 className="font-display font-semibold text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-white mb-3">
                  See how BookMyZone fits your venue
                </h2>
                <p className="font-sans font-normal text-[15px] leading-[1.6] text-[#cbd5e1]">
                  Whether you run a gaming cafe, multi-format game zone, pool
                  hall, or box cricket turf, schedule a walkthrough with
                  The Velnix to see the complete SaaS workflow live.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/#assessment"
                  className="h-11 px-5 bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[#008744] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                >
                  <img
                    src="/assets/pricing-calendar.svg"
                    alt=""
                    className="w-[14px] h-[15px] shrink-0"
                  />
                  <span>Schedule Venue Demo</span>
                  <img
                    src="/assets/pricing-arrow-right.svg"
                    alt=""
                    className="size-3 shrink-0"
                  />
                </Link>

                <Link
                  href="/"
                  className="h-11 px-5 bg-transparent hover:bg-white/5 border border-[#334155] inline-flex items-center justify-center text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                >
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  );
}
