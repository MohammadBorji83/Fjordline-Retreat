import { stays } from "./content";
export type Room = (typeof stays)[number];
export const guestOptions = [1, 2, 3, 4, 5, 6];
export const money = (n: number) => "NOK " + n.toLocaleString("en-US");
export const today = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Oslo" }).format(
    new Date(),
  );
export const format = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const day = 86400000;
export const nights = (start: string, end: string) =>
  Math.round((Date.parse(end) - Date.parse(start)) / day);
export function available(start: string, end: string, guests: number) {
  const length = nights(start, end);
  if (!(length > 0 && length <= 14) || !guestOptions.includes(guests))
    return [];
  const dates = Array.from({ length }, (_, i) =>
    new Date(Date.parse(start) + day * i).getUTCDate(),
  );
  return stays.filter(
    (room) =>
      guests <= room.capacity &&
      !dates.some((n) => n === 15 || room.closed.some((d) => d === n)),
  );
}
