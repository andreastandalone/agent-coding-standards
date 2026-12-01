# Project kickoff

> Checklist for the first agent session on a new project. Ask the owner each point, write every answer straight into its final place (usually a section of `AGENTS.md`), turn anything still open into an issue, then delete this file from the project. Never keep a "decided / open" list in `AGENTS.md`: it goes stale and misleads the next session.

## Questions for the owner

| # | Ask | Default | Answer goes to |
|---|---|---|---|
| 1 | Product in one or two sentences, and for whom | | `AGENTS.md`, top |
| 2 | Language of the repo (docs, comments, commits, issues) | English. Chat and reports for the owner are always in the owner's language | `AGENTS.md`, Absolute rules |
| 3 | UI languages, and which one is primary | | `AGENTS.md`, Absolute rules |
| 4 | Hosting, deploy trigger, staging or not | | `AGENTS.md`, Where it runs |
| 5 | Database: engine; shared between local and production? | Not shared | `AGENTS.md`, Where it runs |
| 6 | Where the running app reads its env in production | | `AGENTS.md`, Where it runs |
| 7 | Branch model | `develop` + optional `staging` + release-only `main` (`docs/standards/git-and-release.md`) | `docs/standards/git-and-release.md` if it differs |
| 8 | Release rules: who approves the version | The agent proposes, the owner approves | `AGENTS.md`, Rules for AI agents, if it differs |
| 9 | Repository public or private | Private | `AGENTS.md`, Where it runs |
| 10 | Design system: brand rules, tokens path, Pattern Library route | | `AGENTS.md`, Absolute rules and Where it runs |
| 11 | Absolute project rules, each with its approved exceptions | | `AGENTS.md`, Absolute rules |
| 12 | Third-party product names allowed in the repo? | Allowed | `AGENTS.md`, Absolute rules, if not |
| 13 | Issue tracker | GitHub Issues via `gh` (`docs/agents/issue-tracker.md`) | `AGENTS.md`, Issue tracker |
| 14 | Quality gate thresholds | `docs/standards/quality-gate.md`, section 8 | `AGENTS.md`, Commands, if they differ |

## Setup, once the stack is known

- [ ] `git init`, `develop` as the local default branch, `git config core.hooksPath .githooks`.
- [ ] Merge the snippets from `docs/standards/tooling/` (lint, Stylelint, `package.json`, `.gitignore`, CI).
- [ ] Wire the gate as one command (`check`) and the setup as another (`setup`); fill the Commands table in `AGENTS.md`.
- [ ] Create `docs/dependencies.md` from `docs/standards/templates/dependencies.md`.
- [ ] Install the agent skills pinned in `skills-lock.json` (`docs/standards/tooling/skills.md`).
- [ ] Run the gate once: a fresh project passes it before the first feature.
- [ ] Delete this file.
