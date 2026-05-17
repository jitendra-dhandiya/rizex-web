import React from "react";
import HeroSection from "@/components/common/sections/heroSection";
import MapSectionCard from "@/components/common/sections/mapSection";
import FintechMeetingIllustration from "@/components/common/sections/meetingSection";
import FeaturesSection from "@/components/common/sections/featuresSection";
import ServicesGrid from "@/components/common/sections/servicesGrid";
import SecuritySection from "@/components/common/sections/securitySection";
import RetailerTestimonials from "@/components/common/sections/customersReview";
import AssociationsSection from "@/components/common/sections/associatesSection";
import CTASection from "@/components/common/sections/ctaSection";

const RootPage = () => {
  return (
    <main>
      {/* 1. Dark hero — text-first, KPI panel, zero slider */}
      <HeroSection />

      {/* 2. Trust strip — NPCI / BBPS / AePS / NSDL badges */}
      <AssociationsSection />

      {/* 3. Scale metrics — dark background KPI section */}
      <MapSectionCard />

      {/* 4. About/Platform pillars — who we are, split layout */}
      <FintechMeetingIllustration />

      {/* 5. Services — full portfolio grid cards */}
      <ServicesGrid />

      {/* 6. Why RizeXPay — 8 enterprise feature cards */}
      <FeaturesSection />

      {/* 7. Security & Compliance */}
      <SecuritySection />

      {/* 8. Testimonials — clean quote cards */}
      <RetailerTestimonials />

      {/* 9. CTA — conversion banner with contact */}
      <CTASection />
    </main>
  );
};

export default RootPage;
