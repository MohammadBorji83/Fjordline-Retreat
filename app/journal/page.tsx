import { meta } from "@/lib/meta";
import { articles } from "@/lib/content";
import { Lead, Frame, Label, Icon, Invitation } from "@/components/ui";
export const metadata = meta("journal");
export default function Journal() {
  return (
    <>
      <Lead
        label="Journal / About"
        title={
          <>
            Field <em>notes.</em>
          </>
        }
      >
        Fjordline began as a question. How little would we need to build for
        someone to feel at home on this shore? Three stories from an imagined
        place in Lyngen.
      </Lead>
      <div className="wrap">
        <nav className="tabs" aria-label="Articles">
          {articles.map(([id, key]) => (
            <a key={id} href={"#" + id}>
              {key}
              <Icon name="down" />
            </a>
          ))}
        </nav>
        {articles.map(([id, key, title, first, ...body], i) => (
          <article className="essay" id={id} key={id}>
            <Frame id={id} priority={!i} />
            <div className="prose">
              <Label>
                0{i + 1} / {key}
              </Label>
              <h2>{title}</h2>
              <p className="opening">{first}</p>
              {body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
      <Invitation />
    </>
  );
}
