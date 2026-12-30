# Production verification

**31 December 2026 · Asia/Tehran · Windows · Node 24.22.3 · Next.js 16.5.3 · React 19.3.1 · GSAP 3.15.1 · TypeScript 5.9.3 · Chrome 159.0.8154.113**

## Test method

The original HTML was opened in headless Chrome from local files before conversion. The final application was opened in Chrome through Playwright with the built Next production handler. Direct loopback requests were denied by this environment with EACCES. The test adapter transports requests and response bytes in memory, including App Router navigation, JavaScript, the image optimizer and request-dependent booking. The tests execute the production UI. Network throughput, TCP behavior and a separate next start connection were outside this test.

## Results

| Check | Observation | File |
| --- | --- | --- |
| Build and types | Production webpack build and separate tsc --noEmit completed successfully. Six content pages prerender. Booking reads request parameters at render time. | qa/verify.log |
| Source integrity | All 47 original site files matched the previous archive. All 34 copied assets matched their original checksums. | qa/original.json |
| Routes | Seven pages, seven legacy redirects, 33 distinct internal URL combinations, anchors, 404, local robots and absence of public sitemap verified. | qa/layouts.json, qa/flows.json |
| Layout | 42 page-size combinations. No reported horizontal overflow, failed image decodes or overlaps in the measured control groups. Visual review covered every page at 1440 and 390. | qa/overview-1440.jpg, qa/overview-390.jpg |
| Controls | Carousel wraparound, mobile menu, empty filters and reset, room photos, season filtering, modal keys, Escape and focus return, FAQ and local contact validation passed. | qa/flows.json, qa/interactions.json |
| Booking | Completed the demo at 1440, 390 and 320. Tested past, empty, reversed and excessive dates, closed nights, party constraints, editing and restart. Additional tests changed dates and room with motion on. | qa/after/review-390.jpg, qa/after/confirmed-320.jpg |
| Animation | At 1440 × 900 the room overlay reached 0.5616 opacity at scroll position 320 on the way down and back, and 1 at 522. All nine route releases reported zero owned and zero detached ScrollTriggers. | qa/motion.json |
| Reduced motion | Tested initial reduced motion, live changes and a desktop-to-mobile resize. The sticky scene became ordinary content on mobile. | qa/motion.json |
| Accessibility | Fourteen initial-state axe runs covering selected WCAG A and AA tags returned zero violations. Desktop root text at 200% had no page-width overflow. The three settled hero scenes were sampled at all six widths. | qa/layouts.json and qa/contrast.json |
| Loading | Hero heading and action were present with JavaScript disabled and with phone artwork delayed. The delayed asset decoded after release. | qa/after/slow-hero.jpg |
| Browser diagnostics | No recorded uncaught page errors, console errors or warning entries in the final browser suites. | Error arrays in qa JSON files |

Viewport sizes were 320×640, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. The comparison folders contain 28 original and 44 final captures. The matching first-fold and full-page pairs use reduced motion to show the settled composition. The additional panorama, crossing, interior, lightbox and menu captures use motion.

## Loading observations

Three fresh Chrome contexts per profile, the same production handler, no CPU throttling, a 2.1 s observation window after load and a potentially warm OS and image optimizer cache. LCP here is a local PerformanceObserver observation. The final reported candidate was a heading span in all six runs. Payloads sum response bodies received by the harness. They include scripts, assets and background requests. They are uncompressed local body sizes, distinct from real transfer.

| Profile | First Next build LCP median (range), ms | Final median (range), ms | First → final body bytes | Maximum shift sum |
| --- | --- | --- | --- | --- |
| 1440×900 | 172 (88–444) | 176 (116–412) | 1,298,529 → 1,233,981 | 0.00235 |
| 390×844 | 164 (144–172) | 152 (144–204) | 1,039,267 → 1,023,377 | 0 |

The initial comparison refers to an earlier Next build before prefetch and animation refinements. Timing variation is substantial. The desktop body sum exceeded 1 MiB. The separately gzip-compressed script estimate was 199,809 bytes, about 195 KiB. One desktop trial recorded long tasks of 69 and 83 ms and another 63 and 73 ms. No mobile long task was observed in the sampled windows. See qa/first-build.json and qa/performance.json for request details.

## Refinements and limits

A visible edge during the cabin transition was replaced with a feathered mask. Navigation prefetch was reduced while retaining the main stay link. The final run repeated production verification after these changes.

Physical devices, Safari, Firefox, assistive-technology sessions, complete keyboard-only entry of native dates, browser-level zoom, every animated frame, a public origin and the public sitemap branch remain unverified. Pixel sampling and axe are partial checks. This is not a WCAG certification. There are no Lighthouse scores, field Core Web Vitals, real booking, outbound contact, payment, deployment or GitHub push.
