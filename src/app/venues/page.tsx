import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Gamepad2, Layers } from "lucide-react";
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
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { FadeReveal, TextReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { SectionDivider } from "@/components/SectionDivider";
import { VenueFormatsExplorer } from "@/components/VenueFormatsExplorer";

export const metadata: Metadata = {
  title: "Supported Venues — BookMyZone by The Velnix",
  description:
    "See how BookMyZone adapts to gaming cafes, esports labs, VR game zones, pool halls, and box cricket turfs.",
};

interface FootprintCard {
  title: string;
  description: string;
  points: ReadonlyArray<string>;
}

const FOOTPRINT_CARDS: ReadonlyArray<FootprintCard> = [
  {
    title: "Single-Format Cafes",
    description:
      "Launch fast with clean PC or table numbering, walk-in queue speed, and instant QR check-in.",
    points: [
      "Sub-15 second front-desk check-in",
      "Peak vs off-peak hourly tiers",
      "Quick maintenance hold switches",
    ],
  },
  {
    title: "Hybrid Multi-Zone Hubs",
    description:
      "Combine PCs, console pods, VR arenas, pool tables, and turfs under one unified guest wallet.",
    points: [
      "Independent pricing rules per zone",
      "Cross-zone add-on tabs & snacks",
      "Side-by-side zone revenue split",
    ],
  },
  {
    title: "Multi-Branch Chains",
    description:
      "Operate multiple locations centrally with shared customer loyalty and role-based staff controls.",
    points: [
      "Unified loyalty across all branches",
      "Central owner shift & audit metrics",
      "Standardized onboarding by The Velnix",
    ],
  },
];

export default function VenuesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar />

      <main className="flex-1 bg-white w-full">
        {/* Venues Header Band */}
        <section className="relative overflow-hidden" style={HERO_SECTION_BG_STYLE}>
          <HeroPixelBackground />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-20">
            <div className="max-w-[740px] mb-12">
              <TextReveal
                immediate
                as="h1"
                text="Built for gaming floors, billiards halls, and indoor turfs."
                className="font-display font-semibold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] mb-5"
              />

              <FadeReveal immediate delay={0.2}>
                <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-relaxed text-[#475569] max-w-[620px]">
                  Configure individual PC stations, VR booths, pool tables, or
                  box cricket turf courts with custom pricing, buffers, and
                  maintenance rules.
                </p>
              </FadeReveal>
            </div>

            <ImagePlaceholder
              priority
              src="/images/about-showcase.jpg"
              alt="Multi-zone gaming cafe, lounge booths, and indoor sports complex layout"
              aspectClass="aspect-[16/9]"
              label="Multi-Format Venue Complex"
              dimensions="1600 × 900 px"
            />
          </div>
        </section>

        <SectionDivider />

        {/* Interactive Venue Format Explorer */}
        <VenueFormatsExplorer />

        <SectionDivider />

        {/* Footprint Scale Section */}
        <section className="bg-[#f8fafc] py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <div className="max-w-[620px] mb-12">
              <TextReveal
                as="h2"
                text="From a 12-rig room to a multi-city chain"
                className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FOOTPRINT_CARDS.map((card, idx) => {
                const Icon =
                  idx === 0 ? Layers : idx === 1 ? Gamepad2 : Building2;
                return (
                  <FadeReveal
                    key={card.title}
                    delay={idx * 0.08}
                    className="h-full"
                  >
                    <article className="relative h-full rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <CornerPixelPattern />
                      <div className="relative z-10 p-7">
                        <div className="size-9 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744] mb-4">
                          <Icon className="size-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display font-semibold text-[18px] leading-6 text-[#0f172a] mb-2">
                          {card.title}
                        </h3>
                        <p className="font-sans text-[14px] leading-6 text-[#475569]">
                          {card.description}
                        </p>
                      </div>

                      <ul className="relative z-10 px-7 py-5 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-2.5">
                        {card.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <AnimatedCheckIcon
                              active
                              className="size-4 text-[#008744] mt-0.5"
                            />
                            <span className="font-sans text-[13px] leading-5 text-[#334155]">
                              {pt}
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

        {/* Dark Bottom CTA Band */}
        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <FadeReveal>
              <div className="rounded-xl bg-[#0f172a] border border-[var(--border-dark-subtle)] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-[600px]">
                  <h2 className="font-display font-semibold text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] text-white mb-3">
                    Map your floorplan with our team
                  </h2>
                  <p className="font-sans text-[15px] leading-6 text-[#cbd5e1]">
                    Bring your mix of bays, tables, or turf courts—we will walk
                    through exact setup rules live.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                  <Link
                    href="/pricing"
                    className="group h-11 px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <AnimatedCalendarIcon className="size-4" />
                    <span>Schedule Venue Demo</span>
                  </Link>

                  <Link
                    href="/product"
                    className="group h-11 px-5 rounded-lg bg-transparent hover:bg-white/5 border border-[var(--border-dark-strong)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00e676]"
                  >
                    <span>Explore Product</span>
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
