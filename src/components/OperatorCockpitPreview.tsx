"use client";

import { useState } from "react";
import { CircleDot, Gamepad2, LayoutGrid, Plus, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { SPRING_PILL } from "@/lib/motion";
import { AnimatedCheckIcon, AnimatedWrenchIcon } from "./AnimatedIcons";
import { AnimatedCounter } from "./MotionPrimitives";

type ZoneId = "all" | "gaming" | "pool" | "cricket";
type StationState = "active" | "warning" | "maintenance";

interface VenueUnit {
  id: string;
  zone: Exclude<ZoneId, "all">;
  channel: string;
  state: StationState;
  timer: string;
  revenue: number;
  defaultChannel: string;
  defaultRevenue: number;
}

const INITIAL_UNITS: ReadonlyArray<VenueUnit> = [
  {
    id: "PC-01",
    zone: "gaming",
    channel: "Online · Loyalty",
    state: "active",
    timer: "01:42:18",
    revenue: 240,
    defaultChannel: "Online · Loyalty",
    defaultRevenue: 240,
  },
  {
    id: "PC-02",
    zone: "gaming",
    channel: "Walk-in · Guest",
    state: "warning",
    timer: "00:04:51",
    revenue: 160,
    defaultChannel: "Walk-in · Guest",
    defaultRevenue: 160,
  },
  {
    id: "VR-01",
    zone: "gaming",
    channel: "Maintenance hold",
    state: "maintenance",
    timer: "Paused · Service",
    revenue: 0,
    defaultChannel: "Online · Guest",
    defaultRevenue: 320,
  },
  {
    id: "PS5-01",
    zone: "gaming",
    channel: "Walk-in · Loyalty",
    state: "active",
    timer: "02:15:04",
    revenue: 280,
    defaultChannel: "Walk-in · Loyalty",
    defaultRevenue: 280,
  },
  {
    id: "POOL-01",
    zone: "pool",
    channel: "Online · Member",
    state: "active",
    timer: "00:54:12",
    revenue: 180,
    defaultChannel: "Online · Member",
    defaultRevenue: 180,
  },
  {
    id: "POOL-02",
    zone: "pool",
    channel: "Walk-in · Guest",
    state: "active",
    timer: "01:12:00",
    revenue: 220,
    defaultChannel: "Walk-in · Guest",
    defaultRevenue: 220,
  },
  {
    id: "TURF-A",
    zone: "cricket",
    channel: "Online · Squad",
    state: "active",
    timer: "01:30:00",
    revenue: 1200,
    defaultChannel: "Online · Squad",
    defaultRevenue: 1200,
  },
  {
    id: "TURF-B",
    zone: "cricket",
    channel: "Maintenance hold",
    state: "maintenance",
    timer: "Paused · Turf care",
    revenue: 0,
    defaultChannel: "Online · Squad",
    defaultRevenue: 1100,
  },
  {
    id: "VIP-01",
    zone: "gaming",
    channel: "Online · Loyalty",
    state: "active",
    timer: "03:10:00",
    revenue: 480,
    defaultChannel: "Online · Loyalty",
    defaultRevenue: 480,
  },
];

const ZONE_FILTERS: ReadonlyArray<{
  id: ZoneId;
  label: string;
  Icon: typeof LayoutGrid;
}> = [
  { id: "all", label: "All", Icon: LayoutGrid },
  { id: "gaming", label: "Gaming", Icon: Gamepad2 },
  { id: "pool", label: "Pool", Icon: CircleDot },
  { id: "cricket", label: "Cricket", Icon: Trophy },
];

function addThirtyMinutes(timer: string): string {
  const parts = timer.split(":").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return "01:30:00";
  const totalSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2] + 1800;
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

interface OperatorCockpitPreviewProps {
  embedded?: boolean;
}

export function OperatorCockpitPreview({
  embedded = false,
}: OperatorCockpitPreviewProps) {
  const [units, setUnits] = useState<VenueUnit[]>(() => [...INITIAL_UNITS]);
  const [zoneFilter, setZoneFilter] = useState<ZoneId>("all");
  const [selectedId, setSelectedId] = useState<string>("PC-01");

  const visibleUnits =
    zoneFilter === "all"
      ? units
      : units.filter((unit) => unit.zone === zoneFilter);

  const selectedUnit =
    units.find((unit) => unit.id === selectedId) ?? visibleUnits[0] ?? units[0];

  const activeCount = units.filter((unit) => unit.state !== "maintenance").length;
  const maintenanceCount = units.filter(
    (unit) => unit.state === "maintenance"
  ).length;
  const liveRevenue = units.reduce((sum, unit) => sum + unit.revenue, 0);

  const toggleMaintenance = (id: string) => {
    setUnits((prev) =>
      prev.map((unit) => {
        if (unit.id !== id) return unit;
        if (unit.state === "maintenance") {
          return {
            ...unit,
            state: "active",
            channel: unit.defaultChannel,
            timer: "01:00:00",
            revenue: unit.defaultRevenue,
          };
        }
        return {
          ...unit,
          state: "maintenance",
          channel: "Maintenance hold",
          timer: "Paused · Service",
          revenue: 0,
        };
      })
    );
  };

  const extendSession = (id: string) => {
    setUnits((prev) =>
      prev.map((unit) => {
        if (unit.id !== id || unit.state === "maintenance") return unit;
        return {
          ...unit,
          state: "active",
          timer: addThirtyMinutes(unit.timer),
          revenue: unit.revenue + 100,
        };
      })
    );
  };

  return (
    <div
      className={
        embedded
          ? "h-full w-full bg-[#0f172a] text-[#f8fafc] flex flex-col justify-between overflow-hidden [contain:layout_style]"
          : "h-[480px] w-full rounded-xl border border-[var(--border-dark-subtle)] bg-[#0f172a] text-[#f8fafc] flex flex-col justify-between overflow-hidden [contain:layout_style]"
      }
      aria-label="Interactive BookMyZone business dashboard preview"
    >
      {/* Top dashboard bar — fixed height prevents filter-switch CLS */}
      <div className="h-12 px-4 border-b border-[var(--border-dark-subtle)] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-display font-semibold text-[13px] sm:text-[14px] leading-5 text-white whitespace-nowrap">
            Floor cockpit
          </span>
          <span className="hidden sm:inline font-sans text-[12px] leading-4 text-[#94a3b8] tabular-nums whitespace-nowrap">
            · {units.length} units
          </span>
        </div>

        <div
          className="flex items-center gap-1 shrink-0"
          role="tablist"
          aria-label="Venue zone filter"
        >
          {ZONE_FILTERS.map((filter) => {
            const active = zoneFilter === filter.id;
            const Icon = filter.Icon;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setZoneFilter(filter.id);
                  const firstMatch =
                    filter.id === "all"
                      ? units[0]
                      : units.find((unit) => unit.zone === filter.id);
                  if (firstMatch) setSelectedId(firstMatch.id);
                }}
                className={`relative px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-[12px] leading-4 font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-150 ${
                  active ? "text-white" : "text-[#94a3b8] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cockpit-zone-pill"
                    transition={SPRING_PILL}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-white/10 border border-white/15"
                  />
                )}
                <Icon
                  className="relative z-10 hidden sm:block size-3 shrink-0"
                  aria-hidden="true"
                />
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Venue unit matrix — fixed row height & flex-1 containment prevent any height jump */}
      <div className="flex-1 p-3.5 sm:p-4 grid grid-cols-2 sm:grid-cols-3 auto-rows-[86px] gap-2.5 content-start overflow-hidden">
        {visibleUnits.map((unit) => {
          const isSelected = unit.id === selectedUnit.id;
          const dotColor =
            unit.state === "active"
              ? "bg-[#34d399]"
              : unit.state === "warning"
                ? "bg-[#f59e0b]"
                : "bg-[#64748b]";

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => setSelectedId(unit.id)}
              className={`h-[86px] text-left p-3 rounded-lg border cursor-pointer transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744] ${
                isSelected
                  ? "bg-[#162235] border-[var(--border-accent)]"
                  : "bg-[#111c30] border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display font-semibold text-[13px] leading-4 text-white tabular-nums">
                  {unit.id}
                </span>
                <span
                  className={`size-2 rounded-sm ${dotColor} shrink-0`}
                  aria-hidden="true"
                />
              </div>

              <p className="text-[11px] leading-4 text-[#94a3b8] mb-2 truncate">
                {unit.channel}
              </p>

              <div className="flex items-center justify-between gap-2 text-[11px] leading-4 tabular-nums">
                <span
                  className={`truncate ${
                    unit.state === "warning"
                      ? "text-[#fbbf24] font-medium"
                      : unit.state === "active"
                        ? "text-[#e2e8f0]"
                        : "text-[#64748b]"
                  }`}
                >
                  {unit.timer}
                </span>
                <span className="text-[#94a3b8] shrink-0">
                  ₹{unit.revenue.toLocaleString("en-IN")}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom revenue, extend & maintenance strip — fixed height & button widths */}
      <div className="h-14 px-4 border-t border-[var(--border-dark-subtle)] bg-[#0b1120] flex items-center justify-between gap-2.5 text-[12px] leading-4 tabular-nums shrink-0 overflow-hidden">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[#e2e8f0] font-medium truncate">
            {selectedUnit.id} · ₹{selectedUnit.revenue.toLocaleString("en-IN")}
          </span>

          <button
            type="button"
            disabled={selectedUnit.state === "maintenance"}
            onClick={() => extendSession(selectedUnit.id)}
            title="Extend session by 30 minutes (+₹100)"
            className={`w-[66px] sm:w-[72px] h-8 shrink-0 rounded-lg text-[12px] leading-4 font-medium border inline-flex items-center justify-center gap-1 whitespace-nowrap transition-[color,background-color,border-color,opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              selectedUnit.state === "maintenance"
                ? "bg-white/5 border-white/10 text-[#64748b] opacity-50 cursor-not-allowed"
                : "bg-white/5 hover:bg-white/12 active:scale-[0.97] border-white/15 text-[#e2e8f0] cursor-pointer"
            }`}
          >
            <Plus className="size-3 shrink-0" aria-hidden="true" />
            <span>30m</span>
          </button>

          <button
            type="button"
            onClick={() => toggleMaintenance(selectedUnit.id)}
            className={`w-[138px] sm:w-[148px] h-8 shrink-0 rounded-lg text-[12px] leading-4 font-medium border inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-[0.97] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              selectedUnit.state === "maintenance"
                ? "bg-[#008744] hover:bg-[#007339] border-[var(--border-accent)] text-white"
                : "bg-white/5 hover:bg-white/10 border-white/15 text-[#e2e8f0]"
            }`}
          >
            {selectedUnit.state === "maintenance" ? (
              <AnimatedCheckIcon active className="size-3.5" />
            ) : (
              <AnimatedWrenchIcon active={false} className="size-3.5" />
            )}
            <span>
              {selectedUnit.state === "maintenance"
                ? "Return to active"
                : "Set maintenance"}
            </span>
          </button>
        </div>

        <span className="hidden sm:inline text-[#94a3b8] whitespace-nowrap shrink-0">
          {activeCount} active · {maintenanceCount} hold ·{" "}
          <AnimatedCounter
            value={liveRevenue}
            prefix="₹"
            className="text-white font-semibold"
          />{" "}
          live
        </span>
      </div>
    </div>
  );
}
