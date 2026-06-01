# myara-web

Marketing site for [Myara](https://myara.com) — the personal finance app.

Conversion-focused landing page whose single job is to drive App Store / Play Store installs. See `LANDING_PAGE_PLAN.md` for the full plan.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- next/font (Inter + JetBrains Mono, self-hosted by Next)
- Deploys to Vercel

## Local dev

```bash
pnpm install   # or npm install
pnpm dev       # http://localhost:3000
pnpm typecheck
pnpm build && pnpm start
```

## Layout

```
src/
  app/
    layout.tsx     fonts, viewport, root meta
    page.tsx       landing composition (sections land here)
    globals.css    Tailwind v4 import + @theme tokens
  lib/
    tokens.ts      ported from MyaraApp/theme/index.ts
```

## Brand tokens

Hand-ported from `~/dev/MyaraApp/theme/index.ts`. Source of truth lives in `src/lib/tokens.ts` and the `@theme` block in `globals.css`. The app's palette has changed ~twice ever; manual sync is fine.
