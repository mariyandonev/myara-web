import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
      </main>
      <StickyMobileCTA />
    </>
  );
}
