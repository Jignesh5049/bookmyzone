import type { Metadata } from "next";
import { AssessmentAndFaqSection } from "@/components/AssessmentAndFaqSection";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import {
  HERO_SECTION_BG_STYLE,
  HeroPixelBackground,
} from "@/components/HeroPixelBackground";
import { FadeReveal, TextReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { PricingPlansSection } from "@/components/PricingPlansSection";
import { SectionDivider } from "@/components/SectionDivider";

export const metadata: Metadata = {
  title: "Pricing & Demo — BookMyZone by The Velnix",
  description:
    "Transparent cloud SaaS pricing for gaming cafes, game zones, pool halls, and box cricket turfs, plus on-site tours and remote demos.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar />

      <main className="flex-1 bg-white w-full">
        {/* Pricing Header Band */}
        <section className="relative overflow-hidden" style={HERO_SECTION_BG_STYLE}>
          <HeroPixelBackground />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-20">
            <div className="max-w-[740px]">
              <TextReveal
                immediate
                as="h1"
                text="Transparent SaaS pricing tailored to your floor."
                className="font-display font-semibold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.1] tracking-[-0.025em] text-[#0f172a] mb-5"
              />

              <FadeReveal immediate delay={0.2}>
                <p className="font-sans font-normal text-[16px] sm:text-[18px] leading-relaxed text-[#475569] max-w-[620px]">
                  Start with guided onboarding from The Velnix, run on any
                  counter tablet or browser with zero proprietary hardware
                  lock-in, and scale cleanly as you add zones or branches.
                </p>
              </FadeReveal>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Interactive Monthly / Annual Pricing Plans */}
        <PricingPlansSection />

        <SectionDivider />

        {/* Assessment Booking Cards & FAQ */}
        <AssessmentAndFaqSection />
      </main>

      <SectionDivider />
      <Footer />
      <BackToTopButton />
    </div>
  );
}
