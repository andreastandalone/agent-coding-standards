# Agent coding standards

I am a front-end developer with almost twenty years of experience. When AI agents started writing most of my code, I needed them to follow the rules and the style I have built over those years: how a project is structured, how components and CSS are organized, how the UI looks and behaves, how the agent works with me. This repository is that set of rules, written for agents (Claude Code, Codex and similar) and enforced by lint and tests wherever a machine can check them.

## Install

Give your coding agent this line, inside your project:

```
Read https://github.com/andreastandalone/agent-coding-standards/blob/main/INSTALL.md and follow it.
```

It works on new and existing projects, and the same line updates an installed copy. Every project can customize its copy; updates keep the customizations.

## Principles behind everything

- **Maximum simplicity.** The minimum solution that solves the problem; no duplication or complication without a reason.
- **No band-aids.** Fix at the root; a workaround is declared as such, with its cost.
- **Think laterally.** Before pushing down the obvious road, ask whether the problem can be removed instead of solved.
- **The gate enforces what can be checked.** An agent can ignore a written rule, so every rule a machine can check becomes a lint rule, a test, a type or a CI step (`docs/standards/quality-gate.md`).
- **Verify before claiming.** Real state (code, issues, files, data) always beats memory.
- **Decisions belong to the owner.** The agent recommends, explains in plain words, then executes on an explicit ok.
- **Never the em dash** (U+2014), in any text, comment or message.

## Left out on purpose

- **Skill copies of the standards**: in a project the docs are the source. If you also keep `coding-standards` or `frontend-standards` as global skills, copy the doc text into them.
- **Project memory file**: the agent's native memory covers preferences; project traps go into the Working notes of `AGENTS.md`, general ones into `docs/standards/engineering-lessons.md`, decisions into ADRs.
- **Stack-specific tooling** (fixed ports, workspace filters, framework plugins): added at kickoff once the stack is chosen.
- **Aesthetics**: fonts, palettes and brand belong to each project's design system. These standards only ban the patterns that read as machine-made (`docs/standards/frontend-standards.md`, section 8).

## Credits

- The quality gate, the working notes and the slop-to-control table owe a lot to Valerio Innocenti Sedili's talk [Vibe coding senza slop](https://github.com/innocentiv/vibe-coding-without-slop) (BolognaJS, November 2026) and to the [cedo](https://github.com/innocentiv/cedo) repository it describes.
- The AI slop tells and the `ui-slop-check` skill are adapted from [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0).
- Pinned skills: [mattpocock/skills](https://github.com/mattpocock/skills) and [Intent](https://github.com/ghaida/intent) by Ghaida Zahran (CC0).

## License

MIT, see `LICENSE`.
