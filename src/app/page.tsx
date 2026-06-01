import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <FeatureShowcase />
      </main>
      <StickyMobileCTA />
    </>
  );
}
