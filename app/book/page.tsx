import { meta } from "@/lib/meta";
import { today, guestOptions } from "@/lib/availability";
import { stays } from "@/lib/content";
import Booking from "@/components/Booking";
export const metadata = meta("book");
export default async function Book({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const requested = Number(params.guests);
  const guests = guestOptions.includes(requested) ? requested : 2;
  const room = stays.find((s) => s.id === params.stay)?.id;
  return (
    <Booking
      key={`${room}-${guests}`}
      initialRoom={room}
      initialGuests={guests}
      minimum={today()}
    />
  );
}
