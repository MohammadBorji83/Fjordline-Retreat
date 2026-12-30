# Source map

The requested folder was empty at inventory. The adjacent Fjordline/site directory under the same work root contained the previous deliverable. All 47 site files matched the corresponding entries in Fjordline.zip byte for byte. Baselines were captured from those HTML pages before implementing the Next application. The original was read only. The new project lives in New folder/fjordline-next.

`qa/original.json` lists all 47 file hashes. Each page record contains its target route, title, headings, element IDs, links, controls and image references as rendered by the original. `qa/layouts.json` records the resulting unique URLs and six-width checks. Original page URLs receive permanent redirects. Internal links now target the new paths directly.

| Original → route | Preserved sections and actions | Source |
| --- | --- | --- |
| index.html → / | Waterline, Summit House and aurora carousel, Explore stays, Discover the retreat, fireside introduction, three stays, kayaking, lodge and booking invitation | app/page.tsx, Hero, Arrows |
| stays.html → /stays | Guest and amenity filters, reset and recovery, #suite, #forest, #summit, three galleries, layout, access, rates and booking links with party and stay query | Stays, Gallery |
| experiences.html → /experiences | Four seasons plus All, #aurora, #kayak, #hike, #sauna, duration, access, conditions and booking invitation | app/experiences/page.tsx, SeasonFilter |
| dining.html → /dining | Morning at the lodge, harvest notes, steam, sauna link, supper and plant menu | app/dining/page.tsx |
| journal.html → /journal | About, article navigation, architecture #chair, place #dock, seasons #berries and invitation | app/journal/page.tsx |
| gallery.html → /gallery | Landscape, stays, outdoors and rituals, 13 pictures, filtered arrows, Escape and focus return, #contact, three FAQs and message preview | Gallery, Contact |
| book.html → /book | Dates, guests, stay, review, confirmation, empty and invalid states, edit and restart | app/book/page.tsx, Booking, availability |
| Every page | Brand and home link, skip link, primary and mobile menus, Book your stay, footer links, Contact & FAQ and Back to top | layout, Navigation, ui |

## Visual and behavioral inventory

All 34 files under assets were copied without changing their bytes. The wide, mid and phone fjord derivatives serve the hero. The full room, chair, kayak, hike, sauna, aurora, table, fish, dock and berry photographs feed the image pipeline. Original small derivatives remain available without being requested when Next produces a more appropriate thumbnail. The landscape and cabin crops, logo geometry, headline, typography, ivory paper, dark green collection and copper labels are preserved.

The original inline page generator became typed route components. The old script's global selectors, HTML-string form updates and independent modal handlers became React state, reusable components and native dialogs. CSS drives direct press and hover feedback. The original scroll timeline was replaced with scoped GSAP tracks. Native scrolling, keyboard action and the no-motion reading order remain intact.

The app adds no PWA, analytics, real commerce, authentication or external services. Server rendering retains meaningful reading content without client execution. Interactive tools still require JavaScript.
