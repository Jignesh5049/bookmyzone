"use client";

import { useState } from "react";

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
    revenue: 24,
    defaultChannel: "Online · Loyalty",
    defaultRevenue: 24,
  },
  {
    id: "PC-02",
    zone: "gaming",
    channel: "Walk-in · Guest",
    state: "warning",
    timer: "00:04:51",
    revenue: 16,
    defaultChannel: "Walk-in · Guest",
    defaultRevenue: 16,
  },
  {
    id: "VR-01",
    zone: "gaming",
    channel: "Maintenance hold",
    state: "maintenance",
    timer: "Paused · Service",
    revenue: 0,
    defaultChannel: "Online · Guest",
    defaultRevenue: 32,
  },
  {
    id: "PS5-01",
    zone: "gaming",
    channel: "Walk-in · Loyalty",
    state: "active",
    timer: "02:15:04",
    revenue: 28,
    defaultChannel: "Walk-in · Loyalty",
    defaultRevenue: 28,
  },
  {
    id: "POOL-01",
    zone: "pool",
    channel: "Online · Member",
    state: "active",
    timer: "00:54:12",
    revenue: 18,
    defaultChannel: "Online · Member",
    defaultRevenue: 18,
  },
  {
    id: "POOL-02",
    zone: "pool",
    channel: "Walk-in · Guest",
    state: "active",
    timer: "01:12:00",
    revenue: 22,
    defaultChannel: "Walk-in · Guest",
    defaultRevenue: 22,
  },
  {
    id: "TURF-A",
    zone: "cricket",
    channel: "Online · Squad",
    state: "active",
    timer: "01:30:00",
    revenue: 65,
    defaultChannel: "Online · Squad",
    defaultRevenue: 65,
  },
  {
    id: "TURF-B",
    zone: "cricket",
    channel: "Maintenance hold",
    state: "maintenance",
    timer: "Paused · Turf care",
    revenue: 0,
    defaultChannel: "Online · Squad",
    defaultRevenue: 60,
  },
  {
    id: "VIP-01",
    zone: "gaming",
    channel: "Online · Loyalty",
    state: "active",
    timer: "03:10:00",
    revenue: 48,
    defaultChannel: "Online · Loyalty",
    defaultRevenue: 48,
  },
];

const ZONE_FILTERS: ReadonlyArray<{ id: ZoneId; label: string }> = [
  { id: "all", label: "All" },
  { id: "gaming", label: "Gaming" },
  { id: "pool", label: "Pool" },
  { id: "cricket", label: "Box Cricket" },
];

export function OperatorCockpitPreview() {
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

  return (
    <div
      className="bg-[#0f172a] border border-[#1e293b] text-[#f8fafc] flex flex-col justify-between h-full"
      aria-label="Interactive BookMyZone business dashboard preview"
    >
      {/* Top dashboard bar */}
      <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-display font-semibold text-[14px] leading-5 text-white">
            Business dashboard
          </span>
          <span className="font-sans text-[12px] leading-4 text-[#94a3b8] tabular-nums">
            {units.length} zones · The Velnix SaaS
          </span>
        </div>

        <div
          className="flex items-center gap-1"
          role="tablist"
          aria-label="Venue zone filter"
        >
          {ZONE_FILTERS.map((filter) => {
            const active = zoneFilter === filter.id;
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
                className={`px-2.5 py-1 text-[12px] leading-4 font-medium cursor-pointer transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  active
                    ? "bg-white/10 text-white border border-white/15"
                    : "text-[#94a3b8] hover:text-white border border-transparent"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Venue unit matrix */}
      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-2 flex-1 content-start">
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
              className={`text-left p-3 border cursor-pointer transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744] ${
                isSelected
                  ? "bg-[#162235] border-[#008744]"
                  : "bg-[#111c30] border-white/10 hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display font-semibold text-[13px] leading-4 text-white tabular-nums">
                  {unit.id}
                </span>
                <span className={`size-2 ${dotColor} shrink-0`} />
              </div>

              <p className="text-[11px] leading-4 text-[#94a3b8] mb-2 truncate">
                {unit.channel}
              </p>

              <div className="flex items-center justify-between gap-2 text-[11px] leading-4 tabular-nums">
                <span
                  className={
                    unit.state === "warning"
                      ? "text-[#fbbf24] font-medium"
                      : unit.state === "active"
                        ? "text-[#e2e8f0]"
                        : "text-[#64748b]"
                  }
                >
                  {unit.timer}
                </span>
                <span className="text-[#94a3b8]">${unit.revenue}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom revenue, status & maintenance strip */}
      <div className="px-4 py-3 border-t border-white/10 bg-[#0b1120] flex flex-wrap items-center justify-between gap-3 text-[12px] leading-4 tabular-nums">
        <div className="flex items-center gap-3">
          <span className="text-[#e2e8f0] font-medium">
            {selectedUnit.id} ·{" "}
            {selectedUnit.state === "maintenance"
              ? "Maintenance"
              : "Active"}{" "}
            · ${selectedUnit.revenue}
          </span>
          <button
            type="button"
            onClick={() => toggleMaintenance(selectedUnit.id)}
            className={`px-2.5 py-1 text-[12px] leading-4 font-medium border cursor-pointer transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              selectedUnit.state === "maintenance"
                ? "bg-[#008744] hover:bg-[#007339] border-[#008744] text-white"
                : "bg-white/5 hover:bg-white/10 border-white/15 text-[#e2e8f0]"
            }`}
          >
            {selectedUnit.state === "maintenance"
              ? "Return to active"
              : "Set maintenance"}
          </button>
        </div>

        <span className="text-[#94a3b8]">
          {activeCount} active · {maintenanceCount} maintenance · ${liveRevenue}{" "}
          live
        </span>
      </div>
    </div>
  );
}
