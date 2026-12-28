# Where and how to start

This page applies Anthropic's article
[The path to an AI-native SDLC: where and how to start](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start)
to this repository. The article's advice in one line: agree on targets, find the stage
where work waits longest, and fix it with one team. Then repeat.

Each section below gives the article's step, what this repository does, and what is
still missing. Anything marked **proposed** is waiting for a person to decide.

## Before you begin: prerequisites

The article lists six things one team needs before step 1.

| Prerequisite | This repository |
| --- | --- |
| The team uses Claude Code on real work every week | All six stages were drafted in Claude Code |
| Agents can read and check the code: a repo map and a short `CLAUDE.md` | [CLAUDE.md](../CLAUDE.md) holds the commands and known mistakes. There is no separate repo map, because the code is two files |
| Session telemetry goes to a system you already monitor | **Missing.** Nothing is exported |
| Limits on what agents can reach | Partly. A [hook](../.claude/hooks/protect-fixtures.mjs) blocks edits to fixtures. The sandbox is not configured |
| Tests and build run with one command | `npm test`, which takes a few seconds, so Claude can check its own work |
| One owner for the rollout, plus a senior sponsor | **Missing.** See [Owners](#owners) |

## Step 1: agree on targets

### One number for speed, one for quality

The quality number stops speed being bought with worse output. **Proposed** for this
repository:

- **Speed:** days from a failed `npm run check` to a passing one, for the same problem.
  The article lists this as the Maintain stage measure: problem detected to fix live.
- **Quality:** reverted pull requests divided by merged pull requests.

The first measurement is open. The check failed on 21 December 2026
([intent 002](../intent/002-fix-homepage-fuel-prices/intent.md)), and the site is not fixed yet.

### Risk levels

Not every change needs the same review. If it does, review stays the bottleneck. A
senior engineer and the owner of each control sort changes into three levels.
**Proposed** levels for this repository:

| Level | Examples here | What people review |
| --- | --- | --- |
| Exploration | One-off scripts, draft documents | The output |
| Routine | Changes to `src/check-prices.mjs` that have tests mapped to `spec.md`, README edits | Test results and the [REVIEW.md](../REVIEW.md) findings |
| Critical | `test/fixtures/`, `.claude/` hooks and settings, `.github/workflows/` | Every step, from spec to merge |

Fixtures count as critical because they are the evidence. Hooks, settings and workflows
are the controls themselves. Each intent records its level in the `Risk` line of
[the template](../intent/TEMPLATE.md).

Start with more checks and fewer shortcuts. Reduce approvals only when the quality number
shows it is safe.

### A small eval set

An eval set is a short list of past problems that Claude, a review rule or a new skill
must catch. Build it from incidents, reverts, bugs that review missed, and review comments
that found real problems.

This repository has one case so far: the 21 December petrol and diesel conflict, saved as
[homepage-2026-12-21.html](../test/fixtures/homepage-2026-12-21.html) and tested in
[check-prices.test.mjs](../test/check-prices.test.mjs). Add a case for every fixed incident.
Run the set again whenever a rule, skill or model changes.

### Owners

The article names five roles. This repository already uses four of them, in
[the six stages table](../README.md#the-six-stages):

| Article's role | Owns | Here |
| --- | --- | --- |
| Executive sponsor | Priorities, one approach for all teams | **Not assigned** |
| Product owner | Intent and spec: what to build | Accepts `intent.md`, settles concerns in `spec.md` |
| Tech lead | The review policy | Engineer who approves `plan.md`; owns `REVIEW.md` |
| Security lead | Security review from the start | **Not assigned** |
| Platform engineer, release manager | Approval gates | Code owner who merges; service owner of the monitor |

## Step 2: find your bottleneck

### Measure the waits

For one to three months of work, record when each stage started and when it finished.

| Stage | Starts | Ends | Source here |
| --- | --- | --- | --- |
| Plan | Problem seen | `intent.md` accepted | git log of `intent/` |
| Design | Intent accepted | `spec.md` accepted | git log of `intent/` |
| Build and test | Spec accepted | Pull request ready | Pull request history |
| Deploy: CI | CI starts | CI result | Actions history |
| Deploy: review | Pull request ready | Approved | Pull request history |
| Deploy: release | Merged | Live | Not applicable: nothing is deployed |
| Maintain | Check fails | Check passes | Monitor runs |

This repository has one change, so it has no wait data yet. The longest wait is the
stage to fix first. That stage also needs an owner who has time for it each week.

### Crawl, walk, run

The article describes three levels for each stage:

- **Crawl:** people prompt Claude.
- **Walk:** Claude drafts, and people approve.
- **Run:** people set limits and policies, and Claude works within them.

Where this repository is:

| Stage | Now | What run would look like |
| --- | --- | --- |
| Plan | Walk: Claude drafts `intent.md`, the product owner accepts it | Claude drafts intents from a skill the product team owns, shared as a plugin |
| Design | Walk: Claude writes `spec.md` using the price display skill | Low-risk specs are approved inside the team |
| Build | Walk: built from `plan.md` with `CLAUDE.md`, a skill and a hook | Several sessions in parallel, each isolated, with a clear definition of done |
| Test | Walk: CI runs `npm test` on every pull request | `/code-review` before each pull request; evals measure whether setup changes help |
| Deploy | Walk: `REVIEW.md`; a code owner approves every merge | Approval depends on the risk level; Claude Approvals (beta) applies team rules |
| Maintain | Walk, partly: the monitor runs by hand, and its finding became intent 002 | The monitor runs on a schedule; Claude drafts the intent and the owner decides |

## Step 3: fix the bottleneck you picked

Pick one real change. Not an eight-feature project, and not a one-person fix. Before you
start, the change needs real example inputs, at least ten acceptance cases with expected
results, and policies in the repository with named owners. If any of these is missing,
pick another change.

Automate in three steps:

1. **By hand.** Prompt each step yourself until Claude catches your past bugs.
2. **Shadow.** Claude reviews but does not act. Compare its findings with the team's
   decisions until it misses nothing serious.
3. **Automated.** Claude reviews before a person approves. Pause if reverts rise.

Write a rule as a skill before you enforce it. When a rule has no exceptions, make it a
hook, as this repository does for fixtures.

### After 30 days

Compare against the targets from step 1:

| | Revert rate not up | Revert rate up |
| --- | --- | --- |
| **Speed target met** | Roll out to more teams | Add tests for the bugs that got through |
| **Speed target missed** | Check that you picked the right bottleneck | Go back to shadow mode |

Fixing one bottleneck shows you the next one. The article says testing and CI is often
the next one.

## Next steps for this repository

1. A person accepts or changes the proposed targets and risk levels on this page.
2. Name an owner for the monitor alerts, then put it on a schedule
   (see the comment in [monitor.yml](../.github/workflows/monitor.yml)).
3. Record the first speed measurement when intent 002 is fixed.
4. Add an eval case for each new incident.
