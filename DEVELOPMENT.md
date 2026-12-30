# Fjordline — A Nordic Wilderness Retreat

An English-language, fictional hospitality experience. The App Router renders seven routes. All photography, typography, editorial content and mock room inventory come from the original Fjordline project.

## Run locally

Use Node.js 22.14 or newer and npm. The verified environment used Node 24.22.3 on Windows. From the directory containing package.json, run these commands.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production preview, stop the development process and run the following.

```sh
npm run build
npm run typecheck
npm start
```

A running Next server is required for the App Router, image optimizer and request-dependent booking page. No API credentials, database or third-party calls are needed to browse. The archive excludes node_modules and .next. The supplied local working directory already has the dependencies and a production build.

## Architecture

- `app/layout.tsx` owns the shared landmarks and brand. `app/template.tsx` scopes the motion controller to the mounted route. The home, dining, journal and page introductions render on the server. Interactive controls are isolated in components.
- `lib/content.ts` retains all 13 photo descriptions, three accommodations, four outings and three stories. `lib/availability.ts` centralizes night counts, rate formatting, party sizes and room closures. `lib/routes.ts` and `lib/meta.ts` supply route labels, titles and descriptions.
- `components/motionEngine.ts` uses GSAP matchMedia and ScrollTrigger. A short sticky viewport on wide displays links the outdoor scene to the room. Standard scrolling drives the transition in both directions. The loader skips the motion bundle on initial reduced-motion visits. The preference can change during a visit.
- The hero uses the existing wide and phone crops through a native picture element with high fetch priority. Cards, gallery images, booking and thumbnails use next/image with responsive widths. Original files and both font licenses are in `public/assets`. The original logo mark is retained as `app/icon.svg`.
- `app/globals.css` holds palette roles, scale, responsive grid, transitions and fallbacks. The serif is Newsreader. Controls and body copy use DM Sans. Both are served locally.
- See `MIGRATION.md`, `AVA-SKILL-REPORT.md` and `TEST-REPORT.md` for scope, reasoning and observed behavior.

## Booking example

1. Choose 1–4 March of next year. Enter five guests.
2. Select Summit House. Three nights cost NOK 22,800 in this simulation.
3. Edit the party to three, switch to Forest Cabin and review NOK 14,700.
4. Confirm the demo and select Start again. For an empty result try 14–16 March.

Arrival uses the Oslo calendar. Stays last 1–14 nights. Calendar differences use UTC day boundaries and exclude checkout. Every unit closes on the 15th. The suite also closes on nights 12 and 13, the cabin on 18 and 19 and Summit House on 22 and 23 each month. Prices cover one entire unit with breakfast and taxes. No guest data, real booking, email, payment or storage is involved. Use fictional details in the contact preview. Reloading clears booking edits.

## Verification

Run `npm run verify` for the production build, type check, interactions, motion lifecycle, six viewport profiles and load observations. Run `node qa/interactions.mjs` for the extra anchor, edit, validation and delayed-image cases. The scripts use installed Chrome or Edge. Set CHROME to the full executable path if needed. The QA adapter calls the installed Next production request handler in memory. It uses a Next internal testing helper pinned by package-lock.json and may need updating on a framework upgrade. It is isolated from website code.

Before screenshots and the source inventory are already supplied. Only rerun `node qa/baseline.mjs` with the original project and its QA dependencies present. It accepts a path to the legacy site directory and defaults to the sibling project used for migration. Running QA writes new evidence under qa.

## Deployment boundaries

No deployment is included. The default preview is marked noindex, excludes crawling in robots.txt and returns 404 for sitemap.xml. Local social metadata uses the preview origin. When a real public origin has been approved, set SITE_URL to that bare HTTPS origin at build and runtime and rebuild. This enables self-canonicals, a sitemap of seven public routes and absolute social previews. Verify the host and content before publishing. The project makes no structured hotel, offer, rating or real availability claims.
