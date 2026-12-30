import { meta } from "@/lib/meta";
import { experiences } from "@/lib/content";
import { Lead, Pair, Label, Invitation } from "@/components/ui";
import { SeasonFilter } from "@/components/Filter";
export const metadata = meta("experiences");
export default function Experiences() {
  return (
    <>
      <Lead
        label="Experiences"
        title={
          <>
            Outside <em>hours.</em>
          </>
        }
      >
        The seasons set the pace here. These sample outings depend on weather
        and daylight. Access notes are illustrative.
      </Lead>
      <div className="wrap experiences">
        <SeasonFilter
          items={experiences.map(
            ([id, name, seasons, time, desc, access], i) => ({
              seasons,
              content: (
                <article key={id} id={id} data-item={seasons}>
                  <Pair photo={id} reverse={!!(i % 2)} priority={!i}>
                    <Label>
                      {time} ·{" "}
                      {id === "sauna"
                        ? "Year round"
                        : seasons.split(" ").join(" / ")}
                    </Label>
                    <h2>{name}</h2>
                    <p>{desc}</p>
                    <details>
                      <summary>Access & conditions</summary>
                      <p>{access}</p>
                    </details>
                  </Pair>
                </article>
              ),
            }),
          )}
        />
      </div>
      <Invitation />
    </>
  );
}
