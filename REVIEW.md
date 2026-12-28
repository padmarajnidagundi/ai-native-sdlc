# Review guide

For Claude or a human reviewing a pull request. Findings inform the code owner, who
makes the merge decision.

1. **Bugs.** Can a changed or missing price be reported as a pass?
2. **Security.** Any new dependency, credential, or write access to the site?
3. **Compliance.** Does the diff match `spec.md` and `plan.md`, and follow the
   `live-price-display` skill?

How closely to look depends on the risk level in the intent
([levels](docs/where-to-start.md#risk-levels)):

- **Exploration:** check the output.
- **Routine:** check the test results and the three points above.
- **Critical:** check every step, from `spec.md` to the diff. This covers any change to
  `test/fixtures/`, `.claude/` or `.github/workflows/`, whatever the intent says.

Mark a finding **Important** if it gives a wrong result or breaks the spec. Everything
else is a nit; list at most five. Don't review what `test/fixtures/` files contain, because
they are copied from the live site. Check only that a change adds a new dated file and
edits none.
