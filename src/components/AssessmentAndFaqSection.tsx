"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { AssessmentModal, type AssessmentType } from "./AssessmentModal";
import { BrandName } from "./BrandName";
import { CornerPixelPattern } from "./CornerPixelPattern";

interface FaqItem {
  question: string;
  answer: ReactNode;
}

const ONSITE_ITEMS: ReadonlyArray<string> = [
  "Complete venue layout & zone mapping",
  "Walk-in, billing & loyalty program walkthrough",
  "Tailored virtual management rollout plan",
];

const REMOTE_ITEMS: ReadonlyArray<string> = [
  "30-minute 1-on-1 SaaS platform walkthrough",
  "Pricing, loyalty & revenue analytics setup",
  "Clear migration plan from registers or sheets",
];

const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: "What types of venues can run on BookMyZone?",
    answer: (
      <>
        Created by <strong className="font-semibold text-[#0f172a]">The Velnix</strong>,{" "}
        <BrandName /> is built for gaming cafes, multi-zone game zones, pool
        and snooker halls, box cricket turfs, and indoor/outdoor sports courts.
      </>
    ),
  },
  {
    question: "How does it handle walk-in customers alongside online booking?",
    answer:
      "Online reservations and front-desk walk-ins share the same live calendar, preventing double-bookings while letting staff extend time, switch bays, or take payments in seconds.",
  },
  {
    question: "Does it include customer management, analytics, and loyalty?",
    answer:
      "Yes. You get centralized guest profiles, visit history, wallet credits, tiered loyalty rewards, and daily or zone-level revenue analytics inside one virtual business dashboard.",
  },
  {
    question: "How does maintenance tracking work inside the platform?",
    answer: (
      <>
        Operators can place any gaming rig, pool table, or box cricket turf on
        maintenance hold, log service notes, and automatically pause online
        bookings until it returns to active status.
      </>
    ),
  },
];

export function AssessmentAndFaqSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<AssessmentType>("in-person");

  const openModal = (type: AssessmentType) => {
    setModalType(type);
    setModalOpen(true);
  };

  return (
    <section
      id="assessment"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-[#f8fafc] border-b border-[#e2e8f0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="max-w-[768px] mx-auto text-center mb-12">
          <h2 className="max-w-[710px] mx-auto font-display font-semibold text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.15] lg:leading-10 tracking-[-0.02em] text-[#0f172a] mb-4">
            See how BookMyZone digitizes your entire venue
          </h2>
          <p className="max-w-[660px] mx-auto font-normal text-[15px] lg:text-[16px] leading-6 text-[#475569]">
            Whether you operate a gaming cafe, multi-format game zone, pool
            hall, or box cricket turf, The Velnix team walks you through setting
            up walk-ins, online booking, customer management, analytics,
            maintenance, and loyalty on <BrandName />.
          </p>
        </div>

        <div className="max-w-[1024px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {/* Card 1: In-Person Venue Tour & Setup */}
          <article className="relative overflow-hidden bg-white border border-[#008744] shadow-[0_1px_2px_rgba(15,23,42,0.05)] p-6 sm:p-8 flex flex-col justify-between h-full">
            <CornerPixelPattern />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#ecfdf5] border border-[#d1fae5] px-3 py-1 w-fit mb-5">
                <img
                  src="/assets/pricing-onsite-badge.svg"
                  alt=""
                  className="size-3 shrink-0"
                />
                <span className="font-sans font-medium text-[12px] leading-4 tracking-normal text-[#008744]">
                  Free · On-site
                </span>
              </div>

              <h3 className="font-display font-semibold text-[22px] sm:text-[24px] leading-8 tracking-[-0.015em] text-[#0f172a] mb-3">
                In-person venue tour &amp; setup
              </h3>

              <p className="font-normal text-[14px] leading-6 text-[#475569] mb-6">
                The Velnix team visits your space to map zones, tables, or
                turfs, configure walk-in and online booking rules, and
                demonstrate <BrandName /> live for your staff.
              </p>

              <ul className="border-t border-[#f1f5f9] pt-5 mb-7 flex flex-col gap-3">
                {ONSITE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <img
                      src="/assets/check-circle.svg"
                      alt=""
                      className="size-4 shrink-0"
                    />
                    <span className="font-normal text-[14px] leading-5 text-[#475569]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openModal("in-person")}
              className="relative z-10 w-full h-12 bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[#008744] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 cursor-pointer transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
            >
              <img
                src="/assets/pricing-calendar.svg"
                alt=""
                className="w-[14px] h-[15px] shrink-0"
              />
              <span>Book In-Person Tour</span>
              <img
                src="/assets/pricing-arrow-right.svg"
                alt=""
                className="size-3 shrink-0"
              />
            </button>
          </article>

          {/* Card 2: Remote SaaS Demo & Strategy Call */}
          <article className="relative overflow-hidden bg-white border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6 sm:p-8 flex flex-col justify-between h-full">
            <CornerPixelPattern />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-[#f8fafc] border border-[#e2e8f0] px-3 py-1 w-fit mb-5">
                <img
                  src="/assets/pricing-remote-badge.svg"
                  alt=""
                  className="w-3 h-[10px] shrink-0"
                />
                <span className="font-sans font-medium text-[12px] leading-4 tracking-normal text-[#475569]">
                  Free · Remote online
                </span>
              </div>

              <h3 className="font-display font-semibold text-[22px] sm:text-[24px] leading-8 tracking-[-0.015em] text-[#0f172a] mb-3">
                Remote SaaS demo &amp; strategy call
              </h3>

              <p className="font-normal text-[14px] leading-6 text-[#475569] mb-6">
                Join a live video walkthrough with The Velnix to review online
                booking, customer management, revenue analytics, maintenance
                tracking, and loyalty setup for your business.
              </p>

              <ul className="border-t border-[#f1f5f9] pt-5 mb-7 flex flex-col gap-3">
                {REMOTE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <img
                      src="/assets/check-circle.svg"
                      alt=""
                      className="size-4 shrink-0"
                    />
                    <span className="font-normal text-[14px] leading-5 text-[#475569] tabular-nums">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openModal("remote")}
              className="relative z-10 w-full h-12 bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.98] border border-[#0f172a] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 cursor-pointer transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
            >
              <img
                src="/assets/pricing-video.svg"
                alt=""
                className="w-[15px] h-3 shrink-0"
              />
              <span>Schedule Demo Call</span>
              <img
                src="/assets/pricing-arrow-right.svg"
                alt=""
                className="size-3 shrink-0"
              />
            </button>
          </article>
        </div>

        {/* FAQ Block */}
        <div
          id="faq"
          className="scroll-mt-24 max-w-[1024px] mx-auto border-t border-[#e2e8f0] pt-10"
        >
          <div className="mb-7">
            <h3 className="font-display font-semibold text-[20px] leading-7 tracking-[-0.015em] text-[#0f172a] mb-1">
              Frequently asked questions
            </h3>
            <p className="font-normal text-[14px] leading-5 text-[#64748b]">
              Key details on onboarding, virtual management features, and
              supported venues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FAQ_ITEMS.map((faq) => (
              <article
                key={faq.question}
                className="bg-white border border-[#e2e8f0] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6 h-full"
              >
                <div className="flex items-start gap-3 mb-2">
                  <span className="size-6 bg-[#ecfdf5] text-[#008744] font-display font-semibold text-[12px] leading-none flex items-center justify-center shrink-0 mt-[1px]">
                    ?
                  </span>
                  <h4 className="font-display font-semibold text-[15px] leading-[22px] text-[#0f172a]">
                    {faq.question}
                  </h4>
                </div>
                <p className="pl-9 font-normal text-[13px] leading-5 text-[#475569] tabular-nums">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {modalOpen && (
        <AssessmentModal
          key={modalType}
          initialType={modalType}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}
