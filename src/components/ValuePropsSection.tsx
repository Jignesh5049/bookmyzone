import { CornerPixelPattern } from "./CornerPixelPattern";

interface ValuePropCard {
  title: string;
  description: string;
  icon: string;
  iconWidthClass: string;
  iconHeightClass: string;
  bullets: string[];
}

const VALUE_PROP_CARDS: ReadonlyArray<ValuePropCard> = [
  {
    title: "Walk-in & online booking",
    description:
      "Handle walk-in customers at the front desk alongside 24/7 online slot reservations for PCs, consoles, VR bays, pool tables, and box cricket turfs.",
    icon: "/assets/vp-touch.svg",
    iconWidthClass: "w-4",
    iconHeightClass: "h-[19px]",
    bullets: [
      "Instant online booking & prepaid checkout",
      "Fast walk-in check-in & live queue desk",
      "Automated conflict-free slot buffers",
    ],
  },
  {
    title: "Customer management & loyalty",
    description:
      "Turn first-time visitors into regular players with unified customer profiles, visit history, wallet credits, and automated loyalty programs.",
    icon: "/assets/vp-plug.svg",
    iconWidthClass: "w-3",
    iconHeightClass: "h-4",
    bullets: [
      "Centralized customer profiles & visit history",
      "Points, memberships & loyalty reward tiers",
      "Targeted offers for repeat visits",
    ],
  },
  {
    title: "Analytics, revenue & maintenance",
    description:
      "Monitor live revenue, peak-hour utilization, and equipment upkeep in real time so your whole business runs virtually without spreadsheets.",
    icon: "/assets/vp-grid.svg",
    iconWidthClass: "size-4",
    iconHeightClass: "size-4",
    bullets: [
      "Live revenue, shift & zone analytics",
      "Station, table & turf maintenance tracking",
      "Complete virtual multi-zone control",
    ],
  },
];

export function ValuePropsSection() {
  return (
    <section
      id="product"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-[#f8fafc] border-b border-[#e2e8f0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="mb-12">
          <h2 className="font-display font-semibold text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a]">
            Everything to run your venue virtually
            <br />
            From walk-ins to repeat loyal guests
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {VALUE_PROP_CARDS.map((card) => (
            <article
              key={card.title}
              className="relative overflow-hidden bg-white border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6 sm:p-8 flex flex-col justify-between h-full"
            >
              <CornerPixelPattern />

              <div className="relative z-10">
                <div className="size-11 bg-[#ecfdf5] flex items-center justify-center">
                  <img
                    src={card.icon}
                    alt=""
                    className={`${card.iconWidthClass} ${card.iconHeightClass} shrink-0`}
                  />
                </div>

                <h3 className="font-display font-semibold text-[18px] leading-7 text-[#0f172a] mt-6 mb-2">
                  {card.title}
                </h3>

                <p className="font-normal text-[14px] leading-6 text-[#475569] tabular-nums">
                  {card.description}
                </p>
              </div>

              <ul className="relative z-10 border-t border-[#f1f5f9] pt-4 mt-6 flex flex-col gap-3">
                {card.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <img
                      src="/assets/check-circle.svg"
                      alt=""
                      className="size-4 shrink-0"
                    />
                    <span className="font-normal text-[14px] leading-5 text-[#475569] tabular-nums">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
