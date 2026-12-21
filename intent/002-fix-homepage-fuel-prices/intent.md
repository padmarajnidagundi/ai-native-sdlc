# Intent: show one petrol and one diesel price on the homepage

- Status: proposed, waiting for the product owner
- Originator: drafted by Claude from a check result
- Source: `npm run check` against the live homepage, 21 Dec 2026

## Problem
```
CONFLICT  petrol: card ₹102.12, services ₹102.12, trending ₹106.39
CONFLICT  diesel: card ₹95.2, trending ₹96.7
```

## Proposed outcome
`npm run check` exits 0, or each number has a label saying what it covers.

## Affected users and systems
- Visitors comparing fuel prices
- The homepage templates for the fuel card, services list and trending tile

## Constraints
The fix belongs in the WordPress theme or its data source, not in this repository.

## Open questions
1. Do the places read different stored values, or was one of them cached?
2. Which value matches the state-by-state data on `/fuel-price/`?
3. If both numbers are intended, what should the unlabelled one be called?
