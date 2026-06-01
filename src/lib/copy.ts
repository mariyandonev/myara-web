// Headline + CTA strings live here so they're A/B-testable behind an edge flag
// without touching component code.

export const hero = {
  headline: "Money, finally on your side.",
  subhead:
    "Track every expense, hit your savings goals, and see next month coming — all in one calm, beautiful app.",
  reassurance: "Free forever. Premium is optional. No bank login required.",
  ctaPrimary: "Download",
} as const;

export const trustStrip = {
  rating: "4.8",
  installs: "10,000+",
  installsLabel: "installs",
  ratingLabel: "App Store rating",
} as const;
