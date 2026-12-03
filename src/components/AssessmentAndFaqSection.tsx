"use client";

import { useState } from "react";
import { HelpCircle, MapPin, Video } from "lucide-react";
import { AnimatePresence } from "motion/react";
import {
  AnimatedArrowRight,
  AnimatedCalendarIcon,
  AnimatedCheckIcon,
} from "./AnimatedIcons";
import { AssessmentModal, type AssessmentType } from "./AssessmentModal";
import { CornerPixelPattern } from "./CornerPixelPattern";
import { FadeReveal, TextReveal } from "./MotionPrimitives";
import { SectionDivider } from "./SectionDivider";

interface FaqItem {
  question: string;
  answer: string;
}

const ONSITE_ITEMS: ReadonlyArray<string> = [
  "Full floorplan & zone mapping on site",
  "Live staff walkthrough at your counter",
  "Tailored launch timeline for your venue",
];

const REMOTE_ITEMS: ReadonlyArray<string> = [
  "30-minute live platform walkthrough",
  "Pricing tiers & migration plan review",
  "Q&A tailored to your daily operations",
];

const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: "How quickly can a venue go live?",
    answer:
      "Most single-location venues configure bays, pricing rules, and staff logins in under a day with guided onboarding from The Velnix.",
  },
  {
    question: "Can we manage multiple branches from one login?",
    answer:
      "Yes. Owners can switch across locations, compare shift revenue side by side, and manage role permissions centrally.",
  },
  {
    question: "What happens if a station or turf needs repair mid-day?",
    answer:
      "Flagging any unit as under maintenance immediately removes it from online booking availability until your team marks it active again.",
  },
  {
    question: "Do guests need to install an app to book?",
    answer:
      "No. Players book and pay directly through a fast mobile web link and receive an instant QR pass for front-desk check-in.",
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
    <section className="bg-[#f8fafc]">
      {/* Assessment Band */}
      <div
        id="assessment"
        className="scroll-mt-[72px] lg:scroll-mt-20 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24"
      >
        <div className="max-w-[680px] mx-auto text-center mb-12">
          <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-3">
            05 — GET STARTED
          </p>

          <TextReveal
            as="h2"
            text="Ready to see BookMyZone live?"
            className="font-display font-semibold text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#0f172a] mb-3"
          />

          <p className="font-sans text-[15px] lg:text-[16px] leading-6 text-[#475569]">
            Schedule a guided session with The Velnix team—either at your venue
            or over a quick video call.
          </p>
        </div>

        <div className="max-w-[960px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: In-Person Venue Tour */}
          <FadeReveal delay={0.04} className="h-full">
            <article className="relative h-full rounded-xl overflow-hidden bg-white border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:shadow-[0_12px_32px_rgba(0,135,68,0.08)] transition-shadow duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between">
              <CornerPixelPattern />
              <div className="relative z-10 p-6 sm:p-8">
                <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[11px] leading-4 tracking-[0.12em] uppercase text-[#008744] mb-4">
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>ON-SITE · FREE</span>
                </div>

                <h3 className="font-display font-semibold text-[22px] leading-7 tracking-[-0.015em] text-[#0f172a] mb-2">
                  In-person venue tour
                </h3>

                <p className="font-sans text-[14px] leading-6 text-[#475569]">
                  Our onboarding team visits your floor to map zones, configure
                  rules, and demo the workflow with your staff.
                </p>
              </div>

              <div className="relative z-10 px-6 sm:px-8 py-6 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-6">
                <ul className="flex flex-col gap-3">
                  {ONSITE_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <AnimatedCheckIcon
                        active
                        className="size-4 text-[#008744]"
                      />
                      <span className="font-sans text-[14px] leading-5 text-[#334155]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openModal("in-person")}
                  className="group w-full h-11 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 cursor-pointer transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
                >
                  <AnimatedCalendarIcon className="size-4" />
                  <span>Book In-Person Tour</span>
                  <AnimatedArrowRight className="size-3.5" />
                </button>
              </div>
            </article>
          </FadeReveal>

          {/* Card 2: Remote SaaS Demo */}
          <FadeReveal delay={0.12} className="h-full">
            <article className="relative h-full rounded-xl overflow-hidden bg-white border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col justify-between">
              <CornerPixelPattern />
              <div className="relative z-10 p-6 sm:p-8">
                <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-[11px] leading-4 tracking-[0.12em] uppercase text-[#64748b] mb-4">
                  <Video className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>REMOTE · 30 MIN</span>
                </div>

                <h3 className="font-display font-semibold text-[22px] leading-7 tracking-[-0.015em] text-[#0f172a] mb-2">
                  Remote SaaS demo
                </h3>

                <p className="font-sans text-[14px] leading-6 text-[#475569]">
                  Join a focused 30-minute video call to explore the live
                  dashboard and plan a smooth rollout.
                </p>
              </div>

              <div className="relative z-10 px-6 sm:px-8 py-6 border-t border-[var(--border-subtle)] bg-[#fcfdfd] flex flex-col gap-6">
                <ul className="flex flex-col gap-3">
                  {REMOTE_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <AnimatedCheckIcon
                        active
                        className="size-4 text-[#008744]"
                      />
                      <span className="font-sans text-[14px] leading-5 text-[#334155]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openModal("remote")}
                  className="group w-full h-11 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.98] border border-[#0f172a] shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] leading-5 cursor-pointer transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
                >
                  <Video className="size-4 shrink-0" aria-hidden="true" />
                  <span>Schedule Demo Call</span>
                  <AnimatedArrowRight className="size-3.5" />
                </button>
              </div>
            </article>
          </FadeReveal>
        </div>
      </div>

      {/* Full-bleed horizontal rule meeting both viewport ends */}
      <SectionDivider />

      {/* FAQ Band */}
      <div
        id="faq"
        className="scroll-mt-[72px] lg:scroll-mt-20 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-20"
      >
        <div className="max-w-[960px] mx-auto">
          <div className="mb-8">
            <TextReveal
              as="h3"
              text="Common questions"
              className="font-display font-semibold text-[22px] leading-7 tracking-[-0.015em] text-[#0f172a] mb-1.5"
            />
            <p className="font-sans text-[14px] leading-5 text-[#64748b]">
              Practical details on rollout, multi-branch control, and guest
              booking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FAQ_ITEMS.map((faq, idx) => (
              <FadeReveal key={faq.question} delay={idx * 0.06} className="h-full">
                <article className="group h-full rounded-xl bg-white border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_1px_2px_rgba(15,23,42,0.04)] p-6 flex flex-col gap-3 transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <div className="flex items-start gap-3">
                    <div className="size-8 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] text-[#008744] flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-105">
                      <HelpCircle className="size-4" aria-hidden="true" />
                    </div>
                    <h4 className="font-display font-semibold text-[15px] leading-[22px] text-[#0f172a]">
                      {faq.question}
                    </h4>
                  </div>
                  <p className="pl-11 font-sans text-[13px] leading-5 text-[#475569]">
                    {faq.answer}
                  </p>
                </article>
              </FadeReveal>
            ))}
          </div>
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
