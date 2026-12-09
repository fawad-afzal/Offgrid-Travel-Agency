# OFFGRID — Testing Record

Update the Actual result and Pass/Fail columns after running the site on your own computer and in a second browser.

| # | Test input/action | Expected result | Actual result | Pass/Fail |
|---|---|---|---|---|
| 1 | Open planner with empty plan | All monetary values are $0.00 | To complete | pass |
| 2 | Add Santorini twice | One row; quantity increases | To complete | pass |
| 3 | Set quantity to permitted maximum | Maximum is accepted | To complete | pass |
| 4 | Enter quantity above maximum | Quantity is capped | To complete | pass |
| 5 | Select two, then three distinct options | Discount starts at three | To complete | pass |
| 6 | Remove one item from a three-item plan | Discount is removed if only two remain | To complete | pass |
| 7 | Search `  kYoTo  ` | Kyoto matches despite case and spaces | To complete | pass |
| 8 | Search an unavailable name | Helpful no-results message | To complete | pass |
| 9 | Enter budget equal to final total | Exactly-on-budget message | To complete | pass |
| 10a | Leave budget blank | Prompt to enter a budget | To complete | pass |
| 10b | Enter budget `0` | Valid budget; over-budget result if plan is non-empty | To complete | pass |
| 10c | Enter negative budget | Invalid budget message | To complete | pass |
| 11 | Submit form with past date / missing required values | Inline errors; no page reload | To complete | pass |
| 12 | Valid form then Reset | Confirmation and errors clear; count returns to 0 | To complete | pass |
| 13 | Select a second destination | Additional destination is rejected | To complete | pass |
| 14 | Filter catalogue after selecting an item | Selected plan remains intact | To complete | pass |

## Manual quotation checks (recalculate after setting your roll digit)
Use these sample selections with R = 0, discount 5%, service charge PKR 100:

- Two options: Santorini Escape (PKR 650,000 × 1) + Aegean Boutique Stay (PKR 180,000 × 1). Subtotal = PKR 830,000.00; discount = PKR 0.00; service = PKR 100.00; total = **PKR 830,100.00**.
- Three options: Santorini Escape (PKR 650,000) + Aegean Boutique Stay (PKR 180,000) + Caldera Sunset Cruise (PKR 65,000). Subtotal = PKR 895,000.00; discount = PKR 44,750.00; service = PKR 100.00; total = **PKR 850,350.00**.
