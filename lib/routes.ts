export const routes = {
  index: [
    "Home",
    "Fjordline — A Nordic Wilderness Retreat",
    "Find your quiet in a fictional retreat among the mountains of Lyngen, Norway. Explore three timber stays, seasonal walks and a waterside sauna.",
  ],
  stays: [
    "Stays",
    "Cabins and suites",
    "Compare our three Nordic hideaways by capacity, amenities and illustrative nightly rates.",
  ],
  experiences: [
    "Experiences",
    "Seasonal experiences",
    "Explore the fjord by kayak, hike a ridge or spend a winter evening watching the sky. Browse seasons, durations and access notes.",
  ],
  dining: [
    "Dining & wellness",
    "Dining and wellness",
    "Discover seasonal cooking in the lodge and a quiet sauna ritual on the shore. Explore a sample day at Fjordline.",
  ],
  journal: [
    "Journal",
    "Journal and retreat story",
    "Read field notes on the design, sounds and seasons of a fictional retreat in northern Norway.",
  ],
  gallery: [
    "Gallery",
    "Gallery and contact",
    "Browse views of the fjord, cabins and daily rituals. Find answers to common questions and try a local contact form.",
  ],
  book: [
    "Book your stay",
    "Plan your stay",
    "Try a five-step booking simulation. Select dates and guests, compare cabins and review an illustrative total.",
  ],
};
export type Page = keyof typeof routes;
export const pages = Object.keys(routes) as Page[];

export const pathFor = (page: Page) => (page === "index" ? "/" : "/" + page);
