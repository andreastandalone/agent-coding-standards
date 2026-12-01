# Domain docs

How agents and engineering skills use this repo's domain documentation.

## Before exploring, read these

- **`CONTEXT.md`** at the repo root, or **`CONTEXT-MAP.md`** if it exists (it points to one `CONTEXT.md` per bounded context: read the relevant ones).
- **`docs/adr/`**: the ADRs that touch the area you are about to work in.

If they do not exist yet, proceed silently. Do not flag their absence or create them upfront: they are written lazily, when a term or a decision actually gets resolved (e.g. during a grilling session).

## Layout

Single context (the common case): `CONTEXT.md` and `docs/adr/` at the root.
Multiple contexts (`CONTEXT-MAP.md` present): one `CONTEXT.md` and one `docs/adr/` per context, plus `docs/adr/` at the root for system-wide decisions.

## Use the glossary's vocabulary

When your output names a domain concept (issue title, refactor proposal, hypothesis, test name), use the term exactly as defined in `CONTEXT.md`. Do not drift to synonyms the glossary avoids. If the concept is missing, either you are inventing language the project does not use (reconsider) or there is a real gap (note it).

## Flag ADR conflicts

If your output contradicts an existing ADR, say so explicitly instead of silently overriding it:

> _Contradicts ADR-0007 (<title>), but worth reopening because..._
