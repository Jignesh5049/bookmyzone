import {
  AnimatedArrowDown,
  AnimatedArrowRight,
  AnimatedCalendarIcon,
} from "./AnimatedIcons";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { FadeReveal, TextReveal } from "./MotionPrimitives";

const HERO_BG_STYLE = {
  backgroundImage:
    "linear-gradient(180deg, rgb(248, 250, 252) 0%, rgb(255, 255, 255) 55%, rgb(255, 255, 255) 100%)",
};

const CHECKERBOARD_TILES: ReadonlyArray<{
  left: number;
  top: number;
  width: number;
  height: number;
}> = [
  { left: -900, top: 0, width: 150, height: 150 },
  { left: -900, top: 300, width: 150, height: 150 },
  { left: -750, top: 150, width: 150, height: 150 },
  { left: -750, top: 450, width: 150, height: 120 },
  { left: -600, top: 0, width: 150, height: 150 },
  { left: -600, top: 300, width: 150, height: 150 },
  { left: -450, top: 150, width: 150, height: 150 },
  { left: -450, top: 450, width: 150, height: 120 },
  { left: -300, top: 0, width: 150, height: 150 },
  { left: -300, top: 300, width: 150, height: 150 },
  { left: -150, top: 150, width: 150, height: 150 },
  { left: -150, top: 450, width: 150, height: 120 },
  { left: 0, top: 0, width: 150, height: 150 },
  { left: 300, top: 0, width: 150, height: 150 },
  { left: 600, top: 0, width: 150, height: 150 },
  { left: 900, top: 0, width: 150, height: 150 },
  { left: 1050, top: 0, width: 150, height: 150 },
  { left: 150, top: 150, width: 150, height: 150 },
  { left: 450, top: 150, width: 150, height: 150 },
  { left: 750, top: 150, width: 150, height: 150 },
  { left: 1200, top: 150, width: 80, height: 150 },
  { left: 0, top: 300, width: 150, height: 150 },
  { left: 300, top: 300, width: 150, height: 150 },
  { left: 600, top: 300, width: 150, height: 150 },
  { left: 1050, top: 300, width: 150, height: 150 },
  { left: 150, top: 450, width: 150, height: 120 },
  { left: 450, top: 450, width: 150, height: 120 },
  { left: 1200, top: 450, width: 80, height: 120 },
  { left: 1280, top: 150, width: 70, height: 150 },
  { left: 1280, top: 450, width: 70, height: 120 },
  { left: 1350, top: 0, width: 150, height: 150 },
  { left: 1350, top: 300, width: 150, height: 150 },
  { left: 1500, top: 150, width: 150, height: 150 },
  { left: 1500, top: 450, width: 150, height: 120 },
  { left: 1650, top: 0, width: 150, height: 150 },
  { left: 1650, top: 300, width: 150, height: 150 },
  { left: 1800, top: 150, width: 150, height: 150 },
  { left: 1800, top: 450, width: 150, height: 120 },
  { left: 1950, top: 0, width: 150, height: 150 },
  { left: 1950, top: 300, width: 150, height: 150 },
  { left: 2100, top: 150, width: 150, height: 150 },
  { left: 2100, top: 450, width: 150, height: 120 },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={HERO_BG_STYLE}>
      {/* Signature Hero checkerboard pixel background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div className="relative left-1/2 -translate-x-1/2 w-[1280px] h-full">
          {CHECKERBOARD_TILES.map((tile, idx) => (
            <div
              key={idx}
              className="absolute bg-[rgba(50,254,138,0.08)]"
              style={{
                left: `${tile.left}px`,
                top: `${tile.top}px`,
                width: `${tile.width}px`,
                height: `${tile.height}px`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
        <div className="max-w-[820px] mx-auto text-center">
          <FadeReveal immediate delay={0.04} yOffset={10}>
            <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-5">
              <span className="text-[#0F172A]">BOOKMY</span>ZONE · BY THE VELNIX
            </p>
          </FadeReveal>

          <TextReveal
            immediate
            as="h1"
            delay={0.06}
            stagger={0.042}
            className="font-display font-semibold text-[36px] sm:text-[48px] lg:text-[58px] leading-[1.06] tracking-[-0.025em] text-[#0f172a] mb-5"
            segments={[
              { text: "One calm desk for every day," },
              {
                text: "table, game and turf.",
                className: "text-[#008744]",
              },
            ]}
          />

          <FadeReveal immediate delay={0.22} yOffset={14}>
            <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-relaxed text-[#475569] max-w-[580px] mx-auto mb-9">
              Unify walk-in check-ins, online reservations, live maintenance
              holds, and repeat-guest loyalty in a single cloud platform.
            </p>
          </FadeReveal>

          <FadeReveal immediate delay={0.3} yOffset={14}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#assessment"
                className="group w-full sm:w-auto h-12 px-6 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
              >
                <AnimatedCalendarIcon className="size-4" />
                <span>Schedule a Demo</span>
                <AnimatedArrowRight className="size-3.5" />
              </a>

              <a
                href="#product"
                className="group w-full sm:w-auto h-12 px-6 rounded-lg bg-white hover:bg-[#f8fafc] active:scale-[0.98] border border-[var(--border-strong)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-[#1e293b] font-medium text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
              >
                <AnimatedArrowDown className="size-4 text-[#008744]" />
                <span>Take the Product Tour</span>
              </a>
            </div>
          </FadeReveal>
        </div>

        <div className="mt-12 lg:mt-16 max-w-[1040px] mx-auto">
          <ImagePlaceholder
            priority
            src="/images/hero-venue.jpg"
            alt="Flagship modern gaming cafe and entertainment lounge managed on BookMyZone"
            aspectClass="aspect-[16/9]"
            label="Hero Venue & Dashboard Showcase"
            dimensions="1600 × 900 px"
          />
        </div>
      </div>
    </section>
  );
}
