# Quality gate

> How this project keeps code quality high when most of the code is written by an agent. Read together with `coding-standards.md`, which says what good code is; this document says how the project refuses code that is not.

**Main principle:** the agent's instructions (AGENTS.md, CLAUDE.md, these docs) are context, not enforced configuration. An agent usually follows them and nothing forces it to. Every rule that a machine can check becomes a lint rule, a test, a type or a CI step. Prose is for what cannot be checked.

## 1. The gate

- **One command runs every check**: format, lint, typecheck, dead code, doc links, tests with coverage. Name it once (`check` by convention) and use the same command locally, in the pre-commit and in CI. Two definitions drift.
- **Set the gate up before the first feature.** Code piles up faster than anyone checks it; a gate added later starts with hundreds of violations and gets switched off.
- **Never commit with the gate red.** The agent runs it after every piece of work, unpiped or with its exit code captured: `check | tail && git commit` commits a red gate, because `&&` sees the exit code of `tail`.
- **Warnings fail.** No ambient warning noise, so a warning always means something. A rule that should not block is turned off, not left as a warning.
- **Error messages are written for the agent.** Every custom rule says what is not allowed, what to use instead and which document holds the reason. The agent reads the message and fixes itself without asking. Example (`no-restricted-imports` with a `message`):

  ```
  'app/api' import is restricted from being used by a pattern.
  The frontend never imports from the backend: the only shared surface is the contract package. See ADR 0003 (the contract package).
  ```

- **One setup command** takes a fresh clone to a green gate: dependencies, env file, databases, migrations, seed data, pinned agent skills, then the gate itself. It is safe to re-run (never overwrites the env file, never empties a database) and every step says what to check if it fails. The same script serves people and agents, so two setups cannot drift.
- **Exceptions live next to the rule**, one file or one path at a time, each with its reason. Never a global switch-off.
- **CI reruns the gate in check-only mode** (formatter in `--check` mode, never writing), then `git diff --exit-code`: a file the gate would change fails the run.
- **Deploy the exact commit that passed the gate**, never "the latest main": a good push followed at once by a broken one would otherwise ship the second.

## 2. Each kind of slop, and what stops it

| Slop | What stops it |
|---|---|
| Complexity | File and function length limits, a maximum number of imports per file, no import cycles: all lint, all failing (section 8 for the defaults). |
| Broken architecture | Import boundaries as lint rules (`no-restricted-imports` with a message): which layer may import which. |
| Duplication | Every data shape is defined once, as a schema in a shared module; everything else derives from it. |
| Dead code | A repository-wide dead-code checker in the gate (section 3). |
| Invented or hijacked packages | A written reason per package, checked by a test, and a minimum release age (section 4). |
| Tests that check nothing | Every new test is seen failing before it is trusted (section 5). |
| Untested code | Coverage measured per file, with a floor (section 5). |
| Almost-right code | A review by a fresh agent, with no context, after every piece of work (section 7). |
| Security holes | The rule lives in one function, lint bans going around it, a test enumerates every entry point (section 6). |
| Ignored conventions | A test that scans the source for the forbidden pattern (section 3). |
| Decisions nobody wrote | Questions before code, then an ADR and the glossary (`docs/agents/domain.md`). |

## 3. Guards over the whole repository

A linter reads one file at a time. Rules that hold for the repository as a whole get a check of their own in the gate.

- **Dead code**: an export nobody imports, a file nothing reaches, a dependency nothing uses. For JS/TS: `knip`; other stacks have an equivalent. `noUnusedLocals` only sees one file. Files started by scripts, containers or by hand are declared as entry points, each with its reason.
- **Doc links**: a script checks relative Markdown links, `docs/...` paths mentioned in plain text or code comments (not only real links), and that every ADR appears in the ADR index. An index kept current by discipline drifts; a checked one does not. Agents read these docs every session, so a stale reference costs a whole cycle.
- **Convention scans**: when a rule says "X only happens in file Y" (conversions, raw SQL, direct table access, env reads), a test scans the source and names every file and line that breaks it. Say in the test what it cannot see (for example a constant that hides the pattern), so a review covers the rest.
- **Exhaustive lists checked against the real registry**: when a test must cover every route, tool, command or table, it keeps an explicit list, and a second test compares that list with what the app actually registers. Adding an item without covering it fails the gate; nobody has to remember.

## 4. Dependencies

- **Every package has a written reason before it is installed**: one row in `docs/dependencies.md` with where it is installed, why (what it does that a few lines of our own could not) and its upstream repository. A test fails on a package with no row, a row with no package, or an upstream that differs from the one the installed package declares.
- **Check that the package is the one you meant** before installing it: repository, weekly downloads, date of first publication. A name an agent guesses may already be registered by someone waiting for that guess.
- **Minimum release age: 7 days.** The package manager refuses a version published in the last week (`minimumReleaseAge` where supported); a hijacked release is usually caught within that window. Never lower it to get past a refusal. An urgent exception (a security fix) names one exact version, with the reason and the date it can be removed.
- **Exact versions, frozen lockfile in CI.**

## 5. Tests you can trust

- **Watch every new test fail before trusting it**, on the unfixed or deliberately broken code. A green test never seen red proves nothing: race tests that pass one run in seven with the bug inside, guards that stay green with the check they name deleted.
- **With several guards in a row, remove each one and watch its own test fail.** A test written for the second guard can pass thanks to the first.
- **Undo a proving mutation with the inverse edit, never `git checkout <file>`**: checkout also wipes the uncommitted work around it.
- **Coverage per file, not in total.** A total lets a well-tested module hide one nobody tests. Default floor: 90% of lines and functions. A file that no test loads counts as zero, not as absent.
- **Exceptions to the floor can only go up.** They live in one baseline file, each with its current numbers and its reason. The gate fails if the file drops below its numbers, and asks to raise the entry when it improves; at the floor the entry is deleted.
- **Coverage does not say a test asserts anything.** That is what watching it fail is for.
- **A test that matches no files is a broken script**, not an empty suite: some runners exit 0 when a glob matches nothing.
- **Tests that wipe data are locked to the test database** three times: the test runner forces the test environment, the app reads a separate test database variable and fails if it is missing, and the wiping helper refuses to run outside the test environment. A mass of deadlocks or unexpected failures means "wrong database" until proven otherwise.
- **Performance tests check plans and query counts, never timings.** The number of queries stays the same for 5 rows and for 50 (catches N+1); the planner uses the expected indexes. Seed realistic, varied data: an empty or uniform table makes every assertion vacuous.
- **Never a fixed sleep in a test.** Wait for a condition, and on timeout fail with the last value seen.
- **Test what a thing does to the data, not what it is called.** A "no destructive tools" test that only checks names lets a "save" that deletes pass.

## 6. Make the wrong thing impossible

When the same fix lands more than once in different places, the rule lives in the wrong place. Move it into one place and make going around it fail:

1. **One function owns the rule** (access control, ownership, a conversion).
2. **Lint bans the shortcut**: importing the raw resource outside the owning module.
3. **A test scans for what lint cannot see** (raw queries naming the resource).
4. **A test enumerates every entry point** (every route, every tool) against the real registry, and checks the rule on each.

Types can carry the rule too: a value that only the checking function can create (a class with a private field, not exported) makes an unchecked call fail to compile. Lint then bans the casts that could force one.

## 7. The loop for every piece of work

1. **The issue says how it will be proven**, not only what to build: "a regression test proven red on the current code; the gate green".
2. **Questions before code.** The agent asks every question it can, numbered, each with the answer it recommends, so "yes to all" is a valid reply. Facts it finds in the code itself; it asks the owner only for decisions. Answers go into an ADR and the glossary before code is written.
3. **A failing test, then the code, then the gate.**
4. **Review by fresh agents with no context**, launched by the working agent without being asked: one against the project's standards, one against what the issue asked for. An agent can be wrong and sound certain, in code and in commit messages.
5. **One commit per review fix**, then merge.

Every so often, **refactor where the history says it hurts**: look at the files and areas that keep changing in `git log`, propose refactorings there (problem, solution, before and after), pick one, decide it with questions and an ADR.

## 8. Defaults to confirm at kickoff

These numbers are starting points. The owner confirms or changes them at kickoff and they are written in AGENTS.md.

| Setting | Default |
|---|---|
| Lines per file | 300 |
| Lines per function | 120 |
| Coverage floor, per file | 90% lines and functions |
| Package minimum release age | 7 days |
| Warnings | fail |
