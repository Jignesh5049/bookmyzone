"use client";

import { useState } from "react";
import { CircleDot } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_EXPO_OUT, SPRING_PILL } from "@/lib/motion";
import {
  AnimatedCheckIcon,
  AnimatedGamepadIcon,
  AnimatedHeadsetIcon,
  AnimatedTrophyIcon,
} from "./AnimatedIcons";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { TextReveal } from "./MotionPrimitives";

interface VenueFormat {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  configLine: string;
  imageSrc: string;
  imageAlt: string;
  imageLabel: string;
  bullets: ReadonlyArray<string>;
}

const VENUE_FORMATS: ReadonlyArray<VenueFormat> = [
  {
    id: "cafes",
    tabLabel: "Gaming Cafes",
    title: "PC Gaming Cafes & Esports Labs",
    summary:
      "Manage high-refresh PC rows, VIP bootcamp rooms, and per-hour walk-in or prepaid sessions from one shared counter.",
    configLine: "Typical setup: 20–80 PCs · Mixed hourly & day-pass tiers",
    imageSrc: "/images/venue-gaming-cafe.jpg",
    imageAlt:
      "Minimalist esports PC cafe row with aligned monitors and warm architectural track lighting",
    imageLabel: "Gaming Cafe Format",
    bullets: [
      "Assign walk-ins and online reservations to exact PC numbers",
      "Extend active sessions by 30m or 1h in a single tap",
      "Place under-maintenance rigs on instant booking hold",
      "Credit loyalty points automatically on every checkout",
    ],
  },
  {
    id: "vr-zones",
    tabLabel: "Game Zones & VR",
    title: "Game Zones, Console Lounges & VR",
    summary:
      "Run VR arenas, PS5 couch pods, and arcade zones with conflict-free time blocks and unified snack or add-on tabs.",
    configLine: "Typical setup: 6–25 booths & bays · Group & party billing",
    imageSrc: "/images/venue-vr-zone.jpg",
    imageAlt:
      "Contemporary VR and console game zone lounge with glass-partitioned booths",
    imageLabel: "Game Zone & VR Format",
    bullets: [
      "Split group bills or attach controller & snack add-ons cleanly",
      "Enforce automatic clean-up buffers between VR sessions",
      "Track peak-hour occupancy across consoles and simulator rigs",
      "Accept mobile QR check-ins without counter bottlenecks",
    ],
  },
  {
    id: "pool",
    tabLabel: "Pool & Snooker",
    title: "Pool, Billiards & Snooker Halls",
    summary:
      "Track per-minute or per-frame table timers alongside cue rentals, league bookings, and member wallet balances.",
    configLine: "Typical setup: 4–24 tables · Peak evening & member rates",
    imageSrc: "/images/venue-pool-cricket.jpg",
    imageAlt:
      "Modern indoor sports venue with tournament pool tables and enclosed turf court",
    imageLabel: "Pool & Snooker Format",
    bullets: [
      "Run open-ended walk-in timers or fixed prepaid online slots",
      "Switch guests between tables without losing accrued tab items",
      "Flag cloth or lighting upkeep immediately as maintenance hold",
      "View nightly shift revenue split by table category",
    ],
  },
  {
    id: "cricket",
    tabLabel: "Box Cricket & Turfs",
    title: "Box Cricket Turfs & Indoor Courts",
    summary:
      "Coordinate squad bookings, hourly floodlight pricing, equipment rentals, and recurring league nights cleanly.",
    configLine: "Typical setup: 1–8 turf courts · Squad & tournament slots",
    imageSrc: "/images/story-apex-arena.jpg",
    imageAlt:
      "Indoor box cricket turf pitch with black steel framing and spectator lounge",
    imageLabel: "Box Cricket Turf Format",
    bullets: [
      "Prevent double-bookings between walk-in squads and web slots",
      "Apply distinct weekday daytime vs weekend floodlight rates",
      "Schedule recurring turf care windows as maintenance blocks",
      "Build repeat squad profiles with prepaid wallet credits",
    ],
  },
];

export function VenueFormatsExplorer() {
  const [activeId, setActiveId] = useState<string>(VENUE_FORMATS[0].id);
  const active =
    VENUE_FORMATS.find((item) => item.id === activeId) ?? VENUE_FORMATS[0];

  const getTabIcon = (id: string) => {
    switch (id) {
      case "cafes":
        return AnimatedGamepadIcon;
      case "vr-zones":
        return AnimatedHeadsetIcon;
      case "pool":
        return CircleDot;
      default:
        return AnimatedTrophyIcon;
    }
  };

  return (
    <section className="bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[580px]">
            <TextReveal
              as="h2"
              text="Tailored rules for every zone you operate"
              className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a]"
            />
          </div>

          <div
            className="flex items-center gap-1.5 flex-wrap shrink-0"
            role="tablist"
            aria-label="Select venue format"
          >
            {VENUE_FORMATS.map((item) => {
              const selected = item.id === active.id;
              const Icon = getTabIcon(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`group relative h-9 px-3.5 rounded-lg border text-[13px] leading-4 font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 ${
                    selected
                      ? "border-transparent text-[#008744]"
                      : "bg-white border-[var(--border-subtle)] text-[#475569] hover:text-[#0f172a] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="venue-format-pill"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent)]"
                    />
                  )}
                  <Icon
                    className="relative z-10 size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Locked-height format explorer prevents layout shift across format switches */}
        <article className="rounded-xl border border-[var(--border-subtle)] bg-[#f8fafc] overflow-hidden grid grid-cols-1 lg:grid-cols-[440px_1fr] [contain:layout_style]">
          <div className="border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
            <ImagePlaceholder
              key={active.id}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-[380px]"
              framed={false}
              src={active.imageSrc}
              alt={active.imageAlt}
              label={active.imageLabel}
              dimensions="1200 × 750 px"
            />
          </div>

          <div className="p-6 sm:p-8 lg:p-10 h-[360px] sm:h-[340px] lg:h-[380px] overflow-hidden relative bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: EASE_EXPO_OUT }}
                className="h-full flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono font-medium text-[11px] leading-4 tracking-[0.06em] uppercase text-[#008744] mb-2">
                    {active.configLine}
                  </p>
                  <h3 className="font-display font-semibold text-[22px] sm:text-[24px] leading-8 text-[#0f172a] mb-2.5">
                    {active.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-6 text-[#475569]">
                    {active.summary}
                  </p>
                </div>

                <ul className="pt-5 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {active.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <AnimatedCheckIcon
                        active
                        className="size-4 text-[#008744] mt-0.5"
                      />
                      <span className="font-sans text-[13px] leading-5 text-[#334155]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </article>
      </div>
    </section>
  );
}
