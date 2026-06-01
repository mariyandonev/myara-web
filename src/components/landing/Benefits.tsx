import { Container } from "@/components/ui/Container";
import { PhoneFrame } from "@/components/ui/PhoneFrame";

type Benefit = {
  title: string;
  body: string;
  screen: string;
  alt: string;
  premium?: boolean;
};

const benefits: Benefit[] = [
  {
    title: "See where your money actually goes.",
    body: "Beautiful category breakdowns. Spot leaks before they sink you.",
    screen: "/screenshots/analytics.svg",
    alt: "Analytics screen with category breakdown donut chart",
  },
  {
    title: "Hit your savings goals without thinking about it.",
    body: "Set a target. We do the math, nudge you, and throw confetti when you win.",
    screen: "/screenshots/goals.svg",
    alt: "Goals screen showing three savings goals with progress bars",
  },
  {
    title: "Never get blindsided by a subscription again.",
    body: "Every recurring charge in one place. Renewal reminders before you're billed.",
    screen: "/screenshots/subscriptions.svg",
    alt: "Subscriptions screen with renewal warning and list of active subs",
  },
  {
    title: "Know what next month looks like — before it arrives.",
    body: "Spending forecast learns from your habits and warns you before you overspend.",
    screen: "/screenshots/forecast.svg",
    alt: "Forecast screen showing projected spending and 6-month trend",
    premium: true,
  },
];

export function Benefits() {
  return (
    <section className="relative py-20 sm:py-28" id="benefits">
      <Container>
        <div className="space-y-24 sm:space-y-32">
          {benefits.map((b, i) => (
            <BenefitRow key={b.title} benefit={b} reverse={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function BenefitRow({ benefit, reverse }: { benefit: Benefit; reverse: boolean }) {
  return (
    <div
      className={`grid items-center gap-12 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="flex justify-center">
        <PhoneFrame src={benefit.screen} alt={benefit.alt} />
      </div>
      <div>
        {benefit.premium && (
          <span className="mb-4 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent">
            ✨ PREMIUM
          </span>
        )}
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
          {benefit.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-text-muted">{benefit.body}</p>
      </div>
    </div>
  );
}
