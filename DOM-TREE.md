# DOM Tree Example — Selected Journey Panel

```text
aside.plan-panel                         (parent)
├── div.plan-panel-head                  (child)
│   ├── p.eyebrow                        (sibling 1)
│   ├── h2 Your journey                  (sibling 2)
│   └── p.muted                          (text node is inside this paragraph)
├── div#selectedItems
├── div.budget-box
├── div.quote-box
├── button#continueButton
└── button#clearPlan
```

The `aside.plan-panel` is the parent. Its direct children include the heading, selected items, budget area, quotation, and buttons. Within `plan-panel-head`, the eyebrow paragraph and heading are siblings. The words `Your journey` form a text node inside the `h2` element. The planner creates selected-item rows dynamically with `document.createElement()` and inserts user-visible labels using `textContent`.
