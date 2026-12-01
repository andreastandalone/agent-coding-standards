# Round brief: <topic>

Shared brief for several agents working on the same round in parallel. Every agent reads it in full before starting. For a single session that continues earlier work, use `handoff.md` instead.

## Where you work

- Clone or worktree: `<path>`, branch `<branch>`. Never touch the main clone; no push, no merge.
- Reference material: `<path>`. Mockups are a specification of values to read in their source, not markup to copy.

## Final decisions (do not reopen)

- <decision>, source <issue/ADR/doc>

## In this round

- <area or file set>, owned by <agent or "any">

## Out of this round

- <what nobody touches, and why>

## Verification (mandatory before reporting)

- [ ] The gate is green.
- [ ] <UI: every page where the change appears, desktop and mobile widths, every theme the app has; the screenshot read, not only the test.>
- [ ] <Removed features leave no residue: dead code, orphan i18n keys, unused CSS.>
- [ ] <Never enter credentials; protected pages are checked on the code.>

## Report

<What to send back: files touched, what was verified and how, what was skipped.>
