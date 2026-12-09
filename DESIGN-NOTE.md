# OFFGRID Assignment 3 — Design Note

## Three-page sketch
1. **Home:** OFFGRID logo and navigation; cinematic international-travel hero; brand introduction; featured Santorini, Kyoto and Banff cards; catalogue summary.
2. **Journeys / Planner:** search and category filter above a responsive catalogue; a quotation panel showing selected options, quantities, subtotal, discount, service charge, total and budget status.
3. **Plan Your Escape / Request:** traveller details, destination, travel style, requested services, comments, inline validation and confirmation summary.

## Record structure
`{ id, name, category, price, capacity, description, image }`. The catalogue is an array of objects in `data.js`, with three categories: Destination, Stay and Experience.

## Pseudocode — add an option
- Find the catalogue object using its unique ID.
- Search the selected-plan array for the same ID using a `while` loop.
- If it already exists, increase its quantity without exceeding its limit.
- If it is a new destination and another destination is selected, reject the addition.
- Otherwise add a new `{id, quantity}` object.
- Re-render the plan and quotation.

## Pseudocode — quotation
- Set subtotal to zero.
- For every selected object, find its catalogue record and add price × quantity.
- If three or more distinct options are selected, calculate the roll-number discount on subtotal.
- Add one service charge when the plan is non-empty.
- Calculate total = subtotal − discount + service charge.
- Display all amounts to two decimal places.

## Additional business rule
A plan can contain only one main destination. Stays and experiences can be combined with that destination. This keeps the sample itinerary coherent rather than allowing a single simple plan to mix unrelated destination packages. The planner checks this rule before adding a destination.

## Roll-number configuration
Before submission, set `ROLL_NUMBER_LAST_DIGIT` in `data.js` to the actual last digit of the student's roll number. The provided value is only a placeholder.
