"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  CalendarCheck,
  Gift,
  Monitor,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { EASE_EXPO_OUT, SPRING_PILL } from "@/lib/motion";
import {
  AnimatedCheckIcon,
  AnimatedClockIcon,
  AnimatedTrendingIcon,
} from "./AnimatedIcons";
import { AnimatedCounter, TextReveal } from "./MotionPrimitives";
import { OperatorCockpitPreview } from "./OperatorCockpitPreview";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface StoryChapter {
  index: number;
  step: string;
  shortLabel: string;
  title: string;
  description: string;
  highlight: string;
  Icon: typeof CalendarCheck;
}

const CHAPTERS: ReadonlyArray<StoryChapter> = [
  {
    index: 0,
    step: "01",
    shortLabel: "Bookings",
    title: "Unified bookings without clashes",
    description:
      "Online reservations and front-desk walk-ins share one live clock so two guests never claim the same bay, table, or turf.",
    highlight: "Click any queue row or check in the walk-in guest.",
    Icon: CalendarCheck,
  },
  {
    index: 1,
    step: "02",
    shortLabel: "Live Floor",
    title: "Real-time floor & maintenance holds",
    description:
      "Inspect active timers across PCs, pool tables, and box cricket turfs, extend sessions by 30m, or place an under-repair unit on hold.",
    highlight: "Filter by zone, click +30m, or toggle maintenance.",
    Icon: Monitor,
  },
  {
    index: 2,
    step: "03",
    shortLabel: "Revenue",
    title: "Shift & peak-hour revenue clarity",
    description:
      "See live shift totals, hourly occupancy curves, and revenue contribution per zone without reconciling messy spreadsheets at close.",
    highlight: "Switch Today / 7 Days or inspect any chart bar.",
    Icon: TrendingUp,
  },
  {
    index: 3,
    step: "04",
    shortLabel: "Loyalty",
    title: "Guest CRM & automatic loyalty",
    description:
      "Every paid session builds a unified player profile with wallet credits, visit history, and instant tier rewards at checkout.",
    highlight: "Select a player to inspect credits and redeem rewards.",
    Icon: Award,
  },
];

interface BookingSlot {
  id: string;
  time: string;
  unit: string;
  guest: string;
  channel: string;
  status: "Seated" | "Confirmed" | "Waiting";
}

const INITIAL_SLOTS: ReadonlyArray<BookingSlot> = [
  {
    id: "b1",
    time: "18:00",
    unit: "PC-01 · RTX Rig",
    guest: "Arjun M.",
    channel: "Online · Prepaid",
    status: "Seated",
  },
  {
    id: "b2",
    time: "18:15",
    unit: "POOL-01 · Table 1",
    guest: "Rohan K.",
    channel: "Walk-in · Counter",
    status: "Waiting",
  },
  {
    id: "b3",
    time: "18:30",
    unit: "TURF-A · Box Cricket",
    guest: "Vikram Squad (8)",
    channel: "Online · Squad",
    status: "Confirmed",
  },
  {
    id: "b4",
    time: "19:00",
    unit: "PS5-01 · Couch Pod",
    guest: "Neha & Friends",
    channel: "Online · Loyalty",
    status: "Confirmed",
  },
  {
    id: "b5",
    time: "19:30",
    unit: "VR-02 · Arena Bay",
    guest: "Kabir S.",
    channel: "Walk-in · Prepaid",
    status: "Seated",
  },
];

function BookingsScene() {
  const [slots, setSlots] = useState<BookingSlot[]>(() => [...INITIAL_SLOTS]);

  const walkInSeated = slots.find((s) => s.id === "b2")?.status === "Seated";
  const seatedCount = slots.filter((s) => s.status === "Seated").length;
  const remainingCount = slots.length - seatedCount;

  const toggleWalkIn = () => {
    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === "b2"
          ? {
              ...slot,
              status: slot.status === "Seated" ? "Waiting" : "Seated",
            }
          : slot
      )
    );
  };

  const toggleRow = (id: string) => {
    setSlots((prev) =>
      prev.map((slot) => {
        if (slot.id !== id) return slot;
        const original = INITIAL_SLOTS.find((s) => s.id === id);
        if (slot.status === "Seated") {
          return {
            ...slot,
            status:
              original && original.status !== "Seated"
                ? original.status
                : "Confirmed",
          };
        }
        return { ...slot, status: "Seated" };
      })
    );
  };

  return (
    <div className="h-full w-full bg-[#0f172a] text-[#f8fafc] flex flex-col justify-between overflow-hidden [contain:layout_style]">
      <div className="h-12 px-4 border-b border-[var(--border-dark-subtle)] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <AnimatedClockIcon
            active={walkInSeated}
            className="size-4 text-[#34d399]"
          />
          <span className="font-display font-semibold text-[13px] sm:text-[14px] leading-5 text-white whitespace-nowrap">
            Evening live queue
          </span>
        </div>

        <button
          type="button"
          onClick={toggleWalkIn}
          className={`w-[152px] h-8 shrink-0 rounded-lg text-[12px] leading-4 font-medium border inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-[0.97] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            walkInSeated
              ? "bg-white/10 hover:bg-white/15 border-white/20 text-white"
              : "bg-[#008744] hover:bg-[#007339] border-[var(--border-accent)] text-white"
          }`}
        >
          {walkInSeated ? (
            <AnimatedCheckIcon active className="size-3.5" />
          ) : (
            <UserPlus className="size-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>{walkInSeated ? "Reset walk-in" : "Check in walk-in"}</span>
        </button>
      </div>

      <div className="flex-1 p-3.5 sm:p-4 flex flex-col gap-2.5 overflow-hidden">
        {slots.map((slot) => {
          const isSeated = slot.status === "Seated";
          const badgeStyle = isSeated
            ? "bg-[#008744]/20 border-[#008744]/40 text-[#34d399]"
            : slot.status === "Waiting"
              ? "bg-[#f59e0b]/15 border-[#f59e0b]/40 text-[#fbbf24]"
              : "bg-white/5 border-white/15 text-[#cbd5e1]";

          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => toggleRow(slot.id)}
              className="h-[60px] w-full text-left px-3.5 rounded-lg border border-white/10 hover:border-white/25 bg-[#111c30] flex items-center justify-between gap-3 shrink-0 cursor-pointer active:scale-[0.99] transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[12px] leading-4 text-[#94a3b8] tabular-nums shrink-0">
                  {slot.time}
                </span>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-[13px] leading-4 text-white truncate">
                    {slot.unit}
                  </p>
                  <p className="font-sans text-[11px] leading-4 text-[#94a3b8] truncate">
                    {slot.guest} · {slot.channel}
                  </p>
                </div>
              </div>

              <span
                className={`w-[96px] py-1 rounded-md border inline-flex items-center justify-center gap-1 font-sans font-medium text-[11px] leading-4 shrink-0 transition-colors duration-200 ${badgeStyle}`}
              >
                {isSeated && <AnimatedCheckIcon active className="size-3" />}
                <span>{slot.status}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="h-14 px-4 border-t border-[var(--border-dark-subtle)] bg-[#0b1120] flex items-center justify-between gap-3 text-[12px] leading-4 text-[#94a3b8] tabular-nums shrink-0">
        <span>0 double-bookings detected</span>
        <span className="text-[#e2e8f0] font-medium">
          {seatedCount} seated · {remainingCount} queued
        </span>
      </div>
    </div>
  );
}

const REVENUE_DATA = {
  today: {
    total: 1480,
    occupancy: 84,
    avgTicket: 28.5,
    bars: [
      { label: "12p", ratio: 0.36, revenue: "$135", load: "36%" },
      { label: "2p", ratio: 0.48, revenue: "$175", load: "48%" },
      { label: "4p", ratio: 0.62, revenue: "$210", load: "62%" },
      { label: "6p", ratio: 0.88, revenue: "$280", load: "88%" },
      { label: "8p", ratio: 1.0, revenue: "$320", load: "96%" },
      { label: "10p", ratio: 0.92, revenue: "$240", load: "92%" },
      { label: "12a", ratio: 0.58, revenue: "$120", load: "58%" },
    ],
    zones: [
      { name: "Gaming Bays", value: "$740" },
      { name: "Pool Tables", value: "$310" },
      { name: "Box Cricket", value: "$430" },
    ],
  },
  week: {
    total: 9840,
    occupancy: 79,
    avgTicket: 31.2,
    bars: [
      { label: "Mon", ratio: 0.52, revenue: "$960", load: "52%" },
      { label: "Tue", ratio: 0.58, revenue: "$1,040", load: "58%" },
      { label: "Wed", ratio: 0.68, revenue: "$1,210", load: "68%" },
      { label: "Thu", ratio: 0.74, revenue: "$1,320", load: "74%" },
      { label: "Fri", ratio: 0.95, revenue: "$1,790", load: "95%" },
      { label: "Sat", ratio: 1.0, revenue: "$1,880", load: "98%" },
      { label: "Sun", ratio: 0.9, revenue: "$1,640", load: "90%" },
    ],
    zones: [
      { name: "Gaming Bays", value: "$4,820" },
      { name: "Pool Tables", value: "$2,110" },
      { name: "Box Cricket", value: "$2,910" },
    ],
  },
} as const;

function RevenueScene({ isActive }: { isActive: boolean }) {
  const [range, setRange] = useState<"today" | "week">("today");
  const [selectedBarIdx, setSelectedBarIdx] = useState<number>(4);
  const dataset = REVENUE_DATA[range];
  const activeBar = dataset.bars[selectedBarIdx] ?? dataset.bars[4];

  return (
    <div className="h-full w-full bg-[#0f172a] text-[#f8fafc] flex flex-col justify-between overflow-hidden [contain:layout_style]">
      <div className="h-12 px-4 border-b border-[var(--border-dark-subtle)] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <AnimatedTrendingIcon
            active={isActive}
            className="size-4 text-[#34d399]"
          />
          <span className="font-display font-semibold text-[13px] sm:text-[14px] leading-5 text-white whitespace-nowrap">
            Shift &amp; zone revenue
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0" role="tablist">
          {(["today", "week"] as const).map((key) => {
            const active = range === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setRange(key)}
                className={`relative w-[78px] py-1 rounded-md text-[12px] leading-4 font-medium text-center cursor-pointer transition-colors duration-150 ${
                  active ? "text-white" : "text-[#94a3b8] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="revenue-range-pill"
                    transition={SPRING_PILL}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-white/10 border border-white/15"
                  />
                )}
                <span className="relative z-10">
                  {key === "today" ? "Today" : "7 Days"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 p-3.5 sm:p-4 flex flex-col justify-between gap-3 overflow-hidden">
        <div className="grid grid-cols-3 gap-2.5 shrink-0">
          <div className="h-[74px] rounded-lg border border-white/10 bg-[#111c30] p-3 flex flex-col justify-between">
            <span className="text-[11px] leading-4 text-[#94a3b8] truncate">
              Gross revenue
            </span>
            <span className="font-display font-semibold text-[18px] leading-6 text-white">
              <AnimatedCounter value={dataset.total} prefix="$" />
            </span>
          </div>
          <div className="h-[74px] rounded-lg border border-white/10 bg-[#111c30] p-3 flex flex-col justify-between">
            <span className="text-[11px] leading-4 text-[#94a3b8] truncate">
              Peak occupancy
            </span>
            <span className="font-display font-semibold text-[18px] leading-6 text-[#34d399]">
              <AnimatedCounter value={dataset.occupancy} suffix="%" />
            </span>
          </div>
          <div className="h-[74px] rounded-lg border border-white/10 bg-[#111c30] p-3 flex flex-col justify-between">
            <span className="text-[11px] leading-4 text-[#94a3b8] truncate">
              Avg ticket
            </span>
            <span className="font-display font-semibold text-[18px] leading-6 text-white">
              <AnimatedCounter
                value={dataset.avgTicket}
                prefix="$"
                decimals={2}
              />
            </span>
          </div>
        </div>

        {/* Peak utilization chart — curved expo-out scaleY + clickable bars (0 CLS) */}
        <div className="flex-1 min-h-0 rounded-lg border border-white/10 bg-[#111c30] p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] leading-4 text-[#94a3b8] tabular-nums">
            <span>Utilization curve</span>
            <span className="text-[#e2e8f0] font-medium">
              {activeBar.label} · {activeBar.load} load · {activeBar.revenue}
            </span>
          </div>

          <div className="flex-1 pt-3 grid grid-cols-7 gap-2.5 items-end">
            {dataset.bars.map((bar, idx) => {
              const selected = idx === selectedBarIdx;
              return (
                <button
                  key={bar.label}
                  type="button"
                  onClick={() => setSelectedBarIdx(idx)}
                  onMouseEnter={() => setSelectedBarIdx(idx)}
                  aria-label={`${bar.label}: ${bar.load} occupancy, ${bar.revenue}`}
                  className="h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer group focus-visible:outline-none"
                >
                  <div className="w-full flex-1 bg-white/5 rounded-md overflow-hidden flex items-end">
                    <motion.div
                      className={`w-full h-full origin-bottom transition-colors duration-200 ${
                        selected
                          ? "bg-[#34d399]"
                          : "bg-[#008744] group-hover:bg-[#10b981]"
                      }`}
                      initial={false}
                      animate={{ scaleY: isActive ? bar.ratio : 0.15 }}
                      transition={{
                        duration: 0.58,
                        delay: idx * 0.035,
                        ease: EASE_EXPO_OUT,
                      }}
                    />
                  </div>
                  <span
                    className={`font-mono text-[10px] leading-3 tabular-nums transition-colors duration-150 ${
                      selected ? "text-white font-semibold" : "text-[#94a3b8]"
                    }`}
                  >
                    {bar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 shrink-0">
          {dataset.zones.map((zone) => (
            <div
              key={zone.name}
              className="h-[52px] rounded-lg border border-white/10 bg-[#0b1120] px-3 flex flex-col justify-center"
            >
              <span className="text-[10px] leading-3 text-[#94a3b8] truncate">
                {zone.name}
              </span>
              <span className="font-display font-semibold text-[13px] leading-5 text-white tabular-nums">
                {zone.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface LoyaltyMember {
  id: string;
  name: string;
  tier: string;
  visits: number;
  points: number;
  wallet: string;
  progress: number;
  favorite: string;
}

const LOYALTY_MEMBERS: ReadonlyArray<LoyaltyMember> = [
  {
    id: "m1",
    name: "Aarav Patel",
    tier: "Gold Tier",
    visits: 28,
    points: 1240,
    wallet: "$64.00",
    progress: 0.82,
    favorite: "RTX PC Row · Fri 8 PM",
  },
  {
    id: "m2",
    name: "Maya Chen",
    tier: "VIP Squad",
    visits: 41,
    points: 2150,
    wallet: "$118.00",
    progress: 0.94,
    favorite: "Box Cricket Turf-A",
  },
  {
    id: "m3",
    name: "Lucas Silva",
    tier: "Silver Tier",
    visits: 12,
    points: 680,
    wallet: "$25.00",
    progress: 0.56,
    favorite: "Pool Table 01 · Snooker",
  },
];

function LoyaltyScene() {
  const [selectedMemberId, setSelectedMemberId] = useState<string>("m1");
  const [redeemedMap, setRedeemedMap] = useState<Record<string, boolean>>({});

  const member =
    LOYALTY_MEMBERS.find((m) => m.id === selectedMemberId) ??
    LOYALTY_MEMBERS[0];
  const isRedeemed = Boolean(redeemedMap[member.id]);
  const displayPoints = isRedeemed ? member.points - 500 : member.points;

  return (
    <div className="h-full w-full bg-[#0f172a] text-[#f8fafc] flex flex-col justify-between overflow-hidden [contain:layout_style]">
      <div className="h-12 px-4 border-b border-[var(--border-dark-subtle)] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Users className="size-4 text-[#34d399] shrink-0" aria-hidden="true" />
          <span className="font-display font-semibold text-[13px] sm:text-[14px] leading-5 text-white whitespace-nowrap">
            Guest CRM &amp; loyalty
          </span>
        </div>
        <span className="text-[12px] leading-4 text-[#94a3b8] tabular-nums whitespace-nowrap">
          3 active profiles
        </span>
      </div>

      <div className="flex-1 p-3.5 sm:p-4 flex flex-col sm:grid sm:grid-cols-[176px_1fr] gap-3 overflow-hidden">
        <div className="grid grid-cols-3 sm:flex sm:flex-col gap-2 shrink-0">
          {LOYALTY_MEMBERS.map((item) => {
            const active = item.id === member.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMemberId(item.id)}
                className={`relative h-[56px] sm:h-[68px] px-3 rounded-lg border text-left cursor-pointer transition-colors duration-150 ${
                  active
                    ? "border-[var(--border-accent)] bg-[#162235]"
                    : "bg-[#111c30] border-white/10 hover:border-white/25"
                }`}
              >
                <p className="relative z-10 font-display font-semibold text-[12px] sm:text-[13px] leading-4 text-white truncate">
                  {item.name}
                </p>
                <p className="relative z-10 font-sans text-[11px] leading-4 text-[#94a3b8] truncate mt-0.5">
                  {item.tier}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex-1 rounded-lg border border-white/10 bg-[#111c30] p-4 flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="min-w-0">
                <h4 className="font-display font-semibold text-[16px] leading-6 text-white truncate">
                  {member.name}
                </h4>
                <p className="font-sans text-[12px] leading-4 text-[#94a3b8] truncate">
                  Preferred: {member.favorite}
                </p>
              </div>
              <span className="font-mono font-semibold text-[11px] leading-4 tracking-[0.06em] uppercase text-[#34d399] whitespace-nowrap shrink-0">
                {member.tier}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-4">
              <div className="rounded-lg border border-white/10 bg-[#0b1120] p-2.5">
                <span className="block text-[10px] leading-3 text-[#94a3b8]">
                  Visits
                </span>
                <span className="font-display font-semibold text-[15px] leading-6 text-white tabular-nums">
                  <AnimatedCounter value={member.visits} />
                </span>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#0b1120] p-2.5">
                <span className="block text-[10px] leading-3 text-[#94a3b8]">
                  Points
                </span>
                <span className="font-display font-semibold text-[15px] leading-6 text-[#34d399] tabular-nums">
                  <AnimatedCounter value={displayPoints} />
                </span>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#0b1120] p-2.5">
                <span className="block text-[10px] leading-3 text-[#94a3b8]">
                  Wallet
                </span>
                <span className="font-display font-semibold text-[15px] leading-6 text-white tabular-nums">
                  {member.wallet}
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] leading-4 text-[#94a3b8] mb-1.5 tabular-nums">
                <span>Next free hour reward</span>
                <span>{isRedeemed ? "Claimed" : "Ready"}</span>
              </div>
              <div className="h-2 w-full rounded-md bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full w-full bg-[#008744] origin-left"
                  initial={false}
                  animate={{ scaleX: isRedeemed ? 0.35 : member.progress }}
                  transition={{ duration: 0.55, ease: EASE_EXPO_OUT }}
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <span className="text-[11px] leading-4 text-[#94a3b8] truncate">
              Auto-credited on every checkout
            </span>
            <button
              type="button"
              onClick={() =>
                setRedeemedMap((prev) => ({
                  ...prev,
                  [member.id]: !prev[member.id],
                }))
              }
              className={`w-[152px] h-8 shrink-0 rounded-lg border text-[12px] leading-4 font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-[0.97] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isRedeemed
                  ? "bg-white/10 hover:bg-white/15 border-white/20 text-white"
                  : "bg-[#008744] hover:bg-[#007339] border-[var(--border-accent)] text-white"
              }`}
            >
              <Gift className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{isRedeemed ? "Reward applied" : "Redeem 500 pts"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScrollytellingShowcase() {
  const { scrollTo } = useSmoothScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const suppressTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1024) return;
        if (isProgrammaticScrollRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(
              entry.target.getAttribute("data-chapter-index") ?? "0"
            );
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: 0.1,
      }
    );

    for (const el of chapterRefs.current) {
      if (el) observer.observe(el);
    }

    return () => {
      observer.disconnect();
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  const handleSelectChapter = (idx: number, scrollToCard = false) => {
    isProgrammaticScrollRef.current = true;
    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
    }
    suppressTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 950);

    setActiveIndex(idx);
    if (scrollToCard && window.innerWidth >= 1024) {
      const target = chapterRefs.current[idx];
      if (target) {
        const centeredOffset = -Math.max(
          80,
          Math.round((window.innerHeight - target.offsetHeight) / 2)
        );
        scrollTo(target, { offset: centeredOffset, duration: 0.85 });
      }
    }
  };

  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <section
      id="product"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-white"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="max-w-[640px] mb-10 lg:mb-14">
          <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-3">
            01 — PRODUCT WALKTHROUGH
          </p>

          <TextReveal
            as="h2"
            text="Follow one shift from open to close."
            className="font-display font-semibold text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#0f172a] mb-3"
          />

          <p className="font-sans font-normal text-[15px] lg:text-[16px] leading-6 text-[#475569]">
            Scroll through four focused modules—or select any chapter to inspect
            the live interface.
          </p>
        </div>

        {/* Mobile (< lg) focused chapter switcher + locked-height narrative card */}
        <div className="lg:hidden mb-6">
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4"
            role="tablist"
            aria-label="Product walkthrough chapters"
          >
            {CHAPTERS.map((chapter) => {
              const active = chapter.index === activeIndex;
              const Icon = chapter.Icon;
              return (
                <button
                  key={chapter.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(chapter.index)}
                  className={`relative h-10 px-3 rounded-lg border text-[13px] leading-4 font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                    active
                      ? "border-[var(--border-accent)] text-[#008744] bg-[#ecfdf5]"
                      : "bg-[#f8fafc] border-[var(--border-subtle)] text-[#475569]"
                  }`}
                >
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{chapter.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="h-[132px] sm:h-[112px] border-l-2 border-[#008744] pl-4 flex flex-col justify-center overflow-hidden [contain:layout_style]">
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#008744] tabular-nums shrink-0">
                {activeChapter.step} —
              </span>
              <h3 className="font-display font-semibold text-[18px] leading-6 text-[#0f172a] truncate">
                {activeChapter.title}
              </h3>
            </div>
            <p className="font-sans text-[14px] leading-6 text-[#475569] line-clamp-3">
              {activeChapter.description}
            </p>
          </div>
        </div>

        {/* Desktop scrollytelling split + sticky locked-height stage */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          {/* Desktop Left Column: 4 generously spaced text-only story chapters */}
          <div className="hidden lg:flex flex-col gap-10">
            {CHAPTERS.map((chapter) => {
              const active = chapter.index === activeIndex;
              const Icon = chapter.Icon;
              return (
                <article
                  key={chapter.step}
                  ref={(el) => {
                    chapterRefs.current[chapter.index] = el;
                  }}
                  data-chapter-index={chapter.index}
                  className="lg:min-h-[48vh] flex flex-col justify-center"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(chapter.index, true)}
                    className={`group w-full text-left border-l-2 pl-6 py-2 cursor-pointer transition-[opacity,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#008744] ${
                      active
                        ? "opacity-100 border-[#008744]"
                        : "opacity-35 hover:opacity-75 border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <Icon
                        className="size-4 text-[#008744] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono font-semibold text-[11px] leading-4 tracking-[0.12em] uppercase text-[#008744] tabular-nums">
                        {chapter.step} / 04
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-[24px] leading-8 tracking-[-0.015em] text-[#0f172a] mb-2.5">
                      {chapter.title}
                    </h3>

                    <p className="font-sans text-[15px] leading-7 text-[#475569] mb-3">
                      {chapter.description}
                    </p>

                    <p className="font-sans text-[13px] leading-5 font-medium text-[#008744]">
                      {chapter.highlight}
                    </p>
                  </button>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky, strictly locked-height interactive software stage */}
          <div className="lg:sticky lg:top-28">
            <div className="h-[490px] lg:h-[520px] xl:h-[540px] w-full rounded-xl border border-[var(--border-dark-subtle)] bg-[#0f172a] shadow-[0_16px_40px_rgba(15,23,42,0.12)] overflow-hidden flex flex-col [contain:layout_style]">
              {/* Top stage chapter tabs */}
              <div className="h-12 px-3 sm:px-4 border-b border-[var(--border-dark-subtle)] bg-[#0b1120] flex items-center justify-between gap-2 shrink-0">
                <div
                  className="flex items-center gap-1 overflow-x-auto"
                  role="tablist"
                  aria-label="Software preview modules"
                >
                  {CHAPTERS.map((chapter) => {
                    const active = chapter.index === activeIndex;
                    const Icon = chapter.Icon;
                    return (
                      <button
                        key={chapter.step}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectChapter(chapter.index, true)}
                        className={`relative px-2.5 py-1 rounded-md text-[12px] leading-4 font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 ${
                          active
                            ? "text-white"
                            : "text-[#94a3b8] hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="stage-chapter-pill"
                            transition={SPRING_PILL}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-md bg-white/10 border border-white/15"
                          />
                        )}
                        <Icon
                          className="relative z-10 size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="relative z-10">
                          {chapter.step} · {chapter.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <span className="hidden xl:inline-flex items-center gap-1.5 font-mono text-[10px] leading-4 tracking-[0.14em] uppercase text-[#94a3b8] whitespace-nowrap shrink-0">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-sm bg-[#34d399]"
                  />
                  LIVE
                </span>
              </div>

              {/* Pre-mounted GPU-composited scene layers with curved expo-out transitions (0 CLS) */}
              <div className="relative flex-1 overflow-hidden">
                <div
                  aria-hidden={activeIndex !== 0}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    activeIndex === 0
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-2.5 pointer-events-none"
                  }`}
                >
                  <BookingsScene />
                </div>

                <div
                  aria-hidden={activeIndex !== 1}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    activeIndex === 1
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-2.5 pointer-events-none"
                  }`}
                >
                  <OperatorCockpitPreview embedded />
                </div>

                <div
                  aria-hidden={activeIndex !== 2}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    activeIndex === 2
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-2.5 pointer-events-none"
                  }`}
                >
                  <RevenueScene isActive={activeIndex === 2} />
                </div>

                <div
                  aria-hidden={activeIndex !== 3}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    activeIndex === 3
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-2.5 pointer-events-none"
                  }`}
                >
                  <LoyaltyScene />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
