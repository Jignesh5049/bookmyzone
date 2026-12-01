"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AssessmentModal } from "./AssessmentModal";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/#product" },
  { label: "Pricing", href: "/#assessment" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeAnchor, setActiveAnchor] = useState<string>("/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);

  const isNavItemActive = (href: string) => {
    if (pathname === "/about") {
      return href === "/about";
    }
    if (pathname === "/") {
      return activeAnchor === href;
    }
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[72px] lg:h-20 w-full bg-white/95 backdrop-blur-md border-b border-[#e2e8f0]">
        <div className="max-w-[1280px] mx-auto h-full px-4 md:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="BookMyZone Home"
            onClick={() => setActiveAnchor("/")}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
          >
            <img
              src="/assets/bookmyzone-logo.png"
              alt="BookMyZone"
              className="h-5 xl:h-6 w-auto block"
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    if (item.href === "/" || item.href.startsWith("/#")) {
                      setActiveAnchor(item.href);
                    }
                  }}
                  className={`font-sans text-[14px] leading-5 font-medium whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744] ${
                    isActive
                      ? "text-[#008744]"
                      : "text-[#475569] hover:text-[#0f172a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setTourModalOpen(true)}
              className="h-10 px-4 xl:px-5 bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[#008744] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap cursor-pointer transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
            >
              <img
                src="/assets/pricing-calendar.svg"
                alt=""
                className="w-[14px] h-[15px] shrink-0"
              />
              <span>Book an On-Site Tour</span>
              <img
                src="/assets/pricing-arrow-right.svg"
                alt=""
                className="size-3 shrink-0"
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden size-10 border border-[#e2e8f0] bg-white flex items-center justify-center text-[#0f172a] cursor-pointer hover:bg-[#f8fafc] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
          >
            {mobileMenuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-[18px]"
              >
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-[18px]"
              >
                <path
                  d="M3 5.5H17M3 10H17M3 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#e2e8f0] shadow-[0_8px_24px_rgba(15,23,42,0.08)] px-4 py-5">
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-3 mb-5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      if (item.href === "/" || item.href.startsWith("/#")) {
                        setActiveAnchor(item.href);
                      }
                      setMobileMenuOpen(false);
                    }}
                    className={`font-sans text-[15px] leading-6 font-medium py-1 ${
                      isActive ? "text-[#008744]" : "text-[#334155]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#f1f5f9] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTourModalOpen(true);
                }}
                className="h-11 px-5 bg-[#008744] hover:bg-[#007339] border border-[#008744] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] cursor-pointer transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <img
                  src="/assets/pricing-calendar.svg"
                  alt=""
                  className="w-[14px] h-[15px] shrink-0"
                />
                <span>Book an On-Site Tour</span>
                <img
                  src="/assets/pricing-arrow-right.svg"
                  alt=""
                  className="size-3 shrink-0"
                />
              </button>
            </div>
          </div>
        )}
      </header>

      {tourModalOpen && (
        <AssessmentModal
          initialType="in-person"
          onClose={() => setTourModalOpen(false)}
        />
      )}
    </>
  );
}
