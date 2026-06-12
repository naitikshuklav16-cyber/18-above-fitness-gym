import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FreeTrialBanner } from "@/components/FreeTrialBanner";
import { TrustStats } from "@/components/TrustStats";
import { AboutSection } from "@/components/AboutSection";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { PricingSection } from "@/components/PricingSection";
import { GroupClasses } from "@/components/GroupClasses";
import { MidPageCTA } from "@/components/MidPageCTA";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { ContactSection } from "@/components/ContactSection";
import { MapSection } from "@/components/MapSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ExploreGym } from "@/components/ExploreGym";
import { TransformationSlider } from "@/components/TransformationSlider";

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <HeroSection />
      <FreeTrialBanner />
      <TrustStats />
      <AboutSection />
      <FacilitiesSection />
      <PricingSection />
      <GroupClasses />
      <ExploreGym />
      <TransformationSlider />
      <MidPageCTA />
      <Testimonials />
      <FAQ />
      <ContactSection />
      <MapSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}