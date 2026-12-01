# Tooling

The mechanical half of the rules (`docs/standards/quality-gate.md`): what is already wired in this repo, and the stack-neutral snippets to merge at kickoff.

## Already in place (no copy needed)

| File | What it does |
|---|---|
| `.claude/settings.json` | SessionStart hook; denies destructive commands (`rm -rf`, `reset --hard`, force push, stash, `--no-verify`, remote and bucket deletes). |
| `.claude/hooks/session-standards.sh` | Prints, once per session, which docs are always read and which before what. |
| `.claude/commands/release.md` | `/release`: version proposed and approved, changelog, merge and tag in a worktree, push, live check. |
| `.githooks/pre-commit` | Runs lint-staged on staged files; blocks animations without a reduced-motion alternative and viewport metas that block zoom; optional Pattern Library check for new components; optional backend tests (set the variables at the top). |
| `skills-lock.json` | Third-party agent skills pinned to a commit (`skills.md`). |
| `.githooks/pre-push` | Blocks pushes to `main` unless `ALLOW_PUSH_MAIN=1`. |

Activate the git hooks once per clone (or let the `prepare` script do it on install):

```sh
git config core.hooksPath .githooks
```

## Snippets to merge at kickoff (once the stack is known)

| File here | Merge into | What it does |
|---|---|---|
| `package.json.snippet.json` | `package.json` | `prepare` script that activates the hooks (and survives a checkout without `.git`), the gate as `check` / `check:ci`, lint-staged config, dev dependencies pinned exactly. |
| `eslint.config.mjs` | the ESLint config | No JSX `style` prop; file and function length limits; import boundaries with messages for the agent; `no-undef` in JSX; accessibility (`jsx-a11y`); arbitrary-value utilities, AI slop tells and sketchy SVG. Debt list for legacy files. |
| `stylelintrc.json` | `.stylelintrc.json` | Everywhere: no id selectors, no duplicate properties, font sizes never in px, AI slop tells. In CSS modules: no hex or named colors (tokens only), no `!important`. |
| `stylelint-ai-slop.json` | next to `.stylelintrc.json` | The AI slop tells (`docs/standards/frontend-standards.md`, section 8), extended by `stylelintrc.json`. |
| `ci.yml` | `.github/workflows/ci.yml` | The gate in check mode, then deploy of that exact commit (`docs/standards/git-and-release.md`, section 9). |
| `gitignore` | `.gitignore` | Env files, agent state, installed skills, owner material, build and test output. |
| `../templates/dependencies.md` | `docs/dependencies.md` | The dependency register the gate checks (`docs/standards/quality-gate.md`, section 4). |
| `stylelint-rem-typography.json` | `.stylelintrc.json` | Optional: rem only for typography, px elsewhere. Only if the app lets users scale text. |

Without a JS toolchain, the pre-commit skips lint-staged: plug in the project's own linters there.

## Notes

- The pre-commit lints the WHOLE staged file, not only changed lines: whoever touches a file with pre-existing violations cleans it.
- A local hook can be skipped: run the same lint in CI for a real guarantee.
- Ignore huge generated files in ESLint: they exhaust the parser's memory in CI. Stylelint ignores generated token files too (`.stylelintignore`).
- Package age: `minimumReleaseAge` in `bunfig.toml` (seconds) or `pnpm-workspace.yaml` (minutes); for npm, check what your version supports. Exact versions: `save-exact=true` in `.npmrc` (or the equivalent).
- MCP servers are configured per agent (`.mcp.json` for Claude Code, the Codex config for Codex): keep the same servers in each.
- Plugins can be switched on or off per project with `enabledPlugins` in `.claude/settings.json`.
- Worth adding: `noUnusedLocals` / `noUnusedParameters` in tsconfig (otherwise dead imports pass); `strictPort: true` on Vite dev servers; a Stylelint scale plugin for off-scale lengths.
- Pre-approve safe repetitive commands (build, test, lint, typecheck) in `.claude/settings.json` under `permissions.allow` once the package manager is known.
- `global-CLAUDE.md`: a starting point for the personal rules every agent session loads. Copy it to `~/.claude/CLAUDE.md` and adapt it; it stays out of the project.
