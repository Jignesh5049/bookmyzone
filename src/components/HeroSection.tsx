const HERO_BG_STYLE = {
  backgroundImage:
    "linear-gradient(180deg, rgb(248, 250, 252) 0%, rgb(255, 255, 255) 50%, rgb(255, 255, 255) 100%)",
};

const CHECKERBOARD_TILES: ReadonlyArray<{
  left: number;
  top: number;
  width: number;
  height: number;
}> = [
  // Extra left tiles for wide screens (>1280px) without altering center tiles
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
  // Center 1280px checkerboard pattern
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
  // Extra right tiles for wide screens (>1280px)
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
    <section
      className="relative overflow-hidden border-b border-[#e2e8f0]"
      style={HERO_BG_STYLE}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1280px] h-full"
      >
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

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <h1 className="font-display font-semibold text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.06] lg:leading-[60px] tracking-[-0.025em] text-center max-w-[1040px] mx-auto mb-6">
          <span className="block text-[#0f172a]">
            Virtual business management for
          </span>
          <span className="block text-[#008744]">game zones &amp; gaming cafes</span>
        </h1>

        <p className="font-sans font-normal text-[16px] sm:text-[18px] lg:text-[20px] leading-7 text-[#475569] text-center max-w-[680px] mx-auto mb-10">
          A complete SaaS platform created by{" "}
          <span className="font-semibold text-[#0f172a]">The Velnix</span>.
          Manage walk-in customers, online bookings, customer profiles, revenue
          analytics, maintenance, and loyalty programs from one cloud dashboard.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="#assessment"
            className="w-full sm:w-auto h-12 px-6 bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[#008744] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-semibold text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
          >
            <img
              src="/assets/hero-compass.svg"
              alt=""
              className="w-[10px] h-[14px] shrink-0"
            />
            <span>Schedule a Venue Demo</span>
          </a>

          <a
            href="#spotlight"
            className="w-full sm:w-auto h-12 px-6 bg-white hover:bg-[#f8fafc] active:scale-[0.98] border border-[#cbd5e1] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-[#1e293b] font-medium text-[14px] leading-5 whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
          >
            <img
              src="/assets/hero-sliders.svg"
              alt=""
              className="size-[14px] shrink-0"
            />
            <span>Explore Business Dashboard</span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-center">
          <img
            src="/assets/hero-verified.svg"
            alt=""
            className="size-4 shrink-0"
          />
          <p className="font-normal text-[13px] sm:text-[14px] leading-5 text-[#64748b]">
            Created by The Velnix · Built for gaming cafes, game zones, pool
            halls, box cricket turfs, and sports venues
          </p>
        </div>
      </div>
    </section>
  );
}
