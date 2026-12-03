interface BrandNameProps {
  short?: boolean;
  className?: string;
}

export function BrandName({ short = false, className = "" }: BrandNameProps) {
  return (
    <span
      className={`inline-block align-baseline font-brand font-normal text-[1.24em] leading-none tracking-[0.02em] ${className}`.trim()}
    >
      <span className="text-[#0F172A]">{short ? "BM" : "BookMy"}</span>
      <span className="text-[#008744]">{short ? "Z" : "Zone"}</span>
    </span>
  );
}
