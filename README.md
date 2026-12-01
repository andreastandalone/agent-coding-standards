# Agent coding standards

This project comes from the need, as a front-end developer and UX designer with almost twenty years of experience, to give a set of instructions and best practices to AI coding agents, so that they can think and write code that follows all the best practices I have developed over the years. This set of rules instructs and guide every agent on how a project is structured, how components and CSS are organized, how the UI looks and behaves, how the agent works and answers me, in order to produce the best quality of code and maintaining the project well structured and organized, avoiding both slop and bloating over time.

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

## What it is not

- **A design system.** Fonts, palettes and brand stay with each project. The standards only ban the patterns that read as machine-made.
- **Tied to a language or framework.** The rules hold for any stack; the lint configs are ready for JavaScript and CSS, and the kickoff adapts them to the stack chosen.
- **A boilerplate.** It brings no application code and picks no stack.
- **Tied to one agent.** Any agent that reads `AGENTS.md` follows it.

## Credits

- The quality gate, the working notes and the slop-to-control table owe a lot to Valerio Innocenti Sedili's talk [Vibe coding senza slop](https://github.com/innocentiv/vibe-coding-without-slop) (BolognaJS, November 2026).
- The AI slop tells and the `ui-slop-check` skill are adapted from [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache-2.0).
- Pinned skills: [mattpocock/skills](https://github.com/mattpocock/skills) and [Intent](https://github.com/ghaida/intent) by Ghaida Zahran (CC0).

## License

MIT, see `LICENSE`.
