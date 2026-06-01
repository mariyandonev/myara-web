import { Container } from "@/components/ui/Container";
import { TrackedAnchor } from "@/components/ui/TrackedAnchor";
import { storeLinks } from "@/lib/storeLinks";

const features = [
  {
    title: "Spending forecast",
    body: "See what next month will probably cost — and what's quietly creeping up.",
  },
  {
    title: "Smart budget analysis",
    body: "Myara reads your habits and suggests budgets that actually fit your life.",
  },
  {
    title: "Unlimited everything",
    body: "Budgets, goals, subscriptions, categories — no caps, no nags.",
  },
];

export function PremiumSection() {
  return (
    <section id="premium" className="relative py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent">
              ✨ PREMIUM
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
              Free is great. Premium is magic.
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              Unlock the features that turn Myara from a tracker into a quiet co-pilot.
            </p>
            <div className="mt-8">
              <TrackedAnchor
                href={storeLinks.premiumDeepLink}
                target="_blank"
                rel="noopener"
                data-source="premium"
                track={{ store: "premium", source: "premium" }}
                className="inline-flex items-center gap-2 rounded-[12px] bg-accent px-6 py-3 text-base font-semibold text-accent-text transition-colors hover:bg-accent-hover"
              >
                See premium <span aria-hidden>→</span>
              </TrackedAnchor>
            </div>
            <p className="mt-3 text-xs text-text-subtle">
              Opens the App Store. Pricing varies by region.
            </p>
          </div>

          <ul className="space-y-4">
            {features.map((f) => (
              <li
                key={f.title}
                className="rounded-[16px] border border-border bg-bg-card/60 p-5"
              >
                <h3 className="text-lg font-semibold text-text-primary">{f.title}</h3>
                <p className="mt-1 text-text-muted">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
