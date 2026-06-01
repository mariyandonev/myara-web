"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PhoneFrame } from "@/components/ui/PhoneFrame";

type Slide = { id: string; src: string; title: string; body: string };

const slides: Slide[] = [
  {
    id: "dashboard",
    src: "/screenshots/dashboard.svg",
    title: "Your money, at a glance.",
    body: "Open Myara. Within two seconds you know what you've spent, what's left, and where it went.",
  },
  {
    id: "analytics",
    src: "/screenshots/analytics.svg",
    title: "Beautiful breakdowns, instantly.",
    body: "Category donut, six-month trends, surfaced insights. No spreadsheet required.",
  },
  {
    id: "goals",
    src: "/screenshots/goals.svg",
    title: "Goals that keep themselves on track.",
    body: "Set a target and a date. Myara nudges you if you're slipping and celebrates when you win.",
  },
  {
    id: "subs",
    src: "/screenshots/subscriptions.svg",
    title: "Every subscription, in one place.",
    body: "What you pay, when it renews, and the ones you'd quietly forgotten about.",
  },
  {
    id: "forecast",
    src: "/screenshots/forecast.svg",
    title: "Tomorrow you, today.",
    body: "Spending forecast learns your habits and tells you what next month is probably going to look like.",
  },
];

export function FeatureShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative bg-bg-alt" id="feature-showcase">
      <Container>
        {/* Desktop: sticky phone left, scrolling copy right */}
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="sticky top-24 flex h-[calc(100vh-6rem)] items-center justify-center">
              <PhoneStack progress={scrollYProgress} />
            </div>
          </div>
          <div>
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="flex min-h-[100vh] flex-col justify-center py-16"
              >
                <h3 className="text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
                  {slide.title}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-text-muted">
                  {slide.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile fallback: vertical stack */}
        <div className="space-y-20 py-20 lg:hidden">
          {slides.map((slide) => (
            <div key={slide.id} className="flex flex-col items-center gap-8 text-center">
              <PhoneFrame src={slide.src} alt={slide.title} />
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-text-primary">
                  {slide.title}
                </h3>
                <p className="mt-3 text-text-muted">{slide.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PhoneStack({ progress }: { progress: MotionValue<number> }) {
  return (
    <div
      className="relative aspect-[9/19.5] w-[300px]"
      style={{
        borderRadius: 40,
        padding: 10,
        background: "linear-gradient(180deg, #1B2540 0%, #0B1428 100%)",
        boxShadow:
          "0 30px 60px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06) inset",
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden"
        style={{ borderRadius: 32, background: "#070F1F" }}
      >
        {slides.map((slide, i) => (
          <ScreenLayer
            key={slide.id}
            src={slide.src}
            alt={slide.title}
            progress={progress}
            index={i}
            total={slides.length}
          />
        ))}
        <div
          aria-hidden
          className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80"
        />
      </div>
    </div>
  );
}

function ScreenLayer({
  src,
  alt,
  progress,
  index,
  total,
}: {
  src: string;
  alt: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const segment = 1 / total;
  const center = (index + 0.5) * segment;
  const fadeIn = Math.max(0, center - segment);
  const fadeOut = Math.min(1, center + segment);
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const opacity = useTransform(
    progress,
    [fadeIn, center, fadeOut],
    [isFirst ? 1 : 0, 1, isLast ? 1 : 0],
  );
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <Image src={src} alt={alt} fill sizes="300px" className="object-cover" />
    </motion.div>
  );
}
