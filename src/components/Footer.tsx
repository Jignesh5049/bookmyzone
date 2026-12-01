import Link from "next/link";
import { BrandName } from "./BrandName";

interface FooterLink {
  label: string;
  href: string;
}

const PRODUCT_LINKS: ReadonlyArray<FooterLink> = [
  { label: "Walk-In & Online Booking", href: "/#product" },
  { label: "Customer & Loyalty CRM", href: "/#product" },
  { label: "Analytics & Revenue", href: "/#product" },
  { label: "Business Dashboard", href: "/#spotlight" },
];

const SOLUTIONS_LINKS: ReadonlyArray<FooterLink> = [
  { label: "Gaming Cafes & Game Zones", href: "/#solutions" },
  { label: "Pool & Box Cricket", href: "/#solutions" },
  { label: "Maintenance Tracking", href: "/#spotlight" },
  { label: "Venue Demo & Setup", href: "/#assessment" },
];

const RESOURCE_LINKS: ReadonlyArray<FooterLink> = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Schedule Demo Call", href: "/#assessment" },
  { label: "Book In-Person Tour", href: "/#assessment" },
  { label: "hello@bookmyzone.com", href: "mailto:hello@bookmyzone.com" },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#e2e8f0]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          <div>
            <Link
              href="/"
              aria-label="BookMyZone Home"
              className="inline-block mb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
            >
              <img
                src="/assets/bookmyzone-logo.png"
                alt="BookMyZone"
                className="h-6 w-auto block"
              />
            </Link>
            <p className="max-w-[340px] font-normal text-[13px] leading-5 text-[#475569] mb-4">
              A cloud SaaS platform created by{" "}
              <span className="font-semibold text-[#0f172a]">The Velnix</span>{" "}
              for virtual business management of gaming cafes, game zones, pool
              halls, box cricket turfs, and sports venues.
            </p>
            <p className="font-sans text-[12px] leading-4 text-[#64748b]">
              Walk-Ins · Online Booking · CRM · Revenue Analytics · Maintenance
              · Loyalty
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] mb-4">
              Product
            </h3>
            <ul className="flex flex-col gap-3">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] mb-4">
              Solutions
            </h3>
            <ul className="flex flex-col gap-3">
              {SOLUTIONS_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] mb-4">
              Resources &amp; contact
            </h3>
            <ul className="flex flex-col gap-3">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("mailto:") ? (
                    <a
                      href={link.href}
                      className="font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#f1f5f9] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] leading-4 text-[#64748b] tabular-nums">
          <p>
            © 2026 <BrandName /> · Created by The Velnix. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/#faq"
              className="hover:text-[#0f172a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/#faq"
              className="hover:text-[#0f172a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              Terms of Service
            </Link>
            <Link
              href="/#assessment"
              className="hover:text-[#0f172a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
