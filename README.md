<div align="center">

<img src="public/assets/share.jpg" alt="Fjordline, a Nordic wilderness retreat at twilight" width="100%" />

# FJORDLINE
### Find your quiet.

**A cinematic digital experience for a fictional Nordic luxury retreat.**

Next.js · TypeScript · GSAP · Responsive editorial design

[**Live Demo ↗**](https://fjordline-retreat.vercel.app/)

[Explore the features](#experience) · [Run locally](#getting-started) · [Development notes](#documentation)

</div>

## The concept

An imagined retreat in the Lyngen Alps, where still water, warm interiors and tactile details tell a single story. Fjordline turns hospitality discovery into an immersive experience: visitors can explore accommodations, seasonal activities, dining and photography, then complete a realistic reservation demonstration.

This project is a portfolio concept, not a real hospitality business.

## Experience

- **Cinematic storytelling:** a scroll-controlled transition from fjord panorama to cabin interior, with layered parallax, feathered masks and reversible motion.
- **Seven complete routes:** home, stays, experiences, dining, journal, gallery and booking.
- **Interactive discovery:** accommodation filters, room galleries, season filters, keyboard-friendly lightboxes and an editorial journal.
- **Booking simulation:** date and guest validation, room capacity, sample availability, transparent NOK pricing, review, edit and confirmation.
- **Responsive art direction:** dedicated mobile hero artwork, Newsreader typography, DM Sans, warm ivory, forest green and copper accents.
- **Progressive enhancement:** meaningful server-rendered content, reduced-motion support, responsive images and visible focus states.

## V3 homepage update

A new architectural aperture follows the cabin outline and unfolds into the fireside interior as visitors scroll. The updated editorial composition, arrival choreography and responsive image reveals preserve all seven routes, booking simulation and existing assets. [See the V3 motion review and before/after evidence](AVA-V3-MOTION-REPORT.md).

## Visual preview

<img src="qa/v3/after/1440.jpg" alt="Desktop homepage with Nordic landscape and editorial typography" width="100%" />

| Stays | Booking |
| --- | --- |
| <img src="qa/after/stays-1440-fold.jpg" alt="Accommodation discovery" width="100%" /> | <img src="qa/after/book-1440-fold.jpg" alt="Reservation interface" width="100%" /> |

| Mobile homepage | Mobile gallery | Mobile booking |
| --- | --- | --- |
| <img src="qa/v3/after/390.jpg" alt="Mobile homepage" width="220" /> | <img src="qa/after/gallery-390-fold.jpg" alt="Mobile gallery" width="220" /> | <img src="qa/after/book-390-fold.jpg" alt="Mobile booking" width="220" /> |

[Desktop overview](qa/v3/checks/after/index-1440.jpg) · [Mobile overview](qa/v3/checks/after/index-390.jpg) · [Scroll transition](qa/v3/scene/50.jpg)

## Technology

| Layer | Implementation |
| --- | --- |
| Framework | Next.js App Router, React |
| Language | TypeScript |
| Motion | GSAP, ScrollTrigger, CSS transitions |
| Styling | Custom responsive CSS and design tokens |
| Media | next/image, optimized local WebP assets, local variable fonts |
| Verification | Playwright Core, axe-core, TypeScript |

## Getting started

Requires Node.js 22.14 or newer and npm.

```bash
git clone https://github.com/MohammadBorji83/Fjordline-Retreat.git
cd Fjordline-Retreat
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

For a production preview:

```bash
npm run build
npm run typecheck
npm start
```

No API key or database is required. The demo requires a running Next.js server (including for its dynamic booking route).

### Deploy on Vercel

Import the repository, select **Next.js**, and leave the root directory at the repository root. Use the default Next.js build and output settings. To enable public indexing, set the environment variable `SITE_URL` to the verified public HTTPS origin and redeploy. Without it, the preview intentionally uses noindex and blocks crawling.

## Project structure

```text
app/           App Router pages, shared layout, styles and metadata
components/    Navigation, booking, galleries, filters and motion
lib/           Typed content, availability rules, routes and SEO
public/assets/ Local imagery, font files and font licenses
qa/            Browser verification scripts, reports and screenshots
```

## Quality and verification

The local production verification covered seven routes across six viewport sizes (42 page-size combinations), booking interactions, motion lifecycle and reduced-motion behavior. Fourteen initial-state axe checks returned no violations for the selected rules. These are local observations, not live performance measurements or an accessibility certification.

```bash
npm run verify
```

The verification scripts use an installed Chromium browser. Set `CHROME` to its executable path when necessary. The QA adapter calls the production request handler in memory; network deployment and physical-device behavior require separate testing.

## Documentation

- [Design methodology and Ava skill report](AVA-SKILL-REPORT.md)
- [Production verification and limitations](TEST-REPORT.md)
- [Migration from the original HTML experience](MIGRATION.md)
- [Detailed development and booking guide](DEVELOPMENT.md)

The migration used the original 18-skill Ava design methodology, spanning design direction, editorial layout, typography, interaction, motion, responsiveness, accessibility and release QA.

## Assets and demo boundaries

The original concept documentation identifies the 13 photographs as generated specifically for Fjordline. They depict an imagined location. The project includes the original SVG brand mark and the licenses for [Newsreader](public/assets/newsreader-LICENSE.txt) and [DM Sans](public/assets/dm-sans-LICENSE.txt).

Room inventory, pricing, availability and contact interactions are fictional. No reservation, payment, email or personal data transmission occurs. The source code is distributed under the [MIT License](LICENSE). The included fonts retain their respective SIL Open Font Licenses.

---

<div align="center">

**Fjordline Retreat** · Portfolio project by [MohammadBorji83](https://github.com/MohammadBorji83)

</div>

