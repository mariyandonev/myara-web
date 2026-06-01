import { Container } from "@/components/ui/Container";
import { GradientGlow } from "@/components/ui/GradientGlow";
import { StoreBadges } from "@/components/ui/StoreBadges";

export function ClosingCTA() {
  return (
    <section id="closing" className="relative overflow-hidden py-24 sm:py-32">
      <GradientGlow />
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
            Take five minutes today.
            <br />
            <span className="text-accent">Thank yourself next month.</span>
          </h2>
          <p className="mt-5 text-lg text-text-muted">
            Free forever. Premium is optional. No bank login required.
          </p>
          <div className="mt-10">
            <StoreBadges size="lg" source="closing" />
          </div>
        </div>
      </Container>
    </section>
  );
}
