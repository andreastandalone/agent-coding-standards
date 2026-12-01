# Handoff: <topic>

Prompt to resume work in a new session. Build it from `git status`, `git log` and `gh issue list --state all` (other sessions may have changed the state), and keep it under ~2k tokens. For several agents working in parallel, use `round-brief.md` instead.

## Where we are

<Two or three sentences: goal, what is done (with commits), what is missing.>

## Read before touching anything

- Issues: #<n> (with `--comments`), #<n>
- Docs: `<path>`
- Rules: `docs/standards/coding-standards.md`, `<other relevant docs>`

## Decisions already taken (do not reopen)

- <decision>, taken on <date>, source <issue/comment/doc>

## Open questions (only those that are the owner's)

- <question with full context, in product words>

## Next step

<One concrete step, with its verification criterion.>

## Do not

- <mistakes already made, or shortcuts already rejected>
