# Plan: homepage price consistency check

- Input: [intent.md](intent.md), [spec.md](spec.md)
- Status: awaiting engineer review

## Files, in order
1. `test/fixtures/homepage-2026-12-21.html`: price markup copied from the live page
2. `test/check-prices.test.mjs`: tests for each requirement
3. `src/check-prices.mjs`: a table of places, `checkPrices(html)`, and the command line
4. `.github/workflows/ci.yml`: run the tests on every pull request

## Tests
| Spec requirement | Test |
| --- | --- |
| 1, 2 | The captured page reports petrol and diesel only |
| 2 | The same page with matching prices reports nothing |
| 3 | A renamed CSS class is reported as missing |
| 4, 5 | The command exits 0, 1 and 2 for matching, conflicting and unreadable files |

## Decisions
- Regular expressions, not an HTML parser. Twelve fixed readings do not justify a
  dependency, and a pattern that stops matching is reported as missing.
- CI tests the fixture, not the live site, so a site problem cannot block a merge.

## Risk
Low. Read-only, and no production access.
