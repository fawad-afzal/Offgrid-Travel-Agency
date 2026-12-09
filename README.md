# OFFGRID — Assignment 3

## Project overview
OFFGRID is an international travel-planning website. Assignment 3 upgrades the original Assignment 2 travel-agency website while retaining its identity: dark navy backgrounds, warm gold accents, editorial serif headings, and the original travel photography. The sample destinations are Santorini (Greece), Kyoto (Japan), and Banff (Canada). All sample prices are displayed in PKR, matching the assignment’s specified PKR service charge and are illustrative rather than live travel rates.

## Files
- `index.html` — home page and embedded JavaScript summary.
- `planner.html` — interactive catalogue and quotation interface.
- `registration.html` — validated travel request form.
- `style.css` — shared responsive styling.
- `data.js` — shared array of nine catalogue objects and roll-number settings.
- `planner.js` — search, filtering, selection, quantities, quotation and budget logic.
- `registration.js` — form validation and confirmation summary.
- `loop-practice.js` — separate do...while demonstration.
- `media/` — original Assignment 2 images and media assets.

## Setup
Keep all three HTML files, JavaScript files, CSS, and the `media` folder together. Open `index.html` in a browser. No database or server is required. Before submission, change `ROLL_NUMBER_LAST_DIGIT` in `data.js` to the last digit of your own roll number.

## How the technologies work together (400–500 words)
HTML provides the structure of the three OFFGRID pages. The home page introduces the international travel brand and links to the planner and request form. The planner contains controls for searching, filtering, choosing options, entering a budget, and reviewing the quotation. The request page contains labelled form controls, fieldsets, and a confirmation area. Semantic elements such as `header`, `nav`, `main`, `section`, `article`, `form`, and `footer` make the page structure easier to understand.

CSS controls the presentation. The shared `style.css` file keeps the dark navy background, gold highlights, typography, cards, buttons, and form controls consistent across all pages. CSS Grid and Flexbox arrange the destination cards, planner catalogue, quotation panel, and form fields. Media queries change the layout at narrower screen widths: the navigation becomes a menu button, columns stack, and cards fit smaller screens. The original Assignment 2 travel photographs are reused from the `media` folder.

JavaScript makes the pages interactive. The home page uses an inline event handler for the welcome alert and embedded JavaScript to loop through the shared catalogue and calculate the number of options, lowest price, and highest price. The planner and form use external JavaScript files. `data.js` stores nine original sample records in an array of objects. Each object has an ID, name, category, numeric unit price, capacity, description, and image path.

The planner uses functions for filtering, adding, updating, removing, calculating, rendering, and checking the budget. For example, `getQuantityLimit(item)` accepts an item object and returns the smaller of its capacity and the roll-number-based limit. The local variable `subtotal` inside `calculateQuote()` is local to that function, so it does not accidentally overwrite a variable elsewhere. Numeric conversion with `Number()` is used for quantity and budget inputs; this avoids treating values such as `"100"` as text during arithmetic. The budget check separately tests an empty string, so a valid numeric budget of zero is not mistaken for a blank field.

The DOM connects JavaScript to the page. `getElementById()` and `querySelector()` read controls, while `createElement()` and `textContent` safely create catalogue and selected-plan content. Event listeners respond to input, change, click, and submit actions. The form checks the name, email, age range, preferred date, destination, radio choice, checkbox selection, and comment length. A valid form displays a confirmation message without reloading the page.

The additional OFFGRID business rule allows one main destination in a plan, while still allowing users to add stays and experiences. This avoids combining unrelated destinations into one simple quotation. One limitation is that the catalogue uses sample prices and does not check real-time flights, hotel availability, taxes, or currency changes; the form is a front-end demonstration and does not send requests to a server.

## Assistance declaration
AI assistance was used to help structure and review the implementation. I will review, test, and adapt the code and must be able to explain its functions and calculations during the individual demonstration.
