"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Frame, Label, PhotoImage } from "./ui";
import { stays } from "@/lib/content";
import {
  available,
  format,
  guestOptions,
  money,
  nights,
  today,
  type Room,
} from "@/lib/availability";

const steps = ["Dates", "Guests", "Stay", "Review", "Finish"];
const forward = [
  "Choose guests",
  "Check availability",
  "Review stay",
  "Confirm demo",
];
type Field = "arrival" | "departure" | "room";
type Step = 0 | 1 | 2 | 3 | 4;
type Initial = {
  initialRoom?: Room["id"];
  initialGuests: number;
  minimum: string;
};

function Total({ room, count }: { room: Room; count: number }) {
  return (
    <>
      <p>
        {money(room.rate)} × {count} night{count === 1 ? "" : "s"}
      </p>
      <div className="split total">
        Sample total <strong>{money(room.rate * count)}</strong>
      </div>
    </>
  );
}
export default function Booking({
  initialRoom,
  initialGuests,
  minimum,
}: Initial) {
  const [step, setStep] = useState<Step>(0);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [guests, setGuests] = useState(initialGuests);
  const [selection, setSelection] = useState(initialRoom);
  const [issue, setIssue] = useState<{ field: Field; message: string }>();
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);
  const options = available(start, end, guests);
  const preferred = stays.find((s) => s.id === selection);
  const chosen = options.find((s) => s.id === selection);
  const count = nights(start, end);
  const range = start && end ? `${format(start)} – ${format(end)}` : "";
  const party = guests + " guest" + (guests === 1 ? "" : "s");
  const heading = [
    "Choose dates",
    "How many guests?",
    options.length ? "Choose your stay" : "No availability",
    "Review your stay",
    "Demo complete",
  ][step];
  function go(index: Step) {
    moved.current = true;
    setIssue(undefined);
    setStep(index);
  }
  useEffect(() => {
    if (!moved.current) return;
    form.current?.querySelector("h2")?.focus({ preventScroll: true });
    form.current?.scrollIntoView({ block: "nearest" });
  }, [step]);
  function invalid(field: Field, message: string) {
    setIssue({ field, message });
    form.current?.querySelector<HTMLElement>("[name=" + field + "]")?.focus();
  }
  function fieldProps(name: Field) {
    return {
      name,
      "aria-invalid": issue?.field === name || undefined,
      "aria-describedby": issue?.field === name ? "error" : undefined,
    };
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    switch (step) {
      case 0:
        if (!start || start < today())
          return invalid("arrival", "Select today or a future arrival date.");
        if (!end || !(count > 0))
          return invalid("departure", "Choose a departure after arrival.");
        if (count > 14)
          return invalid("departure", "Choose a stay of 14 nights or fewer.");
        return go(1);
      case 1:
        return go(2);
      case 2:
        if (!options.length) return;
        if (!chosen) return invalid("room", "Choose a stay to review.");
        return go(3);
      case 3:
        if (start < today()) return go(0);
        if (!chosen) return go(2);
        return go(4);
    }
  }
  function edit(to: Step, label: string) {
    return (
      <button
        type="button"
        className="line"
        data-step={to}
        onClick={() => {
          if (step === 4) {
            setStart("");
            setEnd("");
            setGuests(2);
            setSelection(undefined);
          }
          go(to);
        }}
      >
        {label}
      </button>
    );
  }
  const image = preferred?.id || "forest";
  return (
    <div className="wrap booking">
      <div className="bookArt">
        <Frame key={image} id={image} priority />
        <div className="caption">
          {preferred?.name || "Forest Cabin"} <span>Lyngen, Norway</span>
        </div>
      </div>
      <div>
        <Label>Booking demo</Label>
        <h1>
          Book your <em>stay.</em>
        </h1>
        <p>Sample availability and prices. No payment or real reservation.</p>
        <ol id="progress">
          {steps.map((s, i) => (
            <li key={s} aria-current={step === i ? "step" : undefined}>
              {s}
            </li>
          ))}
        </ol>
        <noscript>Enable JavaScript to run the booking demo.</noscript>
        <form
          id="booking"
          ref={form}
          onSubmit={submit}
          noValidate
          onChange={() => setIssue(undefined)}
        >
          <div key={step} className="stage">
            <h2 tabIndex={-1}>{heading}</h2>
            {step === 0 && (
              <>
                {preferred && <p>Preferred stay · {preferred.name}</p>}
                <div className="dates">
                  <label>
                    Arrival
                    <input
                      type="date"
                      {...fieldProps("arrival")}
                      min={minimum}
                      value={start}
                      onChange={(e) => setStart(e.target.value)}
                      required
                    />
                  </label>
                  <label>
                    Departure
                    <input
                      type="date"
                      {...fieldProps("departure")}
                      min={minimum}
                      value={end}
                      onChange={(e) => setEnd(e.target.value)}
                      required
                    />
                  </label>
                </div>
                <p>
                  1–14 nights. All stays close on the 15th of each month in this
                  demo.
                </p>
                {count > 0 && count <= 14 && (
                  <p className="duration" role="status">
                    {count} night{count === 1 ? "" : "s"} · {range}
                  </p>
                )}
              </>
            )}
            {step === 1 && (
              <>
                <p>{range}</p>
                <label>
                  Guests, including children
                  <select
                    name="party"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {guestOptions.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <p>Up to six guests in one stay.</p>
              </>
            )}
            {step === 2 && (
              <>
                <p>
                  {range} · {party}
                </p>
                {!options.length ? (
                  <>
                    <p>
                      No stay fits these dates and party size. Try different
                      nights or adjust your group.
                    </p>
                    {edit(0, "Edit dates")}
                  </>
                ) : (
                  <>
                    {preferred && !chosen && (
                      <p>
                        Your preferred stay is unavailable for this search.
                        Choose another or edit your dates.
                      </p>
                    )}
                    <fieldset>
                      <legend>
                        Sample nightly rates, including breakfast and taxes
                      </legend>
                      {options.map((room) => (
                        <label key={room.id} className="choice">
                          <input
                            type="radio"
                            {...fieldProps("room")}
                            value={room.id}
                            checked={selection === room.id}
                            onChange={() => setSelection(room.id)}
                          />
                          <PhotoImage id={room.id} sizes="74px" decorative />
                          <span>
                            {room.name} · Sleeps {room.capacity}
                            <small>{money(room.rate)} / night</small>
                          </span>
                        </label>
                      ))}
                    </fieldset>
                  </>
                )}
              </>
            )}
            {step === 3 && chosen && (
              <>
                <div className="split">
                  {range} {edit(0, "Edit dates")}
                </div>
                <div className="split">
                  {party} {edit(1, "Edit guests")}
                </div>
                <div className="split">
                  {chosen.name} {edit(2, "Edit stay")}
                </div>
                <Total room={chosen} count={count} />
                <p>
                  Breakfast and taxes included. No extra fees. You can leave at
                  any time without charge.
                </p>
              </>
            )}
            {step === 4 && chosen && (
              <>
                <p>No reservation was placed and no payment was taken.</p>
                <p>
                  {chosen.name} · {party}
                  <br />
                  {range}
                </p>
                <Total room={chosen} count={count} />
                {edit(0, "Start again")}
              </>
            )}
          </div>
          <p role="alert" id="error">
            {issue?.message}
          </p>
          <div className="actions">
            {step > 0 && step < 4 && edit((step - 1) as Step, "Back")}
            {step < 4 && (step !== 2 || !!options.length) && (
              <button type="submit" className="button">
                {forward[step]} →
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
