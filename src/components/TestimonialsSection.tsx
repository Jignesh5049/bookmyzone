import type { ReactNode } from "react";
import { BrandName } from "./BrandName";

interface Testimonial {
  quote: ReactNode;
  initials: string;
  name: string;
  role: string;
}

const TESTIMONIALS: ReadonlyArray<Testimonial> = [
  {
    quote: (
      <>
        “With <BrandName /> from The Velnix, our Friday walk-ins and online
        reservations run on one calendar. Our loyalty program and customer
        profiles turned occasional players into weekly regulars.”
      </>
    ),
    initials: "MR",
    name: "Marcus Ray",
    role: "General Manager, CyberVault Game Zone",
  },
  {
    quote:
      "“We run gaming PCs alongside pool tables and two box cricket turfs. Having maintenance holds, shift revenue analytics, and repeat guest credits in one SaaS saved hours every day.”",
    initials: "KL",
    name: "Karin Lindqvist",
    role: "Co-Founder, Apex Arena & Sports Club",
  },
  {
    quote:
      "“The Velnix built the workflows around how venues actually operate—walk-in desk speed, prepaid online slots, customer history, and clear financial reporting without messy spreadsheets.”",
    initials: "DT",
    name: "David Tremblay",
    role: "Operations Director, Metro Play & Sports",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="customers"
      className="scroll-mt-[72px] lg:scroll-mt-20 bg-white border-b border-[#e2e8f0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="mb-12">
          <h2 className="font-display font-semibold text-[26px] sm:text-[30px] lg:text-[32px] leading-[1.2] tracking-[-0.02em] text-[#0f172a]">
            Built for disciplined venue owners
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-[#f8fafc] border border-[#e2e8f0] p-6 sm:p-8 flex flex-col justify-between h-full"
            >
              <blockquote className="font-normal text-[14px] leading-6 text-[#334155] tabular-nums mb-6">
                {item.quote}
              </blockquote>

              <div className="border-t border-[#e2e8f0] pt-4 flex items-center gap-3">
                <div className="size-10 bg-[#d1fae5] flex items-center justify-center shrink-0 font-display font-semibold text-[14px] leading-5 text-[#008744]">
                  {item.initials}
                </div>
                <div>
                  <div className="font-semibold text-[14px] leading-5 text-[#0f172a]">
                    {item.name}
                  </div>
                  <div className="font-normal text-[12px] leading-4 text-[#64748b]">
                    {item.role}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
