"use client";

import { useEffect, useState } from "react";
import { BrandName } from "./BrandName";

export type AssessmentType = "in-person" | "remote";

interface AssessmentModalProps {
  initialType: AssessmentType;
  onClose: () => void;
}

export function AssessmentModal({
  initialType,
  onClose,
}: AssessmentModalProps) {
  const [selectedType, setSelectedType] = useState<AssessmentType>(initialType);
  const [venueName, setVenueName] = useState("");
  const [email, setEmail] = useState("");
  const [stationCount, setStationCount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="assessment-modal-title"
    >
      <div
        className="w-full max-w-[500px] bg-white border border-[#e2e8f0] shadow-[0_16px_40px_rgba(15,23,42,0.14)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span
              className={`inline-block font-sans font-medium text-[12px] leading-4 px-2.5 py-1 mb-2 border ${
                selectedType === "in-person"
                  ? "text-[#008744] bg-[#ecfdf5] border-[#d1fae5]"
                  : "text-[#475569] bg-[#f8fafc] border-[#e2e8f0]"
              }`}
            >
              {selectedType === "in-person"
                ? "Free · On-site"
                : "Free · Remote online"}
            </span>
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
            className="size-8 border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] font-semibold text-[14px] flex items-center justify-center cursor-pointer hover:bg-[#f1f5f9] hover:text-[#0f172a] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="border-t border-[#f1f5f9] pt-5">
            <p className="font-semibold text-[15px] leading-6 text-[#0f172a] mb-2">
              Request received for {venueName || "your venue"}.
            </p>
            <p className="text-[13px] leading-5 text-[#475569] mb-6">
              A <BrandName /> specialist from The Velnix will reach out to{" "}
              <span className="font-semibold text-[#0f172a]">{email}</span>{" "}
              within one business day to confirm your{" "}
              {selectedType === "in-person"
                ? "on-site venue tour & SaaS setup"
                : "30-minute live SaaS demo"}
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 bg-[#008744] hover:bg-[#007339] active:scale-[0.98] border border-[#008744] shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-white font-sans font-semibold text-[14px] cursor-pointer transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744]"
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
                className={`h-10 border text-[13px] font-sans font-semibold cursor-pointer transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  selectedType === "in-person"
                    ? "bg-[#ecfdf5] border-[#008744] text-[#008744]"
                    : "bg-white border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]"
                }`}
              >
                In-Person Tour
              </button>
              <button
                type="button"
                onClick={() => setSelectedType("remote")}
                className={`h-10 border text-[13px] font-sans font-semibold cursor-pointer transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  selectedType === "remote"
                    ? "bg-[#f8fafc] border-[#0f172a] text-[#0f172a]"
                    : "bg-white border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]"
                }`}
              >
                Remote Call
              </button>
            </div>

            <div>
              <label
                htmlFor="venue-name"
                className="block font-semibold text-[12px] text-[#0f172a] mb-2"
              >
                Venue or organization name
              </label>
              <input
                id="venue-name"
                type="text"
                required
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                placeholder="CyberVault Esports Lounge"
                className="w-full h-10 px-3 border border-[#cbd5e1] focus:border-[#008744] outline-none text-[14px] text-[#0f172a]"
              />
            </div>

            <div>
              <label
                htmlFor="work-email"
                className="block font-semibold text-[12px] text-[#0f172a] mb-2"
              >
                Work email
              </label>
              <input
                id="work-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ops@yourvenue.com"
                className="w-full h-10 px-3 border border-[#cbd5e1] focus:border-[#008744] outline-none text-[14px] text-[#0f172a]"
              />
            </div>

            <div>
              <label
                htmlFor="station-count"
                className="block font-semibold text-[12px] text-[#0f172a] mb-2"
              >
                Approximate zones, stations, or courts
              </label>
              <input
                id="station-count"
                type="number"
                min={1}
                required
                value={stationCount}
                onChange={(e) => setStationCount(e.target.value)}
                placeholder="24"
                className="w-full h-10 px-3 border border-[#cbd5e1] focus:border-[#008744] outline-none text-[14px] text-[#0f172a] tabular-nums"
              />
            </div>

            <button
              type="submit"
              className={`w-full h-12 border shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-white font-sans font-semibold text-[14px] cursor-pointer active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008744] ${
                selectedType === "in-person"
                  ? "bg-[#008744] border-[#008744] hover:bg-[#007339]"
                  : "bg-[#0f172a] border-[#0f172a] hover:bg-[#1e293b]"
              }`}
            >
              Confirm Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
