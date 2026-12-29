# AI-Native SDLC, by Example

From intent to monitor in git: one real bug on indiarealtime.com, taken through every stage.

[![ci](https://github.com/padmarajnidagundi/ai-native-sdlc/actions/workflows/ci.yml/badge.svg)](https://github.com/padmarajnidagundi/ai-native-sdlc/actions/workflows/ci.yml)
![Node 20+](https://img.shields.io/badge/node-%3E%3D20-brightgreen)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-blue)

**The problem:** on 21 December 2026 the [indiarealtime.com](https://indiarealtime.com/)
homepage showed petrol at ₹102.12/L in two places and ₹106.39/L in a third.
**The change:** a command that finds conflicts like this. It was built through the six
stages of Anthropic's
[AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook),
and each stage left a file in git that the next stage reads.

![Animation of the AI-native SDLC loop. Plan, Design, Build, Test, Deploy and Maintain light up in turn, each showing what it leaves in git and who decides. Maintain leads back to Plan.](docs/ai-native-sdlc.svg)

## Quick start

You need Node 20 or later and git. There is nothing to install.

```sh
git clone https://github.com/padmarajnidagundi/ai-native-sdlc.git
cd ai-native-sdlc
npm test
```

The last lines should be:

```
# pass 4
# fail 0
```

Then run the check against the saved copy of the homepage from 21 December:

```sh
node src/check-prices.mjs test/fixtures/homepage-2026-12-21.html
```

```
CONFLICT  petrol: card ₹102.12, services ₹102.12, trending ₹106.39
CONFLICT  diesel: card ₹95.2, trending ₹96.7
```

## Commands

| Command | What it does | Needs network |
| --- | --- | --- |
| `npm test` | Runs the tests against saved HTML. This is the command that tells you whether the code works | No |
| `npm run check` | Checks the live homepage | Yes |
| `node src/check-prices.mjs <file-or-url>` | Checks a saved HTML file or any URL | Only for a URL |

Exit codes for the check:

| Code | Meaning |
| --- | --- |
| `0` | Every price agrees in every place |
| `1` | A price conflicts, or an expected price is missing. The problem is on the site, not in the script |
| `2` | The page or file could not be read |

The check only reads. It never changes the website.

## Repository layout

```
.
├── src/check-prices.mjs        # the check: a table of price places, checkPrices(html), and the CLI
├── test/
│   ├── check-prices.test.mjs   # one test per spec requirement
│   └── fixtures/               # HTML copied from the live site. Evidence: never edit, add a dated file
├── intent/
│   ├── TEMPLATE.md             # start every change here
│   ├── 001-price-consistency/  # intent.md → spec.md → plan.md for the check
│   └── 002-fix-homepage-fuel-prices/  # the next change, started by the monitor
├── .claude/
│   ├── skills/live-price-display/  # rules for any change that touches a displayed price
│   └── hooks/protect-fixtures.mjs  # blocks Claude from editing fixtures
├── .github/workflows/
│   ├── ci.yml                  # runs npm test on every pull request
│   └── monitor.yml             # runs npm run check against the live site, by hand for now
├── CLAUDE.md                   # commands and rules Claude Code follows in this repo
├── REVIEW.md                   # what a reviewer checks, by risk level
└── docs/where-to-start.md      # how to adopt this in your own team
```

## Common tasks

### Start a new change
1. Copy [intent/TEMPLATE.md](intent/TEMPLATE.md) to `intent/NNN-short-name/intent.md` and describe the problem.
2. After a person accepts it, write `spec.md`, then `plan.md`, beside it. Each needs approval before the next.
3. Write the tests from the plan, then the code. For a bug, the failing test comes first.

### Check a new price, or a new place on the page
Add a pattern to the `PRICES` table in [src/check-prices.mjs](src/check-prices.mjs), and add
a test for it. If it changes what the check reports, update the requirements in
[spec.md](intent/001-price-consistency/spec.md) first.

### The site's markup changed and tests no longer match it
Don't edit the existing fixture. Save the new markup as a new dated file, such as
`test/fixtures/homepage-2027-01-15.html`, and point the tests at it.

### Run the live check in CI
Run the **monitor** workflow from the Actions tab. To run it daily, add the `schedule`
shown in the comment at the top of [monitor.yml](.github/workflows/monitor.yml).

### Work with Claude Code
Open the repository in Claude Code. It reads [CLAUDE.md](CLAUDE.md), the price display
skill and the fixtures hook on its own. To try the next change, ask:

> Read intent/002-fix-homepage-fuel-prices/intent.md. Write spec.md beside it using the
> live-price-display skill, and flag anything a human must decide.

## The six stages

| Stage | What to read | Who decides |
| --- | --- | --- |
| 1. Plan | [intent.md](intent/001-price-consistency/intent.md): the problem and open questions | Product owner accepts or closes it |
| 2. Design | [spec.md](intent/001-price-consistency/spec.md): requirements and concerns, following the [price display skill](.claude/skills/live-price-display/SKILL.md) | Product owner settles the concerns |
| 3. Build | [plan.md](intent/001-price-consistency/plan.md), then [the code](src/check-prices.mjs), guided by [CLAUDE.md](CLAUDE.md) and a [hook](.claude/hooks/protect-fixtures.mjs) | Engineer approves the plan |
| 4. Test | [Tests](test/check-prices.test.mjs) mapped to the spec, run by [CI](.github/workflows/ci.yml) | Tests must pass |
| 5. Deploy | [REVIEW.md](REVIEW.md): what a reviewer checks on the pull request | Code owner merges |
| 6. Maintain | [Monitor](.github/workflows/monitor.yml), whose finding became [the next intent](intent/002-fix-homepage-fuel-prices/intent.md) | Service owner fixes, schedules or dismisses it |

The last row is the loop: a result from the running check starts the next change at stage 1.

`git log --reverse` shows the stages in order. Claude drafted them all in one session, so
the documents are marked as proposed or awaiting review. In real use, each approval
happens before the next stage starts.

## Spec-driven development

This repository is built spec-first: the code is written from an approved spec. Prompts
and memory are not the source. Every change goes through the same lifecycle:

```
intent.md  ->  spec.md  ->  plan.md  ->  tests  ->  code  ->  monitor  ->  next intent.md
   why           what          how       proof    result     feedback
```

1. **Intent.** State the problem, the evidence and the open questions. Say what success
   looks like, but leave out the solution. See [intent.md](intent/001-price-consistency/intent.md).
2. **Spec.** List numbered requirements, what is out of scope, and "concerns for a human":
   the decisions the spec cannot make by itself. See [spec.md](intent/001-price-consistency/spec.md).
3. **Plan.** Name the files in order and the decisions taken, and map each requirement to
   a test. See [plan.md](intent/001-price-consistency/plan.md).
4. **Tests first.** Write tests for each requirement before the code. For a bug, the
   failing test comes first.
5. **Code.** Write the code until the tests pass. If the code has to differ from the plan,
   update `plan.md` in the same pull request so the documents stay true.
6. **Feedback.** The running check reports what it finds, and a finding becomes a new
   intent. That is how [intent 002](intent/002-fix-homepage-fuel-prices/intent.md) started.

Rules that keep the spec in charge:

- A person approves each document before the next one is written. Claude can draft all of
  them, but only a human marks an intent as accepted.
- Each requirement has a test. A requirement without one is not done.
- When code and spec disagree, change one of them on purpose. Don't let them drift.
- Fixtures are evidence from the live site. Add a new dated file instead of editing one to
  make a test pass.

Why work this way with AI: the spec is a short, reviewable file that both people and
Claude read. A person can check that it is right in a few minutes, and it gives Claude
less to guess, so the generated code is easier to review.

## What to measure

Pick one number for speed and one for quality, so speed doesn't come at the cost of
quality. Proposed for this repository:

- **Speed:** days from a failed `npm run check` to a passing one
- **Quality:** reverted pull requests divided by merged pull requests

Useful signals along the way:

- Time from the first conversation to a committed `intent.md`
- Edits to `spec.md` after `plan.md` exists, which suggest the design was not settled
- Time from a failed check to a triaged intent

## Start in your own team

[docs/where-to-start.md](docs/where-to-start.md) applies Anthropic's
[where and how to start](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start)
guide to this repository. It covers:

- **Prerequisites,** with what this repository has and what is missing
- **Targets and risk levels:** exploration, routine and critical, each with its own depth of review
- **A first eval set,** built from the 21 December incident
- **Owners** for each role
- **Finding the stage where work waits longest,** and where each stage sits on crawl, walk, run
- **A 30-day check** that decides whether to roll out, add tests or go back to shadow mode

## Left out to stay small

The playbook also covers agent evals in CI, automated Claude review of pull requests,
managed settings, production approval hooks, security scans and on-call use in Slack.
This example has no production deployment or API key, so it includes none of them.
Two limits to know about: the hook covers Claude's Edit and Write tools but not shell
commands, and requiring CI or a code owner's approval needs GitHub branch protection.

## FAQ

### What is an AI-native SDLC?
A way of building software in which AI drafts the work at every stage and people make the
decisions. Each stage saves its result in git, so the next stage, human or AI, can read it.

### Do I need Claude Code to use this example?
No. The tests, the price check and all the documents work without it. Claude Code is what
uses `CLAUDE.md`, the skill and the hook.

### Do I need an API key?
No. Nothing in this repository calls an AI model when it runs.

### Why does `npm run check` fail when `npm test` passes?
They test different things. `npm test` checks the code against saved HTML. `npm run check`
checks today's live site, so exit code 1 means the site shows conflicting or missing
prices. See [the exit codes](#commands).

### Why regular expressions instead of an HTML parser?
The check reads twelve fixed values, which doesn't justify a dependency. If the markup
changes, a pattern stops matching and the value is reported as missing, never as a pass.
The reasoning is in [plan.md](intent/001-price-consistency/plan.md).

### How do I use this in my own project?
Copy [the intent template](intent/TEMPLATE.md) and describe one small problem. Then write
`spec.md` and `plan.md` beside it, with a person approving each one before the next begins.
Replace `CLAUDE.md` and the skill with your own project's commands and rules.
To choose where to begin, follow [docs/where-to-start.md](docs/where-to-start.md).

### Is this an official Anthropic project?
No. It is an independent example based on Anthropic's published playbook.

## Contributing

First-time contributors are welcome. Look for issues labelled
[`good first issue`](https://github.com/padmarajnidagundi/ai-native-sdlc/labels/good%20first%20issue) or
[`help wanted`](https://github.com/padmarajnidagundi/ai-native-sdlc/labels/help%20wanted).
If none are open, you could:

- Fix a typo, or improve an explanation that confused you
- Add a test for a case the price check does not cover yet
- Add an intent for a small problem, using [the template](intent/TEMPLATE.md)

To send a change:

1. Fork the repository and create a branch, such as `fix/usd-pattern`.
2. For a code change, start from an intent in `intent/`. Read its `intent.md`, `spec.md`
   and `plan.md` before editing code.
3. Run `npm test` and make sure it ends with `fail 0`.
4. Open a pull request. Say which intent it implements, and what a reviewer should check
   (see [REVIEW.md](REVIEW.md)).

Rules reviewers check (see [REVIEW.md](REVIEW.md)):

- Don't edit files in `test/fixtures/`. Add a new dated file instead.
- If the code differs from `plan.md`, update `plan.md` in the same pull request.
- Don't add dependencies without a reason in the plan.

## Questions?

- 💬 Ask in [GitHub Discussions](https://github.com/padmarajnidagundi/ai-native-sdlc/discussions)
- 🐛 Report bugs in [GitHub Issues](https://github.com/padmarajnidagundi/ai-native-sdlc/issues)

We usually reply within 24 to 48 hours.
