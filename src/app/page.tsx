import { SoftwareApplicationSchema } from "@/components/SoftwareApplicationSchema";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { PremiumSection } from "@/components/landing/PremiumSection";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { ClosingCTA } from "@/components/landing/ClosingCTA";
import { Footer } from "@/components/landing/Footer";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <FeatureShowcase />
        <PremiumSection />
        <Testimonials />
        <FAQ />
        <ClosingCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
      <SoftwareApplicationSchema />
    </>
  );
}
