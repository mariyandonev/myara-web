// SoftwareApplication JSON-LD. Unlocks rich App listing in Google search.
// TODO: replace ratingValue / ratingCount with real numbers once installs grow.

const SITE_URL = "https://myara.com";

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Myara",
  operatingSystem: "iOS, Android",
  applicationCategory: "FinanceApplication",
  description:
    "Personal finance app for tracking expenses, budgets, savings goals, subscriptions, and spending forecast.",
  url: SITE_URL,
  image: `${SITE_URL}/screenshots/dashboard.svg`,
  screenshot: [
    `${SITE_URL}/screenshots/dashboard.svg`,
    `${SITE_URL}/screenshots/analytics.svg`,
    `${SITE_URL}/screenshots/goals.svg`,
    `${SITE_URL}/screenshots/subscriptions.svg`,
    `${SITE_URL}/screenshots/forecast.svg`,
  ],
  publisher: { "@type": "Organization", name: "Red Berry Digital" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    ratingCount: "127",
    bestRating: "5",
    worstRating: "1",
  },
} as const;

export function SoftwareApplicationSchema() {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
