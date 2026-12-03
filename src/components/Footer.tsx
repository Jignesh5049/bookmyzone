import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandName } from "./BrandName";
import { SectionDivider } from "./SectionDivider";

interface FooterLink {
  label: string;
  href: string;
}

const PAGES_LINKS: ReadonlyArray<FooterLink> = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Venues", href: "/venues" },
  { label: "Stories", href: "/stories" },
  { label: "Pricing & Demo", href: "/pricing" },
  { label: "About", href: "/about" },
];

const PLATFORM_LINKS: ReadonlyArray<FooterLink> = [
  { label: "Unified Bookings", href: "/product#product" },
  { label: "Live Floor & Holds", href: "/product#capabilities" },
  { label: "Revenue Analytics", href: "/product#capabilities" },
  { label: "Guest CRM & Loyalty", href: "/product#capabilities" },
];

const GET_STARTED_LINKS: ReadonlyArray<FooterLink> = [
  { label: "Pricing Plans", href: "/pricing" },
  { label: "In-Person Venue Tour", href: "/pricing#assessment" },
  { label: "Remote SaaS Demo", href: "/pricing#assessment" },
  { label: "Common Questions", href: "/pricing#faq" },
];

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          <div>
            <Link
              href="/"
              aria-label="BookMyZone Home"
              className="inline-block mb-4 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
            >
              <Image
                src="/assets/bookmyzone-logo.png"
                alt="BookMyZone"
                width={599}
                height={94}
                className="h-6 w-[153px] block"
              />
            </Link>
            <p className="max-w-[340px] font-normal text-[13px] leading-5 text-[#475569] mb-4">
              Virtual venue operations SaaS for gaming cafes, game zones, pool
              halls, and box cricket turfs.
            </p>
            <a
              href="mailto:hello@bookmyzone.com"
              className="group inline-flex items-center gap-2 font-sans text-[13px] leading-5 font-medium text-[#0f172a] hover:text-[#008744] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <Mail
                className="size-3.5 text-[#008744] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>hello@bookmyzone.com</span>
            </a>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] mb-4">
              Pages
            </h3>
            <ul className="flex flex-col gap-3">
              {PAGES_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] hover:translate-x-0.5 transition-[color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] mb-4">
              Platform
            </h3>
            <ul className="flex flex-col gap-3">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] hover:translate-x-0.5 transition-[color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-[14px] leading-5 text-[#0f172a] mb-4">
              Get Started
            </h3>
            <ul className="flex flex-col gap-3">
              {GET_STARTED_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block font-sans text-[13px] leading-5 text-[#475569] hover:text-[#008744] hover:translate-x-0.5 transition-[color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal rule meeting both viewport ends */}
      <SectionDivider />

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] leading-4 text-[#64748b] tabular-nums">
        <p>
          © 2026 <BrandName /> · Created by{" "}
          <span className="font-semibold text-[#0f172a]">The Velnix</span>. All
          rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/pricing#faq"
            className="hover:text-[#0f172a] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            Privacy Policy
          </Link>
          <Link
            href="/pricing#faq"
            className="hover:text-[#0f172a] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            Terms of Service
          </Link>
          <Link
            href="/pricing#assessment"
            className="hover:text-[#0f172a] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            Security
          </Link>
        </div>
      </div>
    </footer>
  );
}
