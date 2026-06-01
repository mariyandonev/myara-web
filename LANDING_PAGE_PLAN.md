# Myara Landing Page — Conversion-Focused Marketing Site

## Context

Myara is a polished React Native/Expo personal finance app (expense + budget + goals + subscriptions + spending forecast), monetized via RevenueCat, live on both App Store and Google Play. No marketing site exists yet — downloads are entirely driven by store search and word of mouth.

We need a landing page whose **single job is to convert visitors into App Store / Play Store installs**, while ranking for queries like "expense tracker app", "budget app", "subscription tracker" and giving the brand a real home on the web. The page is also a place to send paid traffic, App Store referral links, and press.

Design is anchored to the existing app brand: dark navy `#070F1F` background, golden-orange `#F5A623` accent, JetBrains Mono for numbers, generous rounded corners, subtle glassmorphism — so first impression matches what the user gets after install (message match).

## Stack & Project Setup

**New, separate Git repository** — `myara-web` — completely independent from the `MyaraApp` repo. The marketing site has its own lifecycle, deploy cadence, contributors, and dependency tree; nothing about it should touch the React Native app's CI, install times, or release process.

- **Next.js 15** (App Router) + TypeScript + React 19
- **Tailwind CSS v4** (mirrors NativeWind conventions already used in the app)
- **Framer Motion** for tasteful scroll/hover animation (don't over-do it)
- **next/image** + **next/font** (JetBrains Mono self-hosted, Inter for UI)
- Deploy: **Vercel** with `myara.com` apex + `www` redirect
- Local path while developing: `~/dev/myara-web` (sibling to `~/dev/MyaraApp`, not nested)

Repo layout:
```
myara-web/
  package.json, next.config.ts, tsconfig.json, tailwind.config.ts, postcss.config.mjs
  README.md                    — local dev + deploy notes
  src/app/
    layout.tsx                 — fonts, theme, viewport, root meta
    page.tsx                   — landing composition (sections)
    globals.css                — tailwind + tokens
    privacy/page.tsx           — renders privacy.md (gray-matter + react-markdown)
    terms/page.tsx             — renders terms.md
    opengraph-image.tsx        — dynamic OG via @vercel/og (Edge runtime)
    robots.ts, sitemap.ts
  src/content/
    privacy.md                 — copied from MyaraApp/PRIVACY.md
    terms.md                   — copied from MyaraApp/TERMS.md
  src/components/landing/
    Header.tsx                 — minimal, sticky, logo + single CTA
    Hero.tsx                   — headline, USP, dual store CTA, phone mockup
    SocialProofStrip.tsx       — rating, install count, press logos
    Benefits.tsx               — 4 alternating benefit/feature rows w/ screenshots
    FeatureShowcase.tsx        — scroll-tied phone mockup walkthrough
    PremiumSection.tsx         — soft upgrade pitch (forecast, AI, unlimited)
    Testimonials.tsx           — real App Store quotes with name + rating stars
    FAQ.tsx                    — objection-handler accordion
    ClosingCTA.tsx             — restate USP, repeat dual badges
    StickyMobileCTA.tsx        — appears after hero scrolls off on mobile
    Footer.tsx                 — legal, support, social, lang switcher stub
  src/components/ui/
    StoreBadges.tsx            — smart iOS/Android detection, official assets
    PhoneFrame.tsx             — iPhone 15 Pro frame wrapping an <Image>
    Section.tsx, Container.tsx, GradientGlow.tsx
  src/lib/
    tokens.ts                  — ported from MyaraApp/theme/index.ts (hand-copied)
    analytics.ts               — Vercel Analytics (no cookies)
    storeLinks.ts              — App Store + Play Store URLs in one place
    copy.ts                    — headline/CTA strings (A/B-test ready)
  public/
    logo.svg, wordmark.svg, favicon.ico
    badges/app-store.svg, badges/play-store.svg   (official Apple/Google assets)
    screenshots/               — framed mockups: dashboard, analytics, goals, subs, forecast
    og.png                     — fallback OG
```

**Cross-repo assets — how to handle without coupling the repos:**

- **Privacy & Terms:** copy `PRIVACY.md` / `TERMS.md` into `src/content/` as `privacy.md` / `terms.md`. The web versions become the **public canonical source** (legal needs a stable URL). Add a one-line note at the top of `MyaraApp/PRIVACY.md` and `TERMS.md`: *"Canonical version: https://myara.com/privacy"*. When you update one, update the other in the same PR pair — small price for repo independence.
- **Design tokens:** hand-port the values from `MyaraApp/theme/index.ts` into `myara-web/src/lib/tokens.ts`. The palette has changed ~twice ever; manual sync is fine. No npm package, no submodule.
- **Screenshots:** export from the running app (iOS Simulator → File → Save Screen) and check the framed PNGs into `myara-web/public/screenshots/`. Refresh once per app release.
- **Logos / icons:** copy the SVGs into `myara-web/public/`. These rarely change.

## Page Anatomy (apply Unbounce checklist + brand)

Each section is conversion-justified. Sections marked **(above fold)** must render with the hero on a 1440×900 desktop and 390×844 mobile.

### 1. Header — minimal, distraction-free **(above fold)**
- Left: Myara wordmark only
- Right: single "Download" anchor → scrolls to hero CTA (no nav menu — single conversion goal)
- Becomes solid `#070F1F/90` with backdrop-blur after 8px scroll

### 2. Hero — **the only thing that matters above the fold** **(above fold)**
- **Headline (USP), benefit-led, ~7 words:**
  - Recommended: **"Money, finally on your side."**
  - Alts to A/B test: "Spend less. Save more. Without the spreadsheet." / "Your money, beautifully tracked."
- **Sub-headline (~18 words):** *"Track every expense, hit your savings goals, and see next month coming — all in one calm, beautiful app."*
- **Primary CTA row:** Official App Store badge + Google Play badge, side by side. On mobile, detect UA and put the matching badge first.
- **Reassurance line under CTA:** *"Free forever. Premium is optional. No bank login required."* — kills the three biggest install objections in one line (price, privacy, friction).
- **Hero visual:** A floating iPhone mockup (slight 6° tilt) showing the dashboard, with a golden radial glow `#F5A623 @ 12%` behind it. Use a real screenshot, not a render.
- **Trust micro-strip directly under hero:** ★★★★★ rating, "X,000+ installs", "Featured on …" (placeholder until real).

### 3. Social Proof Strip
Thin band: large rating number, count, and 2–3 press/blog logos. Cite real numbers only — if we don't have logos yet, ship without and add later.

### 4. Benefits (4 alternating rows, image ↔ copy)
Lead with benefit, support with feature. One screenshot per row, in a phone frame.

1. **"See where your money actually goes."** → Analytics screen. *Beautiful category breakdowns. Spot leaks before they sink you.*
2. **"Hit your savings goals without thinking about it."** → Goals screen. *Set a target. We do the math, nudge you, and throw confetti when you win.*
3. **"Never get blindsided by a subscription again."** → Subscriptions screen. *Every recurring charge in one place. Renewal reminders before you're billed.*
4. **"Know what next month looks like — before it arrives."** → Forecast screen. *Spending forecast learns from your habits. (Premium ✨)* — this row doubles as a soft premium hook.

### 5. Feature Showcase — sticky-phone scroll
Sticky iPhone on left, copy blocks scrolling on right. As user scrolls, the phone screen crossfades between dashboard → budgets → goals → subs → forecast. Pure CSS + Framer Motion `useScroll`. Falls back gracefully on mobile to a vertical stack.

### 6. Premium Section — soft pitch, not a pricing page
- Title: **"Free is great. Premium is magic."**
- Two-column: left = three premium hero features (Forecast, Smart Budget Analysis, Unlimited budgets/goals/subs), right = single golden CTA button **"See premium →"** linking to App Store deep-link to the in-app premium screen.
- Do **not** repeat the App Store pricing here — RevenueCat handles it in-app and prices vary by region.

### 7. Testimonials
3 real App Store reviews. Real name, real rating, real date. Authentic > polished. If we don't have enough yet, ship with 1–2 and grow it — never fabricate.

### 8. FAQ — objection killer
Accordion. Pre-empt the actual reasons people don't install:
- Is my data safe? Do you see my bank account?
- Is it really free?
- Does it sync between iOS and Android? (no — be honest)
- Can I export my data?
- What languages do you support?
- How do I cancel premium?

Link each answer to the relevant section of `/privacy` or `/terms` where applicable.

### 9. Closing CTA
Repeat hero CTA, restate USP. *"Take five minutes today. Thank yourself next month."* + dual store badges, centered.

### 10. Footer
Legal (Privacy, Terms), Support (mailto:info@myara.com), Social (X, Instagram if exists), Language selector stub, copyright "© 2026 Red Berry Digital".

### Mobile-only: Sticky bottom CTA
After hero scrolls out, show a thin fixed bar at bottom: **"Get Myara — Free"** + small store icon for the visitor's OS. Highest-impact mobile conversion lever per Unbounce.

## Brand Application (single source of truth in `src/lib/tokens.ts`)

Mirror from `/Users/mariyandonev/dev/MyaraApp/theme/index.ts`:

- Bg: `#070F1F`. Section alt: `#0B1428`. Card surface: `#101A30` with 1px `#1E2A44` border.
- Accent: `#F5A623`. Hover: `#FFB938`. CTA text on accent: `#070F1F` (high contrast).
- Text: `#F8FAFC` primary, `#94A3B8` muted, `#64748B` subtle.
- Font: Inter for UI, JetBrains Mono for every number on the page (rating, install count, prices if shown). Number tabular-nums.
- Radius scale: `12 / 16 / 24`. Buttons: `12px`. Cards: `16px`. Phone frames: `40px`.
- Subtle glassmorphism via `backdrop-blur-xl` on header + sticky bar (matches in-app `expo-blur`).
- Hero glow: radial gradient `from-[#F5A623]/12 via-transparent to-transparent`.

## Conversion Rules Baked In

- **Single goal:** App install. No nav menu, no blog link, no "Learn more" rabbit holes above the fold.
- **Above-the-fold completeness:** headline + USP + dual CTA + hero visual must all fit on a 13" laptop.
- **Buttons look like buttons:** official store badges (high-contrast, unmissable). No ghost buttons for the primary CTA.
- **Smart device detection** in `StoreBadges.tsx`: iOS visitors see Apple badge first/larger, Android visitors see Google first/larger.
- **Message match:** the visual language of the page IS the visual language of the app — same navy, same gold, same JetBrains Mono numbers. Visitors feel "this is the same thing" the instant they install.
- **Scannable copy:** every section title is benefit-led and reads at a glance. No paragraphs over 3 lines.
- **Mobile-first build order:** start at 390px, expand up. 83% of visits will be mobile.
- **Performance budget:** LCP < 2.0s, CLS < 0.05, no third-party JS in the critical path. Use `next/image` with `priority` on hero, AVIF/WebP, blur placeholders. Lazy-load every section below the fold.
- **SEO:** `SoftwareApplication` JSON-LD with rating, screenshots, OS support → unlocks rich App listing in Google search. OG + Twitter card meta. Sitemap + robots.
- **Analytics:** Vercel Analytics (privacy-friendly, no banner needed) + click events on every store badge so we can measure attribution by section (hero / closing / sticky-mobile).
- **A/B-test ready:** headline + primary CTA copy come from `src/lib/copy.ts` constants — easy to swap behind a Vercel edge config flag later.

## Out of Scope (explicit)

- Blog, changelog, comparisons, pricing page — none of these convert better than store-deeplink for a finance app; revisit after first 5k visitors.
- Email waitlist — not needed since app is live; would just split conversion intent.
- Multi-language landing on day 1 — ship English, add `de / es / fr / bg` after we see geo split in analytics.

## Verification

1. `cd ~/dev/myara-web && pnpm install && pnpm dev` → open `http://localhost:3000`. Walk every section on mobile (390×844) and desktop (1440×900) emulation.
2. Click each store badge — confirm correct App Store / Play Store URLs from `storeLinks.ts` open in a new tab.
3. Scroll past hero on mobile → confirm sticky CTA appears with correct OS badge.
4. `pnpm build && pnpm start` → run Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.
5. Validate OG: paste preview URL into `cards-dev.twitter.com/validator` and `opengraph.xyz` — confirm correct title, image, description.
6. Validate `SoftwareApplication` JSON-LD via Google's Rich Results Test.
7. `/privacy` and `/terms` render `src/content/*.md` without drift vs. the in-app versions.
8. Verify no console errors on load.
9. Vercel preview deploy → run Lighthouse against the preview URL (more accurate than localhost).

## Suggested Delivery Order

1. Create the `myara-web` GitHub repo and scaffold Next.js app + tokens + fonts + layout shell (1 PR).
2. Hero + Header + StoreBadges + sticky mobile CTA — ship this alone if needed; it's already a conversion landing page (1 PR).
3. Benefits + FeatureShowcase (1 PR).
4. PremiumSection + Testimonials + FAQ + ClosingCTA + Footer (1 PR).
5. SEO, OG image, sitemap, JSON-LD, analytics, privacy/terms routes (1 PR).
6. Wire `myara.com` DNS to Vercel, set redirects (final step).
