# Agent skills

Third-party skills this pack relies on, pinned to one commit in `skills-lock.json` at the repo root, so every project and every contributor runs the same instructions under the same name. The installed copies are not committed (like `node_modules`); the lock is.

Skills run with the agent's full permissions: read a skill in full before adding it or moving its pin. Pin to a commit at least a week old, as for packages (`docs/standards/quality-gate.md`, section 4).

## The set

| Skill | Source | Use it |
|---|---|---|
| `grill-with-docs` | mattpocock/skills | Before every feature: numbered questions with a recommended answer each; writes the ADR and the glossary as answers come |
| `code-review` | mattpocock/skills | After every piece of work, by a fresh agent: standards and what the issue asked for |
| `improve-codebase-architecture` | mattpocock/skills | Every so often: refactorings where `git log` shows the code keeps changing |
| `domain-modeling` | mattpocock/skills | Fixing a term in the glossary, recording a decision |
| `to-spec`, `to-tickets`, `triage` | mattpocock/skills | Turning a discussion into a spec, tickets, triaged issues |
| `tdd` | mattpocock/skills | Test first, red then green |
| `diagnosing-bugs` | mattpocock/skills | A bug, before proposing a fix |
| `handoff` | mattpocock/skills | End of a session that continues later |
| `intent` | ghaida/intent | UX reasoning: principles, the UX anti-pattern catalog (dark patterns included), routing to the others |
| `evaluate` | ghaida/intent | A UX review ranked by severity, with the fix for each issue |
| `fortify` | ghaida/intent | Every state outside the happy path: errors, empty, loading, edge cases |
| `include` | ghaida/intent | Accessibility as design, not compliance |

The UX skills give method, not aesthetics. On fonts, colors and brand the project's design system wins (`AGENTS.md`, Precedence).

## Skills that ship with these standards

Committed in `.claude/skills/`, not in the lock:

| Skill | Use it |
|---|---|
| `ui-slop-check` | Before any UI is shown or delivered: lint, screenshots, the AI slop tells of `docs/standards/frontend-standards.md`, section 8 |
| `<project>-architecture` | Created by the project when its architecture notes outgrow `AGENTS.md` |

## Install or restore

The lock is written by the `skills` CLI (vercel-labs/skills). Pin the CLI version too. One command per source, with every skill of that source:

```sh
npx -y skills@1.7.6 add mattpocock/skills#<commit> -a claude-code codex -y -s code-review diagnosing-bugs domain-modeling grill-with-docs handoff improve-codebase-architecture tdd to-spec to-tickets triage
npx -y skills@1.7.6 add ghaida/intent#<commit> -a claude-code codex -y -s evaluate fortify include intent
```

`<commit>` is the `ref` of that source in `skills-lock.json`. To move a pin, run the same command with the new commit: the CLI rewrites the lock. `-s` takes every argument up to the next flag, so the names go last.

At kickoff, and in the project's setup command, check that every skill in the lock is installed and install the missing ones with these commands.
