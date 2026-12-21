# CLAUDE.md

Example of an AI-native SDLC, using indiarealtime.com. Node 20+, no dependencies.

## Commands
- `npm test`: run all tests. Healthy output ends with `fail 0`.
- `npm run check`: check the live homepage. Exit 1 means it found a problem on the
  site, not that the script broke. Exit 2 means the page could not be read.

## Conventions
- Each change has a folder in `intent/` holding `intent.md`, `spec.md` and `plan.md`.
  Read all three before editing code.
- If the code has to differ from `plan.md`, update `plan.md` in the same pull request.
- Only a human marks an intent as accepted.
- For a bug, write the failing test first.

## Things Claude gets wrong
- Editing `test/fixtures/` to make a test pass. Fixtures are evidence copied from the
  live site. Add a new dated file instead. A hook blocks edits.
- Calling one of two conflicting prices "correct". The check cannot know that.
