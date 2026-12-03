import Link from "next/link";
import {
  AnimatedGamepadIcon,
  AnimatedHeadsetIcon,
  AnimatedTrophyIcon,
} from "./AnimatedIcons";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { FadeReveal, TextReveal } from "./MotionPrimitives";

interface VenueCard {
  title: string;
  description: string;
  imageLabel: string;
  imageSrc: string;
  imageAlt: string;
  dimensions: string;
  Icon: typeof AnimatedGamepadIcon;
}

const VENUE_CARDS: ReadonlyArray<VenueCard> = [
  {
    title: "Gaming Cafes & Esports Labs",
    description:
      "Manage PC rows, console booths, and prepaid online slots with instant QR check-in.",
    imageLabel: "Gaming Cafe Floor Photo",
    imageSrc: "/images/venue-gaming-cafe.jpg",
    imageAlt:
      "Minimalist esports PC cafe row with high-refresh monitors and warm architectural track lighting",
    dimensions: "1200 × 750 px",
    Icon: AnimatedGamepadIcon,
  },
  {
    title: "Game Zones & VR Arenas",
    description:
      "Coordinate arcades, VR bays, and group party rooms under flexible peak pricing.",
    imageLabel: "VR & Arcade Zone Photo",
    imageSrc: "/images/venue-vr-zone.jpg",
    imageAlt:
      "Contemporary VR and console game zone lounge with glass-partitioned booths",
    dimensions: "1200 × 750 px",
    Icon: AnimatedHeadsetIcon,
  },
  {
    title: "Pool Halls & Box Cricket Turfs",
    description:
      "Schedule tables, turf slots, and maintenance holds cleanly from one shared calendar.",
    imageLabel: "Pool & Box Cricket Turf Photo",
    imageSrc: "/images/venue-pool-cricket.jpg",
    imageAlt:
      "Modern indoor sports venue with tournament pool tables and an enclosed box cricket turf court",
    dimensions: "1200 × 750 px",
    Icon: AnimatedTrophyIcon,
  },
];

interface VenuesShowcaseSectionProps {
  showExploreLink?: boolean;
}

export function VenuesShowcaseSection({
  showExploreLink = true,
}: VenuesShowcaseSectionProps) {
  return (
    <section
      id="venues"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-[640px]">
            <TextReveal
              as="h2"
              text="One system across gaming and sports spaces."
              className="font-display font-semibold text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#0f172a]"
            />
          </div>

          {showExploreLink && (
            <Link
              href="/venues"
              className="group inline-flex items-center gap-2 font-sans font-semibold text-[14px] leading-5 text-[#008744] hover:text-[#007339] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
            >
              <span>Explore all venue formats</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VENUE_CARDS.map((card, idx) => {
            const Icon = card.Icon;
            return (
              <FadeReveal key={card.title} delay={idx * 0.08} className="h-full">
                <article className="group h-full rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-white overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <ImagePlaceholder
                    aspectClass="aspect-[16/10]"
                    framed={false}
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    label={card.imageLabel}
                    dimensions={card.dimensions}
                  />

                  <div className="p-6 border-t border-[var(--border-subtle)] flex-1 flex flex-col">
                    <div className="size-9 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744] mb-4">
                      <Icon className="size-4" />
                    </div>

                    <h3 className="font-display font-semibold text-[18px] leading-6 text-[#0f172a] mb-2">
                      {card.title}
                    </h3>

                    <p className="font-sans text-[14px] leading-6 text-[#475569]">
                      {card.description}
                    </p>
                  </div>
                </article>
              </FadeReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
