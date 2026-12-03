"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING_PILL } from "@/lib/motion";
import { AnimatedCheckIcon } from "./AnimatedIcons";
import { AssessmentModal, type AssessmentType } from "./AssessmentModal";
import { CornerPixelPattern } from "./CornerPixelPattern";
import { AnimatedCounter, FadeReveal, TextReveal } from "./MotionPrimitives";

interface PricingPlan {
  id: string;
  name: string;
  kicker: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  capacity: string;
  highlighted?: boolean;
  ctaLabel: string;
  modalType: AssessmentType;
  features: ReadonlyArray<string>;
}

const PRICING_PLANS: ReadonlyArray<PricingPlan> = [
  {
    id: "starter",
    name: "Starter",
    kicker: "SINGLE FLOOR",
    description:
      "For focused gaming cafes, pool rooms, or single-turf venues moving off paper registers.",
    monthlyPrice: 2999,
    annualPrice: 2499,
    capacity: "Up to 20 stations, tables, or courts",
    ctaLabel: "Book Demo for Starter",
    modalType: "remote",
    features: [
      "Unified walk-in desk & online slot calendar",
      "Instant QR check-in & session timers",
      "Basic customer profiles & visit history",
      "One-click station maintenance holds",
      "Daily shift revenue summary",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    kicker: "MOST POPULAR",
    description:
      "For multi-zone game hubs combining PC bays, VR booths, pool tables, and box cricket turfs.",
    monthlyPrice: 5999,
    annualPrice: 4999,
    capacity: "Up to 65 units across unlimited zones",
    highlighted: true,
    ctaLabel: "Schedule Venue Tour",
    modalType: "in-person",
    features: [
      "Everything in Starter, plus multi-zone pricing",
      "Automated loyalty points, tiers & member wallets",
      "Peak-hour utilization & zone revenue analytics",
      "Snack, controller & equipment add-on tabs",
      "Guided on-site setup by The Velnix",
    ],
  },
  {
    id: "multi-branch",
    name: "Multi-Branch",
    kicker: "FRANCHISE & CHAINS",
    description:
      "Centralized cloud oversight for owners operating two or more locations across cities.",
    monthlyPrice: null,
    annualPrice: null,
    capacity: "Unlimited units & branch locations",
    ctaLabel: "Request Custom Rollout",
    modalType: "in-person",
    features: [
      "Cross-branch revenue & occupancy comparison",
      "Shared customer CRM & loyalty across locations",
      "Granular staff role & audit permissions",
      "Dedicated onboarding & data migration support",
      "Priority SLA support from The Velnix",
    ],
  },
];

export function PricingPlansSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<AssessmentType>("in-person");

  const openModal = (type: AssessmentType) => {
    setModalType(type);
    setModalOpen(true);
  };

  return (
    <section className="bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-[580px]">
            <TextReveal
              as="h2"
              text="Plans built around your venue footprint"
              className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a]"
            />
          </div>

          <div
            className="inline-flex items-center p-1 rounded-lg bg-[#f8fafc] border border-[var(--border-subtle)] self-start md:self-auto shrink-0"
            role="tablist"
            aria-label="Billing interval"
          >
            {(
              [
                { id: "monthly", label: "Monthly" },
                { id: "annual", label: "Annual (Save 20%)" },
              ] as const
            ).map((opt) => {
              const selected = billing === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setBilling(opt.id)}
                  className={`relative px-3.5 py-2 rounded-md text-[13px] leading-4 font-medium whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                    selected
                      ? "text-[#0f172a]"
                      : "text-[#64748b] hover:text-[#0f172a]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="billing-cycle-pill"
                      transition={SPRING_PILL}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-md bg-white border border-[var(--border-subtle)] shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan, idx) => {
            const price =
              billing === "annual" ? plan.annualPrice : plan.monthlyPrice;
            return (
              <FadeReveal key={plan.id} delay={idx * 0.08} className="h-full">
                <article
                  className={`relative h-full rounded-xl overflow-hidden bg-white border flex flex-col justify-between transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    plan.highlighted
                      ? "border-[var(--border-accent)] shadow-[0_8px_28px_rgba(0,135,68,0.08)]"
                      : "border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                  }`}
                >
                  {plan.highlighted && <CornerPixelPattern />}

                  <div className="relative z-10 p-6 sm:p-8">
                    <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-3">
                      {plan.kicker}
                    </p>

                    <h3 className="font-display font-semibold text-[22px] leading-7 text-[#0f172a] mb-2">
                      {plan.name}
                    </h3>

                    <p className="font-sans text-[14px] leading-6 text-[#475569] mb-6">
                      {plan.description}
                    </p>

                    <div className="flex items-baseline gap-2 mb-2">
                      {price !== null ? (
                        <>
                          <span className="font-display font-semibold text-[38px] leading-none tracking-[-0.03em] text-[#0f172a]">
                            <AnimatedCounter value={price} prefix="₹" />
                          </span>
                          <span className="font-sans text-[13px] leading-5 text-[#64748b]">
                            / venue / month
                          </span>
                        </>
                      ) : (
                        <span className="font-display font-semibold text-[36px] leading-none tracking-[-0.03em] text-[#0f172a]">
                          Custom
                        </span>
                      )}
                    </div>

                    <p className="font-mono text-[12px] leading-4 text-[#64748b] tabular-nums">
                      {plan.capacity}
                    </p>
                  </div>

                  <div className="relative z-10 px-6 sm:px-8 py-6 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-6 flex-1 justify-between">
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <AnimatedCheckIcon
                            active
                            className="size-4 text-[#008744] mt-0.5"
                          />
                          <span className="font-sans text-[13px] leading-5 text-[#334155]">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => openModal(plan.modalType)}
                      className={`group w-full h-11 rounded-lg border shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 font-sans font-semibold text-[14px] leading-5 cursor-pointer active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744] ${
                        plan.highlighted
                          ? "bg-[#008744] hover:bg-[#007339] border-[var(--border-accent)] text-white"
                          : "bg-[#0f172a] hover:bg-[#1e293b] border-[#0f172a] text-white"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                    </button>
                  </div>
                </article>
              </FadeReveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <AssessmentModal
            key={modalType}
            initialType={modalType}
            onClose={() => setModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
