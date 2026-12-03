"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_EXPO_OUT, SPRING_PILL } from "@/lib/motion";
import {
  AnimatedArrowRight,
  AnimatedCalendarIcon,
  AnimatedMenuIcon,
} from "./AnimatedIcons";
import { AssessmentModal } from "./AssessmentModal";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { label: "Product", href: "/#product", sectionId: "product" },
  { label: "Venues", href: "/#venues", sectionId: "venues" },
  { label: "Stories", href: "/#stories", sectionId: "stories" },
  { label: "Pricing & Demo", href: "/#assessment", sectionId: "assessment" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();
  const [activeAnchor, setActiveAnchor] = useState<string>("/#product");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrolled = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 16;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };

    updateScrolled();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  // Live Scroll-Spy on the homepage so active nav underline tracks viewport section
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = NAV_ITEMS.filter((item) => item.sectionId)
      .map((item) => ({
        href: item.href,
        el: document.getElementById(item.sectionId!),
      }))
      .filter((entry): entry is { href: string; el: HTMLElement } =>
        Boolean(entry.el)
      );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.el === entry.target);
            if (match) {
              setActiveAnchor(match.href);
            }
          }
        }
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: 0.05,
      }
    );

    for (const s of sections) {
      observer.observe(s.el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  const isNavItemActive = (href: string) => {
    if (pathname === "/about") {
      return href === "/about";
    }
    if (pathname === "/") {
      return activeAnchor === href;
    }
    return false;
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("/#")) {
      setActiveAnchor(href);
      if (pathname === "/") {
        const id = href.slice(2);
        const target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          scrollTo(target, { offset: -80, duration: 1.15 });
          window.history.pushState(null, "", `#${id}`);
        }
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[72px] lg:h-20 w-full border-b border-[var(--border-subtle)] transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "bg-white/88 backdrop-blur-xl shadow-[0_6px_28px_rgba(15,23,42,0.06)]"
            : "bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-4 md:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="BookMyZone Home"
            onClick={() => setActiveAnchor("/#product")}
            className="flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
          >
            <Image
              src="/assets/bookmyzone-logo.png"
              alt="BookMyZone"
              width={599}
              height={94}
              priority
              className="h-5 w-[127px] xl:h-6 xl:w-[153px] block"
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.href);
              const isHovered = hoveredHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative px-3.5 py-2 font-sans text-[14px] leading-5 font-medium whitespace-nowrap rounded-lg transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744] ${
                    isActive
                      ? "text-[#008744]"
                      : "text-[#475569] hover:text-[#0f172a]"
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-[#f8fafc] border border-[var(--border-subtle)] -z-10"
                    />
                  )}

                  <span className="relative z-10">{item.label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                      className="absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-md bg-[#008744]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setTourModalOpen(true)}
              className="group h-10 px-4 xl:px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap cursor-pointer transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
            >
              <AnimatedCalendarIcon className="size-4" />
              <span>Book an On-Site Tour</span>
              <AnimatedArrowRight className="size-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden size-10 rounded-lg border border-[var(--border-subtle)] bg-white flex items-center justify-center text-[#0f172a] cursor-pointer hover:bg-[#f8fafc] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
          >
            <AnimatedMenuIcon open={mobileMenuOpen} />
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_EXPO_OUT }}
              className="lg:hidden absolute top-full inset-x-0 bg-white/95 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-[0_12px_32px_rgba(15,23,42,0.08)] px-4 py-5"
            >
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-2 mb-5"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = isNavItemActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`font-sans text-[15px] leading-6 font-medium py-1.5 px-2 rounded-lg transition-colors duration-150 ${
                        isActive
                          ? "text-[#008744] bg-[#f8fafc]"
                          : "text-[#334155] hover:text-[#0f172a]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTourModalOpen(true);
                  }}
                  className="group h-11 px-5 rounded-lg bg-[#008744] hover:bg-[#007339] border border-[var(--border-accent)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] cursor-pointer transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <AnimatedCalendarIcon className="size-4" />
                  <span>Book an On-Site Tour</span>
                  <AnimatedArrowRight className="size-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {tourModalOpen && (
          <AssessmentModal
            initialType="in-person"
            onClose={() => setTourModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
