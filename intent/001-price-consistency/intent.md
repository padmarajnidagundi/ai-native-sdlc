# Intent: catch conflicting prices on the homepage

- Status: proposed
- Originator: drafted by Claude for the product owner to correct
- Source: reading https://indiarealtime.com/ on 21 Dec 2026

## Problem
The homepage shows the same price in more than one place, and the places can disagree.
On 21 Dec 2026 it showed:

| Price  | "Fuel Prices" card | Services list | Trending tile |
| ------ | ------------------ | ------------- | ------------- |
| Petrol | ₹102.12/L          | ₹102.12/L     | ₹106.39/L     |
| Diesel | ₹95.20/L           | not shown     | ₹96.70/L      |

Gold, silver and USD agreed everywhere they appeared. A visitor cannot tell which
petrol price is right, and nothing alerted us.

## Proposed outcome
One command tells us whether every repeated homepage price agrees, and names the
places that do not.

## Affected users and systems
- Visitors who read prices on the homepage
- Whoever maintains the homepage templates
- The site itself is only read, never changed

## Constraints
- No changes to the WordPress site
- No dependencies and no credentials
- One page request per run

## Open questions
1. The trending tile says "National average rates". The card and services list have
   no label. Are they stale, or a different basis such as one city?
2. Which value is correct?
