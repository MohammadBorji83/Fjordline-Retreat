# Fjordline migration · AVA design review

The project used the original Ava Web Design Lab manifest, the 50-site audit, the verification protocol and the practice sections of the 18 requested SKILL.md files in the supplied Ava folder. All 18 informed the migration. The existing retreat remains the visual source.

## Direction

The visitor should be able to picture a stay and check a sample price. Two existing directions informed the result. The waterline study is wide, cool, cinematic, dark, remote and still. It uses the mountain silhouette, a warm window and a large low-weight headline. The interior study is warm, quiet, tactile, precise, spare and intimate. It pairs an oak reading chair with a short introduction and uses ivory pages for comparison. The scroll from one to the other carries the central idea of the retreat. The room information stays in ordinary document order.

Audit examples 01 and 11 informed a single visual subject and two actions. The blank first-frame caveat from 21 and 50 led to a readable static opening. Examples 22–25 and 41 informed practical reservation access, 06 and 26 informed the working demonstration, and 31 and 40 informed the journal and captions. No benchmark imagery or layouts were imported.

## Decisions and evidence

Evidence paths refer to the qa directory. TEST-REPORT.md explains the limitations of each check.

| Original skill | Effect on the migration | Evidence |
| --- | --- | --- |
| ava-art-direction | Preserve the gable, waterline, warm cabin, hero lettering and exterior-to-interior sequence. | before/index-1440-fold.jpg, after/panorama.jpg, after/interior.jpg |
| ava-layout-composition | Keep alternating pairs and the full-width stays. Offset the secondary gallery column on desktop. Use one column on phones. | overview-1440.jpg, overview-390.jpg and layouts.json |
| ava-typography | Local Newsreader upright and italic with DM Sans. Preserve word boundaries in the two heading masks. Add editorial initials to journal bodies. | after/journal-1440.jpg, loaded font counts and 200% root text checks |
| ava-color-design-system | Keep warm paper, forest ink and copper labels. Use contrasting borders, focus rings and written errors. | contrast.json gives 13.56 to 1 for ink, 6.19 for muted text, 6.23 for copper and 3.80 for field edges on paper. |
| ava-media-art-direction | Match all original asset hashes. Keep dedicated phone artwork. Use Next responsive variants for room images, thumbnails and lightboxes. | original.json, screens.mjs, performance.json |
| ava-navigation-information-architecture | Preserve anchors, query preferences and the relationship between menu links, booking and support. Redirect all seven former HTML URLs. | flows.json, layouts.json, interactions.json |
| ava-scroll-storytelling | Use a single 58 svh sticky hold on large displays. The water, sky, copy and room move at separate rates with a soft mask. | motion.json and after/crossing.jpg |
| ava-micro-interactions | Apply 160 ms control feedback, 240 ms stage entry, directional affordances, active selection and a 180 ms dialog exit. | after/lightbox.jpg, after/review-390.jpg, interactions.json |
| ava-loading-perceived-performance | Render a readable hero and links before scripts or photography arrive. Prioritize a responsive hero, reserve media proportions and defer motion. | after/slow-hero.jpg and no-script check in flows.json |
| ava-web-performance | Use static pages for six routes. Restrict speculative menu prefetch and import GSAP on demand. | first-build.json and performance.json |
| ava-technical-seo | Unique titles and descriptions, social preview, correct language and landmarks. Enable sitemap and canonical tags only with a configured public origin. | layouts.json, flows.json and lib/meta.ts |
| ava-responsive-rtl | Preserve the English LTR brief. Keep a distinct portrait crop, larger menu hit area and vertically ordered booking form. RTL content was outside scope. | 42 viewport cases and after/menu.jpg |
| ava-accessibility-hci | Use native dialogs, date fields and semantic disclosures. Return focus, announce results and honor live motion preference changes. | axe results in layouts.json, keyboard scenarios in flows.json and interactions.json |
| ava-conversion-trust | Carry chosen room and party to booking. Disclose sample rates, breakfast, taxes, demo status, no payment and no message delivery. | after/review-1440.jpg and after/confirmed-320.jpg |
| ava-forms-booking-flows | Use a typed step state, in-place recovery and Oslo calendar rules. Keep choices when moving backwards. | Invalid, unavailable and edited booking scenarios in flows.json |
| ava-saas-product-proof | Adapt the working-demo principle to show actual eligible stays and recalculated totals. Dashboard and subscription patterns are irrelevant here. | Five guests at NOK 22,800 changed to three at NOK 14,700 in the scenario. |
| ava-editorial-content-story | Preserve all three long-form pieces, descriptive labels, image captions and links from dining to the harvest story and sauna. | after/journal-390.jpg and interactions.json |
| ava-website-qa-release | Compare with captured originals, type-check the source, run the production application, inspect all pages and repeat responsive and lifecycle checks. | verify.log, original.json, layouts.json and motion.json |

## Motion storyboard

The heading is present at first paint. Its two lines lift a short distance with a 105 ms offset while the panorama settles. On wide screens at least 900 × 690 CSS pixels, one sticky viewport lasts 58% of the viewport height beyond the first frame. Native scroll progress drives the room mask and parallax in reverse as well as forward. The next chapter returns to the ordinary grid. A staggered three-stay collection lifts into view ahead of the first outdoor chapter. Editorial images reveal at the viewport edge. Filter updates rebuild their own image tracks.

Small screens omit the hold, interior overlay and layered reflection. Reduced motion removes scroll transformations, fixed distances and transition effects. The route template owns the controller and reverts its GSAP contexts, observers and listeners on exit. Local Performance marks record only trigger counts and retain the latest sample per lifecycle phase. No telemetry leaves the browser.
