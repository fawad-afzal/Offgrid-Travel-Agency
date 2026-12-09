// Run this file separately in the browser console or with Node.js.
const sampleBookings = [
  { name: "Santorini Escape", price: 1250 },
  { name: "Kyoto Discovery", price: 1480 },
];
if (sampleBookings.length > 0) {
  let index = 0;
  do {
    console.log(
      "Sample booking:",
      sampleBookings[index].name,
      "USD",
      sampleBookings[index].price,
    );
    index++;
  } while (index < sampleBookings.length);
} else {
  console.log("No sample bookings to process.");
}
