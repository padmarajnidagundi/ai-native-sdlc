---
name: live-price-display
description: Rules for showing or checking live prices (fuel, gold, silver, currency) on indiarealtime.com. Use when writing a spec, code or review that touches a displayed price.
---

# Live price display

1. The same price must have the same value everywhere on a page.
2. If two numbers differ on purpose, each needs a visible label saying what it covers,
   such as "National average" or "Delhi".
3. Always show the unit: `/L`, `/g`, or the currency pair.
4. A missing price is shown as `—`, never as 0 or an unmarked old value.
5. Do not guess which of two conflicting values is right. Report both and ask.

If a spec breaks one of these rules, list it under "Concerns for a human".
