export const HERO_SECTION_BG_STYLE = {
  backgroundImage:
    "linear-gradient(180deg, rgb(248, 250, 252) 0%, rgb(255, 255, 255) 60%, rgb(255, 255, 255) 100%)",
} as const;

const GRID_COLS = [-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7] as const;
const GRID_ROWS = [0, 1, 2, 3, 4, 5, 6] as const;

// Subtle staggered dropouts on inner lower rows keep the checkerboard organic
const DROPPED_CELLS = new Set(["0,1", "-1,2", "1,3", "-2,5", "2,4", "0,5"]);

const CHECKERBOARD_CELLS: ReadonlyArray<{ col: number; row: number }> =
  GRID_ROWS.flatMap((row) =>
    GRID_COLS.filter((col) => {
      if ((Math.abs(col) + row) % 2 !== 0) return false;
      return !DROPPED_CELLS.has(`${col},${row}`);
    }).map((col) => ({ col, row }))
  );

export function HeroPixelBackground() {
  return (
    <div
      aria-hidden="true"
      data-hero-pixel-bg="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden [--pixel-tile:56px] sm:[--pixel-tile:96px] lg:[--pixel-tile:150px]"
      style={{
        WebkitMaskImage:
          "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0) 100%)",
        maskImage:
          "linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="relative left-1/2 top-0 h-full w-0">
        {CHECKERBOARD_CELLS.map(({ col, row }) => (
          <div
            key={`${col}-${row}`}
            data-pixel-tile="true"
            className="absolute bg-[rgba(50,254,138,0.12)] sm:bg-[rgba(50,254,138,0.09)] lg:bg-[rgba(50,254,138,0.08)]"
            style={{
              left: `calc(${col} * var(--pixel-tile))`,
              top: `calc(${row} * var(--pixel-tile))`,
              width: "var(--pixel-tile)",
              height: "var(--pixel-tile)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
