# FJORDLINE · From the waterline to the fire

Homepage motion review · 31 December 2026 · production build `gYFpZXKHPPe09OQL_l0e5`

The lit window is the destination. Its outline grows out of the photographed cabin, bringing the viewer from the shore to a seat by the stove while **Explore stays** stays in reach.

## Visual comparison

These are browser captures of the same route at the same viewport sizes. Open the relative links from the extracted project to inspect the full-resolution images.

| Desktop · 1440 × 900 · before | Desktop · after |
|---|---|
| ![Original desktop hero](qa/v3/before/1440.jpg) | ![New three-line headline, waterline and cabin](qa/v3/after/1440.jpg) |

| Phone · 390 × 844 · before | Phone · after |
|---|---|
| ![Original phone layout](qa/v3/before/390.jpg) | ![New phone layout](qa/v3/after/390.jpg) |

The old two-line heading crossed the mountain ridge. Three shorter lines now keep the sunset open, and the warm italic line sits above the water. At 320 px a first pass brought the descenders too close to the roof. Reducing the height-based type cap and adjusting the scrim restored separation. Below the fold, the original repeated image and text pairs give way to a reading chair and dock diptych, staggered rooms, open water and a close-up of the evening meal.

| More comparisons | Before | After |
|---|---|---|
| 320 × 640 | [Phone](qa/v3/before/320.jpg) | [Phone](qa/v3/after/320.jpg) |
| 768 × 1024 | [Tablet](qa/v3/before/768.jpg) | [Tablet](qa/v3/after/768.jpg) |
| 1024 × 768 | [Landscape](qa/v3/before/1024.jpg) | [Landscape](qa/v3/after/1024.jpg) |
| Full desktop, motion reduced | [Archived baseline](qa/after/index-1440.jpg) | [Current](qa/v3/checks/after/index-1440.jpg) |
| Full phone, motion reduced | [Archived baseline](qa/after/index-390.jpg) | [Current](qa/v3/checks/after/index-390.jpg) |

The full-page comparisons use the existing reduced-motion archive and a matching new capture. A single screenshot of a sticky scene at scroll zero includes the height reserved for travel. The five shots below show what a visitor actually sees.

## Direction and choreography

**A · The waterline.** A thin brass reflection, a timber gable and a warm room. The preserved navigation and real headline sit over one panoramic photograph. The outline follows the window and then fills the screen. The roof echoes the mark already in the masthead.

**B · A travel journal.** Offset landscape prints would slide past a still headline, followed by alternating captions and details on ivory paper. That would make each activity easy to distinguish but would interrupt the continuous view from the shore. I chose A for its connection to the exact building and carried the print idea into the smaller editorial photographs.

### Arrival

The HTML carries the heading, links and navigation. The dark forest ground is usable [while the image is pending](qa/v3/scene/held.jpg). A successful decode starts the [brief first light](qa/v3/scene/light.jpg). Resource timing or a session flag can skip the entrance. Input, focus or scroll ends it immediately. A corrupt image gets the [480 px copy](qa/v3/scene/failure.jpg). If that also fails, the forest ground remains.

| Cue | Start | Duration and treatment |
|---|---|---|
| Reflection and landscape | Decode | Three hairlines draw for 520 ms each, 70 ms apart. The photo settles from 1.029× in 1040 ms on wide screens and 1.012× in 680 ms on small ones. |
| Horizon | Decode | A line grows out from the cabin over 520 ms and recedes from 440 to 840 ms on wide screens. |
| Headline | 90 ms | Whole lines move 12% of their own height, 6% on small screens, over 590 ms with a 75 ms stagger. Starting opacity is 80%. |
| Location and arrow | 240 and 320 ms | The location moves 8 px and the arrow moves 7 px. The button hit area stays still. |
| Hover and press | User input | Color responds in 160–180 ms, press in 130 ms. CSS handles interruption. The room image settles over 600 ms independently of its scroll mask. |

### Five frames of native scroll

At 1440 × 900, the existing sticky interval covers 522 px. The five vertices use the original 1672 × 941 photograph as a coordinate system. The SVG outline and the image mask share those vertices. The interior photograph has its own viewport crop so the stove remains visible [at 1024 px](qa/v3/scene/tablet-hearth.jpg). The copy and actions persist through all five frames. The original manual carousel remains available. The window transition belongs to the first slide.

| 0% | 25% | 50% | 75% | 100% |
|---|---|---|---|---|
| ![Shore](qa/v3/scene/0.jpg) | ![Lit glass](qa/v3/scene/25.jpg) | ![Threshold](qa/v3/scene/50.jpg) | ![Room entering](qa/v3/scene/75.jpg) | ![Fireside](qa/v3/scene/100.jpg) |
| Waterline | Window traced | Fire and cup | Room fills the frame | Quiet interior |
| 0 px | 131 px | 261 px | 392 px | 522 px |
| 0% interior opacity | 35.39% | 88.26% | 100% with partial mask | 100% open |

A linear scrub controls the outline, water, caption and small type shifts. The interior opacity eases out. Returning to each position reproduced the same mask, outline, depth and opacity, including zero after explicit initialization of the starting geometry. [Forward and reverse samples](qa/v3/scene/result.json)

Below 900 px wide or 690 px high, the photograph moves slightly in normal document flow. The reading chair and dock arrive in separate layers. Room crops open in sequence on desktop and individually on mobile. The kayak drifts across the viewport as the water heading settles. The dining image opens from both sides with a short diagonal movement of the berries. Reduced motion keeps all the content in document flow. No scrolling is intercepted.

## How the ten Ava V3 skills informed the work

The local V3 handbook, award evidence, creative interaction patterns, performance and accessibility guidance, production contract and test matrix informed the review. The local direction, cinematic scroll, loading and timing references supplied the shot planning and interruption checks.

| Skill | Applied decision |
|---|---|
| `ava-art-direction` | Chose the window over a journal layout after comparing the landscape, brand mark and useful first frame. |
| `ava-scroll-storytelling` | Mapped five reversible states to one short hold. Kept the original retreat anchor as a direct exit. |
| `ava-micro-interactions` | Gave links, arrows and room photos keyboard and press feedback. Kept click handling immediate. |
| `ava-loading-perceived-performance` | Used decode, session memory, input cancellation and a small secondary source. No progress counter or minimum delay. |
| `ava-media-art-direction` | Used the window coordinates, preserved responsive panorama sources and paired the suite listing with its actual interior. |
| `ava-typography` | Retained Newsreader and DM Sans. One semantic heading uses whole lines with space for italic descenders. |
| `ava-web-performance` | Loaded the scene module only for home motion. Requested the additional fire layer at low priority on wide screens. Kept Next Image for editorial frames. |
| `ava-responsive-rtl` | Used logical spacing, a separate portrait crop and in-flow motion on narrow screens. The existing site is English. |
| `ava-accessibility-hci` | Kept real links and buttons, visible focus, live preference changes and an immediately reachable CTA. |
| `ava-website-qa-release` | Rebuilt the baseline, compared desktop and mobile captures, exercised failure and reverse states and ran the existing route and booking checks. |

## Verification

Windows, headless Chromium 159.0.8154.113, Playwright, CSS pixels, default DPR 1. The repository harness passed intercepted requests to the production Next.js handler in process. There was no network or CPU throttling. This tests browser rendering and Next responses without a deployed server.

| Check | Observed outcome |
|---|---|
| Production and types | `npm run build` and `npm run typecheck` passed. Home remained a static App Router route. |
| [Layouts and links](qa/v3/checks/layouts.json) | Seven routes at 320, 390, 768, 1024, 1440 and 1920 px. 42 route and viewport combinations, 33 distinct internal URLs. No broken targets, missing images, horizontal overflow or detected overlap of the sampled controls. |
| SEO and access | Existing home title, description, link order, hero sources and loaded font names matched the baseline at five widths. SSR heading, description and social image checked. axe reported zero violations for the configured rules at 390 and 1440 px. At 1440 px doubling the root font size produced no horizontal overflow. |
| [Flows](qa/v3/checks/flows.json) and [interactions](qa/v3/checks/interactions.json) | Keyboard and emulated touch, carousel wrapping, menus, filters, gallery, focus return, legacy redirects and demo booking through confirmation, editing and restart passed. The headline and primary action were visible with JavaScript disabled. |
| [Media and lifecycle](qa/v3/scene/fallbacks.json) | At 390 px the CTA passed a browser hit test while the hero had zero natural width. Decode started the arrival once. Focus before decode prevented it. Corrupt WebP activated the backup and tapping the CTA reached Stays. Ten home → stays → Back cycles logged 20 releases with zero owned or detached triggers. |
| [Motion](qa/v3/checks/motion.json) | Wheel input, anchor navigation, resize, nine route changes and mid-scene reduction passed. The reduced view reverted to relative positioning and removed animated transforms and masks. Re-enabling restored the scene. The same-session reload emitted zero arrival marks. |
| Browser diagnostics | No console warnings, errors or uncaught exceptions in the passing runs. |

### Local timing observations

Three fresh browser contexts per condition at 1440 × 900, with 90 animation-frame intervals per run during a scripted down-and-back scroll after the entrance settled. Values show the median of three runs with the observed range in parentheses. The shift column sums layout-shift entries without recent input during this sample. It is a lab observation. [Before samples](qa/v3/before/results.json) · [After samples](qa/v3/after/results.json)

| Condition | First contentful paint, ms | p95 callback interval, ms | Shift sum | Tasks over 50 ms |
|---|---:|---:|---:|---:|
| Original, motion | 112 (104–200) | 7.5 (7.1–7.9) | 0.00234 | 0 |
| New, motion | 116 (96–184) | 7.1 (7.0–7.1) | 0.00437 (0–0.00437) | 1 at 51 ms |
| Original, reduced | 200 (104–200) | 7.8 (7.8–7.8) | 0 (0–0.00234) | 2 at 54 and 56 ms |
| New, reduced | 116 (104–124) | 7.7 (7.2–7.9) | 0.00437 | 0 |

The new hero has slightly higher measured shift in this sample. The small sample and overlapping paint ranges do not establish a speed improvement. The isolated homepage motion chunk measured 4,660 bytes on disk and 2,034 bytes with local gzip compression. That excludes the existing shared GSAP runtime. The original desktop and phone panoramas remain 235,602 and 139,282 bytes respectively.

## Candid review

These are internal design judgments on a ten-point scale.

| Dimension | Score | Reason and limitation |
|---|---:|---|
| Originality | 8.5 | The stroke traces this exact cabin. The supporting diptychs use a familiar editorial technique. |
| First load | 8 | Useful content survives delayed and broken media. Slow connections initially see a plain forest ground. |
| Scroll storytelling | 8.5 | The aperture connects exterior and hearth in both directions. The other carousel photographs have no matched portal. |
| Smoothness | 8 | Callback intervals were consistent here. A large animated polygon can still cost paint time on mobile GPUs. |
| Mobile usability | 8 | Touch controls and hierarchy survived the narrow tests. At 320 px there is limited room in the bottom control row. |

Physical phones, Safari, Firefox, screen readers, translated or RTL content, a fully offline browser and field performance remain unverified. Session replay was tested separately from true HTTP cache behavior because interception disables normal browser caching. No Lighthouse, FPS, field Web Vitals or award claim is made.

## Files and repeatability

The implementation lives in `app/page.tsx`, `app/home.css`, `components/Hero.tsx` and `components/homeMotion.ts`. The existing `components/motionEngine.ts` delegates the home branch to its own lazy module. No package, asset, booking, metadata or other route source changed. The separate pre-edit archive is `Fjordline-before-v3.zip` beside the workspace project. No deployment or push was performed.

From the project directory with the existing dependencies and Chrome or Edge available, run the following. Set `CHROME` to a browser executable if necessary. The copied regression runners keep their outputs under `qa/v3/checks` to preserve the earlier QA archive.

```sh
npm run build
npm run typecheck
node qa/home-scenes.mjs
node qa/home-fallbacks.mjs
node qa/home-v3.mjs after
node qa/v3/checks/screens.mjs
node qa/v3/checks/test.mjs
node qa/v3/checks/interactions.mjs
node qa/v3/checks/motion.mjs
```

