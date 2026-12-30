import { meta } from "@/lib/meta";
import { photos, type Photo } from "@/lib/content";
import { Lead, Label, Icon } from "@/components/ui";
import { Gallery } from "@/components/Gallery";
import Contact from "@/components/Contact";
export const metadata = meta("gallery");
export default function GalleryPage() {
  return (
    <>
      <Lead
        label="Lyngen, Norway"
        title={
          <>
            The <em>gallery.</em>
          </>
        }
      >
        A walk through the retreat, from the water’s edge to the table. All
        images depict an imagined place.
      </Lead>
      <div className="wrap">
        <a className="line contactLink" href="#contact">
          Contact & FAQ <Icon name="down" />
        </a>
        <Gallery ids={Object.keys(photos) as Photo[]} />
        <section id="contact" className="pair">
          <div>
            <Label>Contact & FAQ</Label>
            <h2>Before you visit</h2>
            <p>
              Our imagined site sits between the Lyngen Alps and the coast of
              northern Norway. It has no visitor address.
            </p>
            <details>
              <summary>Can I reserve a stay?</summary>
              <p>
                Fjordline is a design concept. Try the booking demo to compare
                dates and prices. No inventory is held.
              </p>
            </details>
            <details>
              <summary>What does a sample rate include?</summary>
              <p>
                The entire accommodation, breakfast for all guests and taxes.
                Dinner and activities are outside the demo.
              </p>
            </details>
            <details>
              <summary>Which stay has step-free access?</summary>
              <p>
                The Fjord Suite has a level boardwalk and a walk-in shower in
                the concept layout.
              </p>
            </details>
          </div>
          <Contact />
        </section>
      </div>
    </>
  );
}
