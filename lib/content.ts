export const photos = {
  fjord: [
    "The waterline",
    "A timber cabin glowing on a pine-covered point above the fjord at dusk",
    "Landscape",
  ],
  suite: [
    "Fjord Suite",
    "A bed faces the mountains through full-height glazing",
    "Stays",
  ],
  forest: [
    "Forest Cabin",
    "A path through the pines leads to a timber cabin",
    "Stays",
  ],
  summit: ["Summit House", "Two connected gables above the fjord", "Stays"],
  chair: ["Beside the fire", "A reading chair beside a wood stove", "Stays"],
  aurora: [
    "Winter light",
    "Pale green northern lights above snow-covered mountains",
    "Landscape",
  ],
  kayak: [
    "On the water",
    "A yellow kayak crossing deep teal water",
    "Outdoors",
  ],
  hike: ["The high path", "Walkers on a ridge above the fjord", "Outdoors"],
  sauna: [
    "The sauna",
    "Timber benches beside a window overlooking the water",
    "Rituals",
  ],
  table: [
    "The long evening",
    "Oak tables set for dinner in the lodge",
    "Rituals",
  ],
  fish: [
    "From the cold sea",
    "Arctic char with dill and potatoes on stoneware",
    "Rituals",
  ],
  dock: [
    "First light",
    "A timber jetty stretching out towards misty mountains",
    "Landscape",
  ],
  berries: [
    "Late summer",
    "Cloudberries and cream in a hand-thrown bowl",
    "Rituals",
  ],
};
export type Photo = keyof typeof photos;
export const stays = [
  {
    id: "suite",
    name: "Fjord Suite",
    capacity: 2,
    rate: 3800,
    size: 42,
    amenities: ["Water view", "Step-free entry", "Soaking tub"],
    closed: [12, 13],
    intro:
      "Watch the tide come in from under a linen duvet. The water is just a few metres beyond the glass.",
    layout:
      "One open room with a king bed and a low oak window seat. A sliding door leads to a private bathroom with a deep tub and a walk-in shower. A level boardwalk connects the suite to the lodge.",
  },
  {
    id: "forest",
    name: "Forest Cabin",
    capacity: 4,
    rate: 4900,
    size: 68,
    amenities: ["Wood stove", "Kitchenette", "Private deck"],
    closed: [18, 19],
    intro:
      "A short path into the pines, a warm stove and a deck just wide enough for breakfast together.",
    layout:
      "A double bedroom and shower room sit off the living area. Steep stairs lead to a sleeping loft with two single beds. Three steps at the entrance. The kitchenette includes a hob, kettle and small fridge.",
  },
  {
    id: "summit",
    name: "Summit House",
    capacity: 6,
    rate: 7600,
    size: 112,
    amenities: ["Water view", "Wood stove", "Private sauna", "Private deck"],
    closed: [22, 23],
    intro:
      "Two rooflines above the tree line. Gather around the long table as the last of the light leaves the ridge.",
    layout:
      "A glazed passage joins the kitchen and living space to two double bedrooms and one twin. Two shower rooms and a private sauna open onto a sheltered deck. The hillside approach has twelve stone steps.",
  },
] as const;
export const experiences = [
  [
    "aurora",
    "Aurora watch",
    "Autumn Winter",
    "2 hours",
    "Take a blanket out to the dark side of the point. A guide traces the constellations while you wait for a break in the clouds.",
    "A level 200 m boardwalk leads to benches and a heated shelter. Snow can affect access. The aurora may never appear.",
  ],
  [
    "kayak",
    "Fjord kayaking",
    "Summer Autumn",
    "3 hours",
    "Follow the granite edge of the bay in a small group. In the lee of the headland, pause to look down into a forest of kelp.",
    "A low floating dock requires a seated transfer. Paddling involves sustained upper-body movement. The guide may cancel in wind or swell.",
  ],
  [
    "hike",
    "The ridge walk",
    "Spring Summer Autumn",
    "4 hours",
    "Climb slowly through birch and pine with a local guide. The trees thin out and a second arm of the fjord comes into view.",
    "Rough ground, exposed rock and a 450 m ascent. The route changes with trail and snow conditions.",
  ],
  [
    "sauna",
    "Waterside sauna",
    "Spring Summer Autumn Winter",
    "60 minutes",
    "Warm up on the lower bench and count the boats passing the point. Step onto the terrace between rounds for a glass of cold water.",
    "A ramp reaches the changing room. The sauna has a raised threshold and two bench heights. A quiet resting space faces the water.",
  ],
] as const;
export const articles = [
  [
    "chair",
    "Architecture",
    "A window at sitting height",
    "The first sketch of the retreat was a line across a piece of paper. It was the height of the horizon as seen from an old oak chair.",
    "On the first visit to the point, we carried that chair from rock to rock. At one spot a birch split the view neatly in two. A few steps further on, the mountain disappeared behind the shoulder of a hill. At the edge of the trees, the far shore came to rest just above the arm of the chair.",
    "That last view set the height of the sill. The rest of the room grew back from the window. We kept the stove low and moved the reading lamp to one side. Even the grain in the oak runs towards the glass.",
    "There is a second, smaller window by the door. It faces a wall of moss, close enough to make out the drops caught in it after rain. On a day when the clouds come down to the sea, it can be the better view.",
  ],
  [
    "dock",
    "Place",
    "The sound of a tide turning",
    "At dawn the jetty makes a surprisingly good instrument. Under each plank, the water finds a slightly different note.",
    "A guest might walk out before breakfast expecting silence. At the first bend in the path the kitchen fan fades. Down by the boats there is a small, irregular knock. It takes a few minutes to place it. A loose length of rope is tapping a hollow mast.",
    "The jetty ends short of a shelf of rock. When the tide is low, water runs back through the cracks with a papery rustle. An hour later the shelf is gone and the same swell lifts the floating steps with a soft thud.",
    "On the way back, pause where the path turns uphill. From here the individual sounds are hard to pick out. Then someone opens the kitchen door and there is the familiar scrape of a chair on the floor.",
  ],
  [
    "berries",
    "Seasons",
    "A spoonful of August",
    "Come winter, the brightest thing on the breakfast table is a jar of cloudberries. Hold it up to the window and every seed casts a shadow.",
    "In the late summer kitchen the fruit arrives in shallow trays. The softest berries go straight into bowls with a little cream. The firmer ones spend an afternoon in a wide pan, just long enough for the juices to thicken.",
    "Each batch tastes a little different. One has the sharpness of an apple skin, another the mellow sweetness of apricots. We mark the lids with the date and a few words about the weather.",
    "By December the jars have moved to the front of the shelf. On the darkest mornings we open one while the bread is still hot and pass it down the table, a small record of a much longer day.",
  ],
] as const;
