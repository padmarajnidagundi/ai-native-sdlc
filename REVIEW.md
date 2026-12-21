# Review guide

For Claude or a human reviewing a pull request. Findings inform the code owner, who
makes the merge decision.

1. **Bugs.** Can a changed or missing price be reported as a pass?
2. **Security.** Any new dependency, credential, or write access to the site?
3. **Compliance.** Does the diff match `spec.md` and `plan.md`, and follow the
   `live-price-display` skill?

Mark a finding **Important** if it gives a wrong result or breaks the spec. Everything
else is a nit; list at most five. Skip `test/fixtures/`.
