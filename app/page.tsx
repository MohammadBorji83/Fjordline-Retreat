import Link from "next/link";
import { meta } from "@/lib/meta";
import { stays } from "@/lib/content";
import { Action, Frame, Pair, Label, Icon, Invitation } from "@/components/ui";
import { Hero } from "@/components/Hero";
export const metadata = meta("index");
function RoomCard({ room }: { room: (typeof stays)[number] }) {
  return (
    <Link href={`/stays#${room.id}`}>
      <Frame
        id={room.id === "suite" ? "fjord" : room.id}
        sizes="(max-width:760px) 90vw, 29vw"
      />
      <h3>
        {room.name}
        <Icon name="diag" />
      </h3>
      <span>
        Up to {room.capacity} guests · {room.size} m²
      </span>
    </Link>
  );
}
export default function Home() {
  return (
    <>
      <Hero>
        <div className="heroCopy">
          <Label>A Nordic wilderness retreat</Label>
          <h1>
            <span className="verse">
              <span>Somewhere beyond</span>
            </span>{" "}
            <span className="verse">
              <span>
                the <em>everyday.</em>
              </span>
            </span>
          </h1>
          <div className="actions">
            <Action solid href="/stays">
              Explore stays
            </Action>
            <a className="discover" href="#retreat">
              Discover the retreat <Icon name="down" />
            </a>
          </div>
        </div>
      </Hero>
      <section id="retreat" className="wrap story">
        <Pair photo="chair">
          <Label>The retreat</Label>
          <h2>
            From the fjord
            <br />
            to the <em>fireside.</em>
          </h2>
          <p>
            On a sheltered edge of the Lyngen Alps, three timber hideaways look
            out across the water. Leave your boots at the door. There’s a wool
            blanket on the chair and a whole afternoon to watch the light move.
          </p>
          <Action href="/journal">Our story</Action>
        </Pair>
      </section>
      <section className="dark">
        <div className="wrap collection">
          <Label>The collection</Label>
          <div className="split">
            <h2>
              Where to <em>stay.</em>
            </h2>
            <Action href="/stays">Compare all stays</Action>
          </div>
          <div className="trio">
            {stays.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>
      <div className="wrap">
        <Pair photo="kayak" reverse>
          <Label>Experiences</Label>
          <h2>
            Follow the <em>water.</em>
          </h2>
          <p>
            Skim the shoreline by kayak in summer. In winter, walk out after
            dinner to look for the northern lights.
          </p>
          <Action href="/experiences">Explore experiences</Action>
        </Pair>
        <Pair photo="table">
          <Label>Dining & wellness</Label>
          <h2>
            At the <em>long table.</em>
          </h2>
          <p>
            Warm up in the waterside sauna, then follow the path to the lodge
            for char, new potatoes and a bowl of berries to share.
          </p>
          <Action href="/dining">Discover our rituals</Action>
        </Pair>
      </div>
      <Invitation />
    </>
  );
}
