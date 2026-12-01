# Agent coding standards

How an AI coding agent (Claude Code, Codex and similar) works on a project where it writes most of the code: rules, processes and configuration. Distilled from several real projects (web apps with frontend, API, database, CI deploy). It holds only what applies to any project, without domain, project names, fixed stack or aesthetic.

## Principles behind everything

- **Maximum simplicity.** The minimum solution that solves the problem; no duplication or complication without a reason.
- **No band-aids.** Fix at the root; a workaround is declared as such, with its cost.
- **Think laterally.** Before pushing down the obvious road, ask whether the problem can be removed instead of solved.
- **The gate enforces what can be checked.** An agent can ignore a written rule, so every rule a machine can check becomes a lint rule, a test, a type or a CI step (`docs/standards/quality-gate.md`).
- **Verify before claiming.** Real state (code, issues, files, data) always beats memory.
- **Decisions belong to the owner.** The agent recommends, explains in plain words, then executes on an explicit ok.
- **Never the em dash** (U+2014), in any text, comment or message.

## How to use it

1. Copy `AGENTS.md`, `CLAUDE.md`, `skills-lock.json`, `docs/`, `.claude/` and `.githooks/` into the root of the repo (not this README, not `LICENSE`). Everything the standards bring lives in `docs/standards/`, so the rest of `docs/` stays free for the project's own material.
2. Open the first agent session: `AGENTS.md` sends the agent to `docs/standards/kickoff.md`, which walks you through the open choices (languages, hosting, database, release rules, public or private, design system, gate thresholds), writes each answer in its final place, sets up hooks, lint, CI and skills, then deletes itself.
3. `CONTEXT.md`, `CHANGELOG.md` and `docs/dependencies.md` are created from `docs/standards/templates/` when first needed. ADRs fill `docs/adr/` over time.

On an existing project the rules are the TARGET: every touched file moves toward them, no unplanned big-bang migrations.

## Layout

```
AGENTS.md            project instructions: only what the code cannot say
CLAUDE.md            points to AGENTS.md
skills-lock.json     third-party agent skills, pinned to a commit
docs/
  standards/         all the rules, read before the matching work
    kickoff.md       first-session checklist (deleted after use)
    templates/       issue, handoff, round brief, CONTEXT.md, CHANGELOG.md, dependencies
    tooling/         lint snippets, CI, gitignore, skills, setup notes
  agents/            glossary and ADR usage, issue tracker, triage labels (path expected by the skills)
  adr/               decision records (template inside; path expected by the skills)
.claude/             settings, SessionStart hook, /release command, ui-slop-check skill
.githooks/           pre-commit, pre-push
```

## File map

| File | Contents | Who reads it |
|---|---|---|
| `AGENTS.md` | Project template: documentation map with triggers, absolute rules, where it runs, commands, architecture and working notes, agent rules | Every agent, every session |
| `docs/standards/collaboration.md` | How to work with the owner: act or stop, never invent, the owner's material, messages, questions, recommendations | Every agent, every session |
| `docs/standards/agent-workflow.md` | Verify before claiming, the loop for every piece of work, issues, subagents, parallel sessions, memory, delivery | Every agent, every session |
| `docs/standards/quality-gate.md` | The gate: one command, each kind of slop and what stops it, dependencies, trustworthy tests, making the wrong thing impossible | Before writing code |
| `docs/standards/coding-standards.md` | General code rules | Before writing code |
| `docs/standards/frontend-standards.md` | UI/CSS rules and AI slop tells | Before UI work |
| `docs/standards/ux-principles.md` | Product and UX rules: mobile, consistency, redesigns, mockups, flows, gating | Before designing or changing a surface |
| `docs/standards/writing-rules.md` | Every text a person reads: banned constructions, tone, product and marketing copy, i18n, LLM text | Before writing copy |
| `docs/standards/git-and-release.md` | Branches, commits, releases, CHANGELOG, migrations, production safety, deploy, secrets, public repositories | Before git, deploy, DB work |
| `docs/standards/engineering-lessons.md` | Gotchas already paid for: general first, then by technology | Before touching the matching area |
| `docs/standards/templates/*` | Issue, handoff, round brief, glossary, changelog, dependency register | When first needed |
| `docs/standards/tooling/*` | Lint snippets, CI template, gitignore, agent skills, reference copy of the global rules | Kickoff |

## Left out on purpose

- **Skill copies of the standards**: in a project the docs are the source. If you also keep `coding-standards` or `frontend-standards` as global skills, copy the doc text into them.
- **Project memory file**: the agent's native memory covers preferences; project traps go into the Working notes of `AGENTS.md`, general ones into `docs/standards/engineering-lessons.md`, decisions into ADRs.
- **Stack-specific tooling** (fixed ports, workspace filters, framework plugins): added at kickoff once the stack is chosen.
- **Aesthetics**: fonts, palettes and brand belong to each project's design system. These standards only ban the patterns that read as machine-made (`docs/standards/frontend-standards.md`, section 8).

## Credits

- The quality gate, the "working notes" and the slop-to-control table owe a lot to Valerio Innocenti Sedili's talk [Vibe coding senza slop](https://github.com/innocentiv/vibe-coding-without-slop) (BolognaJS, November 2026) and to the [cedo](https://github.com/innocentiv/cedo) repository it describes.
- The AI slop tells in `docs/standards/frontend-standards.md` and the `ui-slop-check` skill are adapted from [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0).
- Pinned skills: [mattpocock/skills](https://github.com/mattpocock/skills) and [Intent](https://github.com/ghaida/intent) by Ghaida Zahran (CC0).

## License

MIT, see `LICENSE`.
