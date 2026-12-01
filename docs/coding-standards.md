# Coding Standards

> General rules for writing code that is clean, efficient, readable by both humans and agents, and easy to maintain. Meant to apply to any project and any language, new or already started. It takes precedence over default behavior. For UI work (CSS, components, typography) ALSO read the companion `frontend-standards` document/skill.

Guiding principle: code is written once and read a hundred times. Optimize for readability and maintainability, not for the rush of the moment.

## 1. Think before coding

- **State your assumptions.** If you are unsure, ask. If there are several interpretations, lay them out. If a simpler approach exists, say so.
- **Simplicity first.** The minimum code that solves the problem. No unrequested features, no speculative abstractions, no configurability nobody asked for.
- **Surgical changes.** Touch only what you must. No surprise refactors of unrelated code.
- **Follow conventions, not bad habits.** "Match the existing style" means respecting the project's conventions and naming. It does NOT mean copying bad practices just because the rest is written badly.
- **Leave it cleaner than you found it, within bounds.** Tidy the lines and blocks you actually touch. This never justifies refactoring the rest of the file, renaming public APIs, or creating new files that were not asked for.
- **Work toward verifiable goals.** Turn the task into checkable goals ("fix the bug" becomes "write a test that reproduces it, then make it pass"). Plan with a verification step for each piece.

## 2. Structure and reuse

- **Single responsibility.** Small functions, small files, real components. No monster files that do everything. The limits (lines per file and per function, imports per file) are lint rules in the gate: `quality-gate.md`.
- **A rule lives in one place.** When the same fix lands twice in different places, move the rule into one function and make going around it fail (lint, a scanning test): `quality-gate.md`, section 6.
- **No `utils` or `helpers` files.** Name a file after what it does.
- **Reuse before you create.** Check whether something similar already exists to reuse or extend.
- **DRY, with the rule of three.** Duplication is cheaper than the wrong abstraction. First occurrence: write it. Second: tolerate it, take note. Third: extract it. Never abstract speculatively for repetitions that do not exist yet.

## 3. Naming

- Semantic, human-readable names describing role or function. No opaque abbreviations.
- Booleans read as predicates: `isOpen`, `hasAccess`, `canEdit`.
- One concept, one name, everywhere. If the project has a domain vocabulary (a glossary, a CONTEXT.md), use exactly those words.

## 4. Comments

- Comment only what the code cannot say: constraints, invariants, whys, gotchas.
- Never narrate what the next line does. Never address the reviewer ("fixed", "changed to", "new version"). Never leave commented-out code.
- If a block needs a comment to be understood, first consider extracting it into a well-named function.

## 5. Errors

- **Fail fast, never swallow.** No empty catch, no catch-log-and-continue as if nothing happened.
- No defensive handling for impossible scenarios.
- Error messages say what failed and with which input or state.
- Validate at the boundaries (user input, API, DB, external services); trust data inside the core.
- Every data shape is defined once, as a schema in a shared module; the API, the UI and the DB derive from it.
- Error codes are generic kinds of failure (`not_found`, `invalid_input`), never one per resource; the resource goes in the message.
- Not found and not permitted both answer 404: a 403 confirms that the resource exists.
- Every promise is awaited, returned or explicitly discarded.

## 6. Types

- No `any`. No unjustified assertions (`as`): narrow the type instead.
- Types shared across boundaries live in the shared types module, never duplicated locally.

## 7. Tests

- A bug fix starts with the test that reproduces the bug, then the fix makes it pass.
- Never weaken or delete a test to make it pass: a failing test is information.
- Test behavior, not implementation details. Test what a thing does to the data, not what it is called.
- **Watch every new test fail** before trusting it: a green test never seen red proves nothing. Details in `quality-gate.md`, section 5.

## 8. Hygiene

- No dead code, no placeholder stubs, no half-implemented paths left behind.
- Unrelated dead code you happen to find: mention it, do not delete it in passing.
- A new dependency must be justified before being added: prefer the standard library and the dependencies already in the project. No micro-dependencies. The reason is written in `docs/dependencies.md` and the version is at least a week old: `quality-gate.md`, section 4.

## 9. Done means verified

- The gate green (typecheck, lint, tests and the rest of `quality-gate.md`) BEFORE claiming something is done.
- Report honestly: a failing test, a skipped step, partial work must be said, not hidden.
- Small, frequent commits with messages that say why, not just what.
