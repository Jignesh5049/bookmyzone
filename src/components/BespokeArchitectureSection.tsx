import type { ReactNode } from "react";
import { BrandName } from "./BrandName";

interface BespokeCard {
  title: string;
  description: ReactNode;
  badgeText: string;
  icon: string;
  iconSizeClass: string;
}

const BESPOKE_CARDS: ReadonlyArray<BespokeCard> = [
  {
    title: "Multi-format venue mapping",
    description:
      "Configure gaming PC rows, console booths, VR bays, pool tables, box cricket turfs, and other sports courts with independent hourly and peak pricing rules.",
    badgeText: "Gaming & sports ready",
    icon: "/assets/bespoke-map.svg",
    iconSizeClass: "size-4",
  },
  {
    title: "Walk-in, online & billing workflows",
    description:
      "Combine front-desk walk-in billing, online reservations, group splits, snack & add-on tabs, and staff role permissions inside one SaaS workspace.",
    badgeText: "Unified billing engine",
    icon: "/assets/bespoke-logic.svg",
    iconSizeClass: "w-[18px] h-[17px]",
  },
  {
    title: "Maintenance & loyalty automation",
    description:
      "Place under-repair stations, pool tables, or turfs on maintenance hold to prevent clashes while automatically crediting loyalty points on every paid session.",
    badgeText: "Upkeep & retention",
    icon: "/assets/bespoke-chip.svg",
    iconSizeClass: "size-4",
  },
  {
    title: "Guided onboarding by The Velnix",
    description: (
      <>
        Hands-on setup where The Velnix team configures <BrandName /> around
        your floorplan, pricing tiers, customer database, and daily staff
        workflows.
      </>
    ),
    badgeText: "Backed by The Velnix",
    icon: "/assets/bespoke-onboarding.svg",
    iconSizeClass: "w-5 h-4",
  },
];

export function BespokeArchitectureSection() {
  return (
    <section
      id="solutions"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-white border-b border-[#e2e8f0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <h2 className="font-display font-semibold text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a] mb-12">
          Complete virtual management tailored to your business
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BESPOKE_CARDS.map((card) => (
            <article
              key={card.title}
              className="bg-[#f8fafc] border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6 flex flex-col justify-between h-full"
            >
              <div>
                <div className="size-11 bg-white border border-[#e2e8f0] flex items-center justify-center shrink-0 mb-6">
                  <img
                    src={card.icon}
                    alt=""
                    className={`${card.iconSizeClass} shrink-0`}
                  />
                </div>

                <h3 className="font-display font-semibold text-[16px] leading-6 text-[#0f172a] mb-2">
                  {card.title}
                </h3>
                <p className="font-normal text-[13px] leading-5 text-[#475569]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#e2e8f0] flex items-center gap-2">
                <img
                  src="/assets/bespoke-badge.svg"
                  alt=""
                  className="size-4 shrink-0"
                />
                <span className="font-semibold text-[12px] leading-4 text-[#008744]">
                  {card.badgeText}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
