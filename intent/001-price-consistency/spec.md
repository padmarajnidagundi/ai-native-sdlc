# Spec: homepage price consistency check

- Input: [intent.md](intent.md)
- Policy applied: [live-price-display](../../.claude/skills/live-price-display/SKILL.md)
- Status: awaiting product owner review

## Requirements
1. Read petrol, diesel, gold, silver and USD from each homepage place that shows them.
2. Report a **conflict** when two places show different values for the same price.
   Any difference counts; there is no tolerance, because both should print one stored value.
3. Report a **missing** reading when an expected place has no readable price. A template
   change must not look like a pass.
4. Exit codes: `0` all agree, `1` conflict or missing reading, `2` page could not be read.
5. Accept a saved HTML file or a URL. Default to the live homepage.

## Out of scope
- Deciding which value is correct
- Fixing the site
- Other pages, including `/hi/` and city pages

## Concerns for a human
- **Label or bug?** If the card is deliberately a different basis, the fix is a label
  and requirement 2 needs an exception. The check cannot decide this. Until the product
  owner does, a conflict means "a visitor sees two numbers", not "the data is wrong".
- **Markup coupling.** The check reads CSS classes from the live theme, so a redesign
  will produce missing readings. That is intended.
