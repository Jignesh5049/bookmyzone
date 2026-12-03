// 7x7 upper-right triangular checkerboard signature motif
const CORNER_FILLED_CELLS = new Set([
  "0-0",
  "0-2",
  "0-4",
  "0-6",
  "1-1",
  "1-3",
  "1-5",
  "2-2",
  "2-4",
  "2-6",
  "3-3",
  "3-5",
  "4-4",
  "4-6",
  "5-5",
  "6-6",
]);

interface CornerPixelPatternProps {
  className?: string;
}

export function CornerPixelPattern({ className = "" }: CornerPixelPatternProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute top-0 right-0 size-[112px] grid grid-cols-7 grid-rows-7 ${className}`.trim()}
    >
      {Array.from({ length: 49 }).map((_, index) => {
        const row = Math.floor(index / 7);
        const col = index % 7;
        const filled = CORNER_FILLED_CELLS.has(`${row}-${col}`);
        return (
          <div
            key={index}
            className={filled ? "bg-[rgba(0,135,68,0.08)]" : undefined}
          />
        );
      })}
    </div>
  );
}
