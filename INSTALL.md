# Install or update the agent coding standards

Instructions for a coding agent. The owner of the project asked you to install these standards, or to update them. Follow every step, show the owner what the steps ask you to show, and work only inside the project you were opened in.

Source: `https://github.com/andreastandalone/agent-coding-standards` (call it SOURCE below).

## 0. Which case is this

- `docs/standards/INSTALLED` exists in the project: **update** (section 4).
- The project has no code yet: **new project** (sections 1, 2, then 3a).
- The project has code: **existing project** (sections 1, 2, then 3b).

## 1. Fetch the standards

Clone SOURCE with `--depth 1` into the scratchpad or a temporary folder outside the project, never inside it. Note the commit (`git rev-parse HEAD`) and the version (`VERSION` at the root of the clone).

## 2. Copy and merge

Files that belong to the standards are copied. Files the project may already have are merged: never overwrite one without showing the owner the difference first.

| From the clone | Into the project | How |
|---|---|---|
| `docs/standards/` | `docs/standards/` | Copy. If the project already has files with the same purpose elsewhere (e.g. its own `docs/coding-standards.md`), show the owner the differences and ask which rules to keep. |
| `docs/agents/*`, `docs/adr/0000-template.md` | same path | Copy only the files that are missing. |
| `AGENTS.md`, `CLAUDE.md` | root | Missing: copy the templates. Present: see 3b. |
| `skills-lock.json` | root | Missing: copy. Present: add the missing entries. |
| `.claude/skills/ui-slop-check/`, `.claude/commands/release.md`, `.claude/hooks/session-standards.sh` | same path | Copy. If a file with the same name exists, show the difference and ask. |
| `.claude/settings.json` | same path | Merge: add the SessionStart hook and the `deny` entries that are missing; keep everything the project already has. |
| `.githooks/` | same path | Missing: copy and run `git config core.hooksPath .githooks`. If the project already has git hooks (in `.git/hooks`, husky, lefthook), merge the checks into them instead, and ask. |
| `docs/standards/tooling/gitignore` | `.gitignore` | Append the lines that are missing. |

Then write `docs/standards/INSTALLED`:

```
source: https://github.com/andreastandalone/agent-coding-standards
version: <VERSION>
commit: <commit>
installed: <YYYY-MM-DD>
```

Install the agent skills pinned in `skills-lock.json` with the commands in `docs/standards/tooling/skills.md`.

## 3a. New project

Follow `docs/standards/kickoff.md` with the owner. It sets up the rest (lint, gate, CI) and deletes itself at the end.

## 3b. Existing project

Adopt gradually: no big-bang rewrite of working code (`docs/standards/frontend-standards.md`, section 11).

1. **AGENTS.md and CLAUDE.md.** Move the project's facts (product, where it runs, commands, architecture notes, project rules) into the structure of the template. List the rules that repeat or contradict the standards, show the list to the owner, and remove or keep each one as the owner decides. CLAUDE.md ends up pointing to AGENTS.md. Never drop a project fact.
2. **Kickoff questions.** Ask only the questions of `docs/standards/kickoff.md` that the project does not already answer.
3. **Lint.** Merge the snippets of `docs/standards/tooling/` into the project's existing configs. Run the linters on the whole project; list every file that violates a new rule in the DEBT list of the config, so the project stays green and each file gets cleaned when someone touches it.
4. **Gate.** Wire the gate command (`docs/standards/quality-gate.md`). Thresholds the code cannot meet yet start at the current values and only go up (coverage baseline, debt lists).
5. **Report** to the owner: what was added, what was merged, what is in the debt lists, what still needs a decision.

## 4. Update

1. Fetch the new version (section 1). Fetch also the installed one: the `commit` in `docs/standards/INSTALLED`.
2. Summarize for the owner what changed between the two commits (`git log` and `git diff` in the clone, limited to the files the project uses). Keep it short.
3. Every file the project may have customized gets a three-way merge, so the project's own changes survive:

   ```sh
   git merge-file <project file> <installed version of the file> <new version of the file>
   ```

   A clean merge is applied. A conflict is shown to the owner, who decides. A file the project deleted stays deleted unless the owner asks otherwise.
4. New files are copied; new `skills-lock.json` entries are added and installed; merged files (settings, hooks, gitignore) get only the missing parts, as in section 2.
5. Update `docs/standards/INSTALLED` and report.

## Always

- Customizing the standards is allowed: a project edits `docs/standards/` freely. Updates keep those edits through the three-way merge.
- Follow the project's own rules for commits; when in doubt, ask before committing.
- Never write outside the project, except the temporary clone.
