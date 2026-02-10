import Background from "@/components/landing/background";
import Hero from "@/components/landing/hero";
import FeatureSection from "@/components/landing/feature-section";
import HowItWorks from "@/components/landing/how-it-works";
import PricingSection from "@/components/landing/pricing-section";
import CtaSection from "@/components/landing/cta-section";
import { MotionDiv } from "@/components/ui/motion-div";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Full landing-page background */}
      <Background />

      {/* Page content */}
      <div className="relative z-10">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <Hero />
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <FeatureSection />
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <HowItWorks />
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <PricingSection />
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <CtaSection />
        </MotionDiv>
      </div>
    </div>
  );
}
