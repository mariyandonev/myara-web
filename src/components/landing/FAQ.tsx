import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type Item = { q: string; a: ReactNode };

const items: Item[] = [
  {
    q: "Is my data safe? Do you see my bank account?",
    a: (
      <>
        No. Myara never asks for your bank credentials and never connects to your bank. You log your
        spending manually — fast, but private. Your data lives encrypted on your device and in our
        servers, and we don't sell or share it. Full details in our{" "}
        <Link href="/privacy" className="text-accent underline-offset-2 hover:underline">
          privacy policy
        </Link>
        .
      </>
    ),
  },
  {
    q: "Is it really free?",
    a: (
      <>
        Yes. The core app — expenses, budgets, goals, subscriptions — is free forever. Premium
        unlocks the spending forecast, smart budget analysis, and removes limits. It's optional and
        you can use Myara without it for as long as you want.
      </>
    ),
  },
  {
    q: "Does my data sync between iOS and Android?",
    a: (
      <>
        Not today. Each install has its own data, and we don't currently sync across platforms. If
        cross-platform sync matters to you, let us know — it's on our roadmap but not shipped.
      </>
    ),
  },
  {
    q: "Can I export my data?",
    a: (
      <>
        Yes. Export to CSV from the More tab anytime. Your data is yours; we don't lock you in.
      </>
    ),
  },
  {
    q: "What languages do you support?",
    a: (
      <>
        Today: English, German, Spanish, French, and Bulgarian. More are coming based on where new
        installs come from.
      </>
    ),
  },
  {
    q: "How do I cancel premium?",
    a: (
      <>
        Through your App Store or Google Play subscription settings — same place you'd cancel any
        other subscription. We don't hold onto you. See our{" "}
        <Link href="/terms" className="text-accent underline-offset-2 hover:underline">
          terms
        </Link>{" "}
        for details.
      </>
    ),
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <Container>
        <h2 className="text-center text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Questions, answered.
        </h2>
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-border overflow-hidden rounded-[16px] border border-border bg-bg-card/60">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-text-primary transition-colors hover:bg-bg-alt/40">
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className="shrink-0 text-text-muted transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="px-6 pb-5 text-text-muted">{item.a}</div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
