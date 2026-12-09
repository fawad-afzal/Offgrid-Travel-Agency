# Development Log — Complete with your actual observations

Use this as a template and replace the sample entries with your own genuine development history and bugs observed while testing.

## Stages
1. Reviewed Assignment 2 and identified the original brand assets, page structure, and CSS appearance to retain.
2. Reorganized the three pages around Home, Interactive Planner, and Request Form; created shared catalogue data.
3. Implemented filtering, selection, quantity limits, quotation, budget checks, and form validation.
4. Tested the interface at desktop and narrow viewport widths; corrected issues found during testing.

## Bug records — verify and update with your own test evidence
- **Bug 1:** A budget input is read as a string. **Cause:** Form controls return text. **Correction:** Convert the value with `Number()` after checking for a blank string. **Test:** Try blank, zero, negative, and a valid positive budget.
- **Bug 2:** Adding the same option twice could create duplicate plan rows. **Cause:** The code did not search for an existing ID first. **Correction:** Use a `while` loop to find the existing ID and update its quantity. **Test:** Add one catalogue option twice and confirm one selected row remains.

## Design decision
The planner allows one main destination but multiple stays and experiences. This is more suitable for a coherent international itinerary than combining several unrelated destination packages in one plan.
