import { Container } from "@/components/ui/Container";
import { GradientGlow } from "@/components/ui/GradientGlow";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { hero, trustStrip } from "@/lib/copy";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <GradientGlow />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
              {hero.subhead}
            </p>

            <div className="mt-8">
              <StoreBadges size="lg" source="hero" />
            </div>

            <p className="mt-4 text-sm text-text-subtle">{hero.reassurance}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span aria-hidden className="text-accent">
                  ★★★★★
                </span>
                <span className="font-mono tabular font-semibold text-text-primary">
                  {trustStrip.rating}
                </span>
                <span className="text-text-muted">{trustStrip.ratingLabel}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono tabular font-semibold text-text-primary">
                  {trustStrip.installs}
                </span>
                <span className="text-text-muted">{trustStrip.installsLabel}</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div
              className="origin-center transition-transform"
              style={{ transform: "rotate(6deg)" }}
            >
              <PhoneFrame
                src="/screenshots/dashboard.svg"
                alt="Myara dashboard showing monthly spending, top categories, and savings goal progress"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
