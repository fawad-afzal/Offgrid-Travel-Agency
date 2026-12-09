# OFFGRID — Testing Record

Update the Actual result and Pass/Fail columns after running the site on your own computer and in a second browser.

| # | Test input/action | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|
| 1 | Open planner with empty plan | All monetary values are $0.00 | To complete | — |
| 2 | Add Santorini twice | One row; quantity increases | To complete | — |
| 3 | Set quantity to permitted maximum | Maximum is accepted | To complete | — |
| 4 | Enter quantity above maximum | Quantity is capped | To complete | — |
| 5 | Select two, then three distinct options | Discount starts at three | To complete | — |
| 6 | Remove one item from a three-item plan | Discount is removed if only two remain | To complete | — |
| 7 | Search `  kYoTo  ` | Kyoto matches despite case and spaces | To complete | — |
| 8 | Search an unavailable name | Helpful no-results message | To complete | — |
| 9 | Enter budget equal to final total | Exactly-on-budget message | To complete | — |
| 10a | Leave budget blank | Prompt to enter a budget | To complete | — |
| 10b | Enter budget `0` | Valid budget; over-budget result if plan is non-empty | To complete | — |
| 10c | Enter negative budget | Invalid budget message | To complete | — |
| 11 | Submit form with past date / missing required values | Inline errors; no page reload | To complete | — |
| 12 | Valid form then Reset | Confirmation and errors clear; count returns to 0 | To complete | — |
| 13 | Select a second destination | Additional destination is rejected | To complete | — |
| 14 | Filter catalogue after selecting an item | Selected plan remains intact | To complete | — |

## Manual quotation checks (recalculate after setting your roll digit)
Use these sample selections with R = 0, discount 5%, service charge PKR 100:

- Two options: Santorini Escape (PKR 650,000 × 1) + Aegean Boutique Stay (PKR 180,000 × 1). Subtotal = PKR 830,000.00; discount = PKR 0.00; service = PKR 100.00; total = **PKR 830,100.00**.
- Three options: Santorini Escape (PKR 650,000) + Aegean Boutique Stay (PKR 180,000) + Caldera Sunset Cruise (PKR 65,000). Subtotal = PKR 895,000.00; discount = PKR 44,750.00; service = PKR 100.00; total = **PKR 850,350.00**.

## Browser and responsive checks
- Browser 1: ____________________ Result: ____________________
- Browser 2: ____________________ Result: ____________________
- Narrow screen tested (viewport): ____________________ Result: ____________________
- Console errors checked: ____________________
- HTML validation evidence saved: ____________________
