import { BrandName } from "./BrandName";
import { OperatorCockpitPreview } from "./OperatorCockpitPreview";

interface SpotlightFeature {
  title: string;
  description: string;
  icon: string;
  iconSizeClass: string;
}

const SPOTLIGHT_FEATURES: ReadonlyArray<SpotlightFeature> = [
  {
    title: "Walk-in & online sync",
    description:
      "Live desk calendar stays synced with online bookings so slots never clash.",
    icon: "/assets/spotlight-qr.svg",
    iconSizeClass: "size-4",
  },
  {
    title: "Maintenance hold tracking",
    description:
      "Flag any rig, pool table, or turf under maintenance to pause bookings automatically.",
    icon: "/assets/spotlight-bolt.svg",
    iconSizeClass: "w-[14px] h-4",
  },
  {
    title: "Revenue & peak analytics",
    description:
      "Track daily revenue, shift totals, and peak-hour occupancy across every zone.",
    icon: "/assets/spotlight-trend.svg",
    iconSizeClass: "w-4 h-[10px]",
  },
  {
    title: "Loyalty & customer tabs",
    description:
      "Apply loyalty rewards, member rates, and snack or add-on orders in one bill.",
    icon: "/assets/spotlight-food.svg",
    iconSizeClass: "size-[18px]",
  },
];

export function SpotlightSection() {
  return (
    <section
      id="spotlight"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-white border-b border-[#e2e8f0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="max-w-[672px] mb-12">
          <h2 className="font-display font-semibold text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a] mb-3">
            One virtual command center for your entire business
          </h2>
          <p className="font-normal text-[15px] lg:text-[16px] leading-6 text-[#475569]">
            Replace scattered registers, chat bookings, and manual spreadsheets.{" "}
            <BrandName /> by{" "}
            <span className="font-semibold text-[#0f172a]">The Velnix</span>{" "}
            unifies walk-ins, online booking, customer management, analytics,
            maintenance, and loyalty.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[492px_1fr] gap-6 items-stretch">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SPOTLIGHT_FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="bg-white border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-5 flex flex-col justify-between h-full"
              >
                <div className="size-10 bg-[#ecfdf5] flex items-center justify-center shrink-0 mb-5">
                  <img
                    src={feature.icon}
                    alt=""
                    className={`${feature.iconSizeClass} shrink-0`}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[14px] leading-5 text-[#0f172a] mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-normal text-[13px] leading-5 text-[#475569] tabular-nums">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <OperatorCockpitPreview />
        </div>
      </div>
    </section>
  );
}
