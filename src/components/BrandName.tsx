interface BrandNameProps {
  short?: boolean;
  className?: string;
}

export function BrandName({ short = false, className = "" }: BrandNameProps) {
  return (
    <span
      className={`font-brand font-normal text-[1.32em] leading-none tracking-[0.02em] ${className}`.trim()}
    >
      <span className="text-[#0f172a]">{short ? "BM" : "BookMy"}</span>
      <span className="text-[#008744]">{short ? "Z" : "Zone"}</span>
    </span>
  );
}
