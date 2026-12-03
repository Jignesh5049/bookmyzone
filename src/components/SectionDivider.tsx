interface SectionDividerProps {
  className?: string;
}

/**
 * Full-bleed horizontal rule meeting both viewport edges with zero layout shift.
 */
export function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <hr
      className={`w-full border-0 border-t border-[var(--border-subtle)] m-0 ${className}`.trim()}
    />
  );
}
