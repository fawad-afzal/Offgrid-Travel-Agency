// Change this to the final digit of your university roll number before submission.
const ROLL_NUMBER_LAST_DIGIT = 0;
const DISCOUNT_RATE = 5 + ROLL_NUMBER_LAST_DIGIT;
const SERVICE_CHARGE = 100 + 20 * ROLL_NUMBER_LAST_DIGIT;
const QUANTITY_LIMIT_FACTOR = 2 + ROLL_NUMBER_LAST_DIGIT;
const CURRENCY = "PKR";
const travelOptions = [
  {
    id: "DST-GR",
    name: "Santorini Escape",
    category: "Destination",
    price: 650000,
    capacity: 8,
    description:
      "Aegean sea views, whitewashed villages and a three-night island itinerary.",
    image: "media/santorini.jpg",
  },
  {
    id: "DST-JP",
    name: "Kyoto Discovery",
    category: "Destination",
    price: 720000,
    capacity: 6,
    description:
      "Temple walks, traditional districts and a guided cultural introduction.",
    image: "media/kyoto.jpg",
  },
  {
    id: "DST-CA",
    name: "Banff Wilderness",
    category: "Destination",
    price: 850000,
    capacity: 7,
    description:
      "Rocky Mountain scenery, turquoise lakes and an outdoor escape.",
    image: "media/banff.jpg",
  },
  {
    id: "STY-GR",
    name: "Aegean Boutique Stay",
    category: "Stay",
    price: 180000,
    capacity: 10,
    description:
      "Boutique accommodation with breakfast and a sea-view setting.",
    image: "media/santorini.jpg",
  },
  {
    id: "STY-JP",
    name: "Kyoto Ryokan Stay",
    category: "Stay",
    price: 160000,
    capacity: 8,
    description:
      "A traditional Japanese inn experience in a calm neighbourhood.",
    image: "media/kyoto.jpg",
  },
  {
    id: "STY-CA",
    name: "Mountain Lodge",
    category: "Stay",
    price: 210000,
    capacity: 8,
    description: "A comfortable alpine lodge close to Banff National Park.",
    image: "media/banff.jpg",
  },
  {
    id: "EXP-GR",
    name: "Caldera Sunset Cruise",
    category: "Experience",
    price: 65000,
    capacity: 12,
    description: "A small-group evening cruise along the Santorini coastline.",
    image: "media/santorini.jpg",
  },
  {
    id: "EXP-JP",
    name: "Kyoto Heritage Walk",
    category: "Experience",
    price: 45000,
    capacity: 15,
    description:
      "A guided walk through historic lanes, shrines and local culture.",
    image: "media/kyoto.jpg",
  },
  {
    id: "EXP-CA",
    name: "Lake Louise Day Trip",
    category: "Experience",
    price: 55000,
    capacity: 12,
    description:
      "A scenic day exploring one of the Canadian Rockies’ best-known lakes.",
    image: "media/banff.jpg",
  },
];
function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
  }).format(value);
}
