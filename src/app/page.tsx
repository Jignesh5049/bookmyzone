import { AssessmentAndFaqSection } from "@/components/AssessmentAndFaqSection";
import { BackToTopButton } from "@/components/BackToTopButton";
import { BespokeArchitectureSection } from "@/components/BespokeArchitectureSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { SpotlightSection } from "@/components/SpotlightSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ValuePropsSection } from "@/components/ValuePropsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-white w-full">
        <HeroSection />
        <ValuePropsSection />
        <BespokeArchitectureSection />
        <SpotlightSection />
        <TestimonialsSection />
        <AssessmentAndFaqSection />
      </main>
      <Footer />
      <BackToTopButton />
    </>
  );
}
