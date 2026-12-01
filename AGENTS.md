# <Project name>

<One or two sentences: what the product does and for whom.>

> **First session on a new project:** follow [docs/kickoff.md](docs/kickoff.md), then delete it. Every answer goes straight into its section below; open points become issues.

This file holds only what an agent cannot read in the code in a minute. Keep it under ~20k characters: when Architecture notes grow past that, move them into the skill `.claude/skills/<project>-architecture/SKILL.md` (its description lists the areas it covers) and leave a one-line pointer here.

## Documentation map

**Always read, every session:**
- [docs/collaboration.md](docs/collaboration.md): how to work with the owner (when to act, when to stop, how to ask, what never to invent).
- [docs/agent-workflow.md](docs/agent-workflow.md): verify before claiming, the loop for every piece of work, issues, subagents, delivery.

**Read before the matching work:**

| Before | Read |
|---|---|
| Writing or reviewing code | [docs/coding-standards.md](docs/coding-standards.md), [docs/quality-gate.md](docs/quality-gate.md) |
| UI, CSS or component work | [docs/frontend-standards.md](docs/frontend-standards.md); before delivering it, the skill `ui-slop-check` |
| Designing or changing a surface | [docs/ux-principles.md](docs/ux-principles.md) |
| Writing any text a person reads | [docs/writing-rules.md](docs/writing-rules.md) |
| Git, release, deploy, migrations, production | [docs/git-and-release.md](docs/git-and-release.md) |
| Touching an area with known traps | the matching section of [docs/engineering-lessons.md](docs/engineering-lessons.md) |
| Installing or using agent skills | [docs/tooling/skills.md](docs/tooling/skills.md) |

These are TARGET rules: existing code may not comply yet; every file you touch moves toward them. Rules a machine can check are enforced by the gate, not by this text.

## Absolute rules

- **Never an em dash** (U+2014) in UI text, code, comments, commits, docs, chat. Anywhere.
- <Project rule, e.g. "red only on destructive buttons">. <Owner-approved exception, if any, written right here.>
- <UI language, brand casing, forbidden words>

## Where it runs

- **Hosting and deploy:** <provider; what triggers a deploy; staging or not>
- **Database:** <engine; shared between local and production or not. If shared, every migration and script touches real data.>
- **Production env:** <where the running app reads its env: file, process manager config, platform settings>
- **Repository:** <public or private. Public: the rules in `docs/git-and-release.md`, "Public repository", apply.>
- **Design system:** <tokens path; shared UI primitives path; Pattern Library route, if any>

## Commands

Only the gate and what is not obvious from `package.json` or its equivalent.

| Command | Use |
|---|---|
| `<setup>` | Fresh clone to a green gate: dependencies, env file, databases, agent skills. Safe to re-run. |
| `<check>` | The gate. Run after every piece of work. |
| `<...>` | <visual check, workspace filter, anything an agent would not guess> |

Formatter only on touched files, never on the whole repo.

## Architecture notes

<Only non-obvious facts: auth model, one-process constraints, caching, what is gated by plan. One short bullet each, linked to its ADR when there is one.>

## Working notes

Hard-won, and expensive to rediscover. Add to this list when something costs you a cycle.

<!-- One bullet per note: the rule, what happened, what it cost. Project-specific only: lessons that apply to any project go into docs/engineering-lessons.md. -->

## Rules for AI agents

- **Commits:** free once the work is verified and the gate is green, always with an explicit pathspec (`git commit -m "..." -- <files>`). Never `git add .`, `git add -A` or a bare `git commit`.
- **Push:** free on branches that do not deploy. Never push to `main` directly (it deploys).
- **Release and deploy:** only when the owner asks ("publish", "release", "deploy"); that request covers merge, push and deploy in one go. The agent proposes the version, the owner approves it. Never on the agent's initiative: propose it.
- **Before any risky DB operation**: back up first, then ask. Production config is never touched without instruction.
- **No new dependency without a written reason** (`docs/dependencies.md`, see `docs/quality-gate.md`).
- **Search before writing**: reuse or extend what exists; no duplication.
- **State success criteria before multi-file changes**; do not report completion until they are met and verified.
- **No unrequested features**, no "while I'm here" changes.
- **Clarifying questions before coding**, never after. Never silently pick an interpretation.
- **Pattern Library is mandatory** (if the project has one): every new or changed UI component gets a live specimen there, or it is not done.
- **CHANGELOG.md** (root, created from `docs/templates/CHANGELOG.md` at the first release): user-facing items only, neutral developer language, every edit shown to the owner before committing.

## Domain

Vocabulary lives in `CONTEXT.md` at the root (created from `docs/templates/CONTEXT.md` when the first term gets fixed); architectural decisions in [docs/adr/](docs/adr/). See [docs/agents/domain.md](docs/agents/domain.md).

## Issue tracker

Issues live in <GitHub Issues for owner/repo>. See [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md) and [docs/agents/triage-labels.md](docs/agents/triage-labels.md). Templates in [docs/templates/](docs/templates/).

## Planning artifacts

- `docs/tasks/`: implementation plans. Read only when asked or referenced by name.
- `docs/reports/`: analyses and reviews. Read only when referenced by name.
- `docs/_done/`: archived documents, kept as they were (the real state is in the code and `CONTEXT.md`). A short index in `docs/_done/README.md`: file, what it was, issue.
- `handoff/`: local, untracked material from the owner (screenshots, mockups, sample files). Look here before any UI round.

## Precedence

- The owner's explicit instruction in the current session wins over everything below it.
- This file and the docs above win over the agent's default behavior and over third-party skills.
- On fonts, colors and brand, the project's design system always wins: third-party skills give structure, states and micro-interactions, not the aesthetic. Conflicts are flagged, never applied without asking.
