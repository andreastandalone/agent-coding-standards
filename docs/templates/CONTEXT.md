# Context

Domain glossary for <project>: one word, one concept, everywhere (code, issues, UI, copy, tests). If you need a term that is not here, either you are inventing language the project does not use (reconsider) or you found a real gap (add it with an explicit decision).

## Terms

| Term (UI language) | In code | Definition | Avoid | Not to confuse with |
|---|---|---|---|---|
| <User> | `user` | <Who has an account.> | <forbidden synonyms> | <a nearby term, and the difference> |
| <Entity> | `<entity>` | <What it represents, who creates it, lifecycle.> | | |

## Relationships

- <A User creates many Entities; each Entity has at most one X.>

## Implementation status

| Area | Status | Notes |
|---|---|---|
| <feature> | done / in progress / planned | <issue> |

## Rules

- Names of things visible in the UI are decided by the owner, as an explicit decision. Agents do not invent labels.
- An internal name (code, table) may differ from the product name: record it here.
