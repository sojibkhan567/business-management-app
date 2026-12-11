import Banner from "@/components/landing/Banner";
import CTASection from "@/components/landing/CTASection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorks from "@/components/landing/HowItWork";
import PricingSection from "@/components/landing/PricingSection";
import Testimonials from "@/components/landing/Testimonials";

export default function Home() {
  return (
    <>
      <Banner />
      <FeaturesSection />
      <HowItWorks />
      <Testimonials />
      <PricingSection />
      <CTASection />
    </>
  );
}
