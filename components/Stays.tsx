"use client";
import { useState } from "react";
import { stays, type Photo } from "@/lib/content";
import { guestOptions, money, type Room } from "@/lib/availability";
import { Frame, Label, Action } from "./ui";
import { Gallery } from "./Gallery";
const related: Record<Room["id"], Photo[]> = {
  suite: ["suite", "fjord", "dock"],
  forest: ["forest", "chair", "hike"],
  summit: ["summit", "sauna", "aurora"],
};
const amenities = [...new Set(stays.flatMap((s) => s.amenities))];
function Stay({
  room,
  guests,
  first,
}: {
  room: Room;
  guests: number;
  first: boolean;
}) {
  return (
    <article className="stay" id={room.id}>
      <Frame id={room.id} priority={first} sizes="90vw" />
      <Gallery ids={related[room.id]} room={room.name} />
      <div className="pair info">
        <div>
          <Label>
            0{stays.indexOf(room) + 1} / Sleeps {room.capacity} · {room.size} m²
          </Label>
          <h2>{room.name}</h2>
          <p>{room.intro}</p>
        </div>
        <div>
          <p>{room.amenities.join(" · ")}</p>
          <details>
            <summary>Layout & access</summary>
            <p>{room.layout}</p>
          </details>
          <div className="split price">
            <strong>{money(room.rate)} / night</strong>
            <Action href={`/book?stay=${room.id}&guests=${guests || 2}`} solid>
              Select stay
            </Action>
          </div>
        </div>
      </div>
    </article>
  );
}
export default function Stays() {
  const [guests, setGuests] = useState(0);
  const [amenity, setAmenity] = useState("");
  const rooms = stays.filter(
    (s) =>
      s.capacity >= guests &&
      (!amenity || s.amenities.some((a) => a === amenity)),
  );
  return (
    <div className="wrap">
      <div className="filters">
        <label>
          Guests
          <select
            id="capacity"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          >
            <option value={0}>Any group size</option>
            {guestOptions.map((n) => (
              <option key={n} value={n}>
                {n} guest{n === 1 ? "" : "s"}
              </option>
            ))}
          </select>
        </label>
        <label>
          Preference
          <select
            id="feature"
            value={amenity}
            onChange={(e) => setAmenity(e.target.value)}
          >
            <option value="">All amenities</option>
            {amenities.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <button
          className="line"
          id="reset"
          onClick={() => {
            setGuests(0);
            setAmenity("");
          }}
        >
          Reset
        </button>
      </div>
      <p className="status" role="status">
        {rooms.length
          ? `${rooms.length} stay${rooms.length === 1 ? "" : "s"}`
          : "No stays match both filters. Try another amenity or reset the filters."}
      </p>
      <div data-results>
        {rooms.map((room, i) => (
          <Stay key={room.id} room={room} guests={guests} first={!i} />
        ))}
      </div>
    </div>
  );
}
