# ai-native-sdlc

A practical AI-native SDLC playbook using indiarealtime.com as an example.

It takes one small, real problem through the six stages of Anthropic's
[AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook).
Each stage leaves a file in git that the next stage reads.

![Animation of the AI-native SDLC loop. Plan, Design, Build, Test, Deploy and Maintain light up in turn, each showing what it leaves in git and who decides. Maintain leads back to Plan.](docs/ai-native-sdlc.svg)

**The problem:** on 21 December 2026 the [indiarealtime.com](https://indiarealtime.com/)
homepage showed petrol at ₹102.12/L in two places and ₹106.39/L in a third.
**The change:** a command that finds conflicts like this.

## Run it

Needs Node 20 or later. There is nothing to install.

```
npm test         # offline, uses a saved copy of the page's price markup
npm run check    # reads the live homepage; exits 1 if prices conflict
```

To see the conflict even after the site is fixed:

```
node src/check-prices.mjs test/fixtures/homepage-2026-12-21.html
```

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

## Try the next change

Open this repository in Claude Code and ask:

> Read intent/002-fix-homepage-fuel-prices/intent.md. Write spec.md beside it using the
> live-price-display skill, and flag anything a human must decide.

## What to measure

- Time from the first conversation to a committed `intent.md`
- Edits to `spec.md` after `plan.md` exists, which suggest the design was not settled
- Time from a failed check to a triaged intent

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

### Does the price check change the website?
No. It reads the homepage once per run and prints what it finds.

### Why does `npm run check` fail?
Exit code 1 means it found prices that disagree, or a price it could not find on the page.
Exit code 2 means it could not read the page. `npm test` is the command that tells you
whether the code works.

### How do I use this in my own project?
Copy [the intent template](intent/TEMPLATE.md) and describe one small problem. Then write
`spec.md` and `plan.md` beside it, with a person approving each one before the next begins.
Replace `CLAUDE.md` and the skill with your own project's commands and rules.

### Is this an official Anthropic project?
No. It is an independent example based on Anthropic's published playbook.

## Questions?

If you have any questions:

- 💬 Open a [GitHub Discussion](https://github.com/padmarajnidagundi/ai-native-sdlc/discussions)
- 🐛 Report bugs via [GitHub Issues](https://github.com/padmarajnidagundi/ai-native-sdlc/issues)

**Response time:** Typically 24-48 hours.

---

### First-Time Contributors Welcome! 👋👋👋👋👋👋

New to open source? No problem! Look for issues labelled
[`good first issue`](https://github.com/padmarajnidagundi/ai-native-sdlc/labels/good%20first%20issue) or
[`help wanted`](https://github.com/padmarajnidagundi/ai-native-sdlc/labels/help%20wanted).
We provide mentorship and guidance to help you succeed.

If none are open, here are some ways to start:

- Fix a typo, or improve an explanation that confused you
- Add a test for a case the price check does not cover yet
- Add an intent for a small problem, using [the template](intent/TEMPLATE.md)

Fork the repository, make your change on a branch, run `npm test`, and open a pull request.

**Thank you for making the AI-native SDLC easier to learn for everyone!** 🚀
