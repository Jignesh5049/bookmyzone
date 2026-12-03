import { AssessmentAndFaqSection } from "@/components/AssessmentAndFaqSection";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ScrollytellingShowcase } from "@/components/ScrollytellingShowcase";
import { SectionDivider } from "@/components/SectionDivider";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VenueGallerySection } from "@/components/VenueGallerySection";
import { VenuesShowcaseSection } from "@/components/VenuesShowcaseSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-white w-full">
        <HeroSection />
        <SectionDivider />
        <ScrollytellingShowcase />
        <SectionDivider />
        <VenuesShowcaseSection />
        <SectionDivider />
        <VenueGallerySection />
        <SectionDivider />
        <TestimonialsSection />
        <SectionDivider />
        <AssessmentAndFaqSection />
      </main>
      <SectionDivider />
      <Footer />
      <BackToTopButton />
    </>
  );
}
