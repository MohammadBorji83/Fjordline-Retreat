import { meta } from "@/lib/meta";
import { Lead } from "@/components/ui";
import Stays from "@/components/Stays";
export const metadata = meta("stays");
export default function StayPage() {
  return (
    <>
      <Lead
        label="Accommodation"
        title={
          <>
            The <em>stays.</em>
          </>
        }
      >
        Choose by the view, the size of your party or the comforts you’d like
        close at hand. Sample rates include breakfast and taxes.
      </Lead>
      <Stays />
    </>
  );
}
