import { meta } from "@/lib/meta";
import { Lead, Pair, Label, Invitation, Action } from "@/components/ui";
export const metadata = meta("dining");
export default function Dining() {
  return (
    <>
      <Lead
        label="At the lodge"
        title={
          <>
            Dining & <em>wellness.</em>
          </>
        }
      >
        A day at our fictional retreat, from the first pot of coffee to the last
        warmth in the sauna. Menus and times are illustrative.
      </Lead>
      <div className="wrap">
        <Pair photo="table" priority>
          <Label>08.00 — Breakfast</Label>
          <h2>Morning at the lodge</h2>
          <p>
            The first loaves come out of the oven while the fjord is still in
            shadow. Cut a thick slice of rye, add salted butter and spoon over a
            little cloudberry preserve.
          </p>
          <Action href="/journal#berries">Read the harvest notes</Action>
        </Pair>
        <Pair photo="sauna" reverse>
          <Label>16.00 — The bathhouse</Label>
          <h2>Steam & stone</h2>
          <p>
            Leave a towel on the oak bench and pour a ladle of water over the
            stones. Between rounds, step outside to hear the tide moving under
            the deck.
          </p>
          <Action href="/experiences#sauna">Sauna details</Action>
        </Pair>
        <Pair photo="fish">
          <Label>19.00 — Supper</Label>
          <h2>From the fjord</h2>
          <p>
            A sample autumn supper opens with roasted roots and soured cream.
            Arctic char follows with crushed potatoes and a bright dill oil. The
            last bowl holds berries and cold cream.
          </p>
          <details>
            <summary>Plant-based menu</summary>
            <p>
              Roasted celeriac, barley with wild mushrooms and a blackcurrant
              sorbet. Dietary requests would need confirmation with the kitchen.
            </p>
          </details>
        </Pair>
      </div>
      <Invitation />
    </>
  );
}
