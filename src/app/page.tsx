import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import CelebrationsSection from "@/components/home/CelebrationsSection";
import VenuesSection from "@/components/home/VenuesSection";
import DiningSection from "@/components/home/DiningSection";
import AmenitiesSection from "@/components/home/AmenitiesSection";
import InstagramSection from "@/components/home/InstagramSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <VenuesSection />
      <CelebrationsSection />
      <DiningSection />
      <AmenitiesSection />
      <InstagramSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
