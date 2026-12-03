"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Video } from "lucide-react";
import { EASE_EXPO_OUT, SPRING_PILL } from "@/lib/motion";
import { AnimatedCalendarIcon, AnimatedMenuIcon } from "./AnimatedIcons";
import { AssessmentModal, type AssessmentType } from "./AssessmentModal";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/product" },
  { label: "Venues", href: "/venues" },
  { label: "Stories", href: "/stories" },
  { label: "Pricing & Demo", href: "/pricing" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const { stop, start } = useSmoothScroll();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalType, setModalType] = useState<AssessmentType | null>(null);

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

  useEffect(() => {
    if (!mobileMenuOpen) return;

    stop();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      start();
    };
  }, [mobileMenuOpen, stop, start]);

  const isNavItemActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const openModal = (type: AssessmentType) => {
    setMobileMenuOpen(false);
    setModalType(type);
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
            onClick={() => setMobileMenuOpen(false)}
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
                  className={`relative px-3.5 py-2 font-sans text-[14px] leading-5 whitespace-nowrap rounded-lg transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744] ${
                    isActive
                      ? "text-[#008744] font-semibold"
                      : "text-[#475569] font-medium hover:text-[#0f172a]"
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
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openModal("in-person")}
              className="group h-10 px-4 xl:px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 whitespace-nowrap cursor-pointer transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
            >
              <AnimatedCalendarIcon className="size-4" />
              <span>Book an On-Site Tour</span>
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
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_EXPO_OUT }}
            className="lg:hidden fixed inset-0 z-50 bg-white flex flex-col justify-between overflow-y-auto"
          >
            <div className="h-[72px] px-4 md:px-8 border-b border-[var(--border-subtle)] flex items-center justify-between shrink-0">
              <Link
                href="/"
                aria-label="BookMyZone Home"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744]"
              >
                <Image
                  src="/assets/bookmyzone-logo.png"
                  alt="BookMyZone"
                  width={599}
                  height={94}
                  className="h-5 w-[127px] block"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="size-10 rounded-lg border border-[var(--border-subtle)] bg-white flex items-center justify-center text-[#0f172a] cursor-pointer hover:bg-[#f8fafc] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
              >
                <AnimatedMenuIcon open={true} />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col items-center gap-3 w-full max-w-sm"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = isNavItemActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`w-full text-center font-sans text-[26px] leading-9 tracking-tight py-1.5 px-4 rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744] ${
                        isActive
                          ? "text-[#008744] font-semibold"
                          : "text-[#0f172a] font-medium hover:text-[#008744]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="px-6 pb-8 pt-5 border-t border-[var(--border-subtle)] bg-[#f8fafc] flex flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openModal("in-person")}
                className="h-12 px-5 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[15px] cursor-pointer transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <AnimatedCalendarIcon className="size-4" />
                <span>Book an On-Site Tour</span>
              </button>

              <button
                type="button"
                onClick={() => openModal("remote")}
                className="h-12 px-5 rounded-lg bg-white hover:bg-[#f1f5f9] active:scale-[0.98] border border-[var(--border-subtle)] inline-flex items-center justify-center gap-2 text-[#0f172a] font-sans font-semibold text-[15px] cursor-pointer transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <Video className="size-4 text-[#008744]" aria-hidden="true" />
                <span>Schedule Demo Call</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {modalType && (
          <AssessmentModal
            initialType={modalType}
            onClose={() => setModalType(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
