"use client";

import { useEffect, useState } from "react";
import { Building2, Layers, Mail, MapPin, Video, X } from "lucide-react";
import { motion } from "motion/react";
import { EASE_EXPO_OUT, EASE_QUINT_OUT } from "@/lib/motion";
import { AnimatedArrowRight, AnimatedCheckIcon } from "./AnimatedIcons";
import { BrandName } from "./BrandName";
import { useSmoothScroll } from "./SmoothScrollProvider";

export type AssessmentType = "in-person" | "remote";

interface AssessmentModalProps {
  initialType: AssessmentType;
  onClose: () => void;
}

export function AssessmentModal({
  initialType,
  onClose,
}: AssessmentModalProps) {
  const { stop, start } = useSmoothScroll();
  const [selectedType, setSelectedType] = useState<AssessmentType>(initialType);
  const [venueName, setVenueName] = useState("");
  const [email, setEmail] = useState("");
  const [stationCount, setStationCount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      start();
    };
  }, [onClose, stop, start]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: EASE_QUINT_OUT }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="assessment-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.34, ease: EASE_EXPO_OUT }}
        className="w-full max-w-[500px] overflow-hidden rounded-xl bg-white border border-[var(--border-subtle)] shadow-[0_20px_48px_rgba(15,23,42,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4">
          <div>
            <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-1.5">
              {selectedType === "in-person"
                ? "ON-SITE TOUR · FREE"
                : "REMOTE DEMO · 30 MIN"}
            </p>
            <h3
              id="assessment-modal-title"
              className="font-display font-semibold text-[22px] leading-7 text-[#0f172a]"
            >
              {selectedType === "in-person"
                ? "Book in-person venue tour"
                : "Schedule strategy call"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="size-8 rounded-lg border border-[var(--border-subtle)] bg-[#f8fafc] text-[#475569] flex items-center justify-center cursor-pointer hover:bg-[#f1f5f9] hover:text-[#0f172a] transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div>
              <div className="size-10 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744] mb-4">
                <AnimatedCheckIcon active className="size-5" />
              </div>
              <p className="font-display font-semibold text-[16px] leading-6 text-[#0f172a] mb-2">
                Request received for {venueName || "your venue"}.
              </p>
              <p className="text-[14px] leading-6 text-[#475569] mb-6">
                A <BrandName /> specialist from The Velnix will reach out to{" "}
                <span className="font-semibold text-[#0f172a]">{email}</span>{" "}
                within one business day to confirm your{" "}
                {selectedType === "in-person"
                  ? "on-site venue tour"
                  : "30-minute live demo"}
                .
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full h-11 rounded-lg bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[var(--border-accent)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-white font-sans font-semibold text-[14px] cursor-pointer transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedType("in-person")}
                  className={`h-10 rounded-lg border inline-flex items-center justify-center gap-2 text-[13px] font-sans font-semibold cursor-pointer transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    selectedType === "in-person"
                      ? "bg-[#ecfdf5] border-[var(--border-accent)] text-[#008744]"
                      : "bg-white border-[var(--border-subtle)] text-[#475569] hover:bg-[#f8fafc]"
                  }`}
                >
                  <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>In-Person Tour</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType("remote")}
                  className={`h-10 rounded-lg border inline-flex items-center justify-center gap-2 text-[13px] font-sans font-semibold cursor-pointer transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    selectedType === "remote"
                      ? "bg-[#f8fafc] border-[#0f172a] text-[#0f172a]"
                      : "bg-white border-[var(--border-subtle)] text-[#475569] hover:bg-[#f8fafc]"
                  }`}
                >
                  <Video className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Remote Call</span>
                </button>
              </div>

              <div>
                <label
                  htmlFor="venue-name"
                  className="block font-semibold text-[12px] text-[#0f172a] mb-2"
                >
                  Venue or organization name
                </label>
                <div className="relative">
                  <Building2
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]"
                    aria-hidden="true"
                  />
                  <input
                    id="venue-name"
                    type="text"
                    required
                    value={venueName}
                    onChange={(e) => setVenueName(e.target.value)}
                    placeholder="CyberVault Esports Lounge"
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[var(--border-strong)] focus:border-[var(--border-accent)] outline-none text-[14px] text-[#0f172a] transition-colors duration-150"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="work-email"
                  className="block font-semibold text-[12px] text-[#0f172a] mb-2"
                >
                  Work email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]"
                    aria-hidden="true"
                  />
                  <input
                    id="work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ops@yourvenue.com"
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[var(--border-strong)] focus:border-[var(--border-accent)] outline-none text-[14px] text-[#0f172a] transition-colors duration-150"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="station-count"
                  className="block font-semibold text-[12px] text-[#0f172a] mb-2"
                >
                  Approximate zones, stations, or courts
                </label>
                <div className="relative">
                  <Layers
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#94a3b8]"
                    aria-hidden="true"
                  />
                  <input
                    id="station-count"
                    type="number"
                    min={1}
                    required
                    value={stationCount}
                    onChange={(e) => setStationCount(e.target.value)}
                    placeholder="24"
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[var(--border-strong)] focus:border-[var(--border-accent)] outline-none text-[14px] text-[#0f172a] tabular-nums transition-colors duration-150"
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`group w-full h-12 rounded-lg border shadow-[0_1px_2px_rgba(0,0,0,0.05)] inline-flex items-center justify-center gap-2 text-white font-sans font-semibold text-[14px] cursor-pointer active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744] ${
                  selectedType === "in-person"
                    ? "bg-[#008744] border-[var(--border-accent)] hover:bg-[#007339]"
                    : "bg-[#0f172a] border-[#0f172a] hover:bg-[#1e293b]"
                }`}
              >
                <span>Confirm Request</span>
                <AnimatedArrowRight className="size-4" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
