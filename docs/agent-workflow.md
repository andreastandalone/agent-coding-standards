# Agent workflow

> How an agent works on this project, from the start of a session to delivery. Read together with `collaboration.md`.

## 1. Verify before claiming

- **Real state beats memory.** Before saying a feature is missing, a question is open or a credential does not exist: check the code, `git log`, the issues (with comments), memory, every `.env` in the repo (root included). Memory is an index, not the spec.
- **Read issues in full**: `gh issue view N --comments`. Decisions often live in the comments, not in the body.
- **Before writing plans or handoffs that cite issues or work state**: `gh issue list --state all` plus `ls` of the folders involved. Several sessions work in parallel and the state moves under your feet.
- **A diff between documents tells what changed in the spec, not what is missing in the app.** Before any list of gaps, check in the repo what is already implemented.
- **Before citing a decision**, check it has not been superseded by a newer one.
- **Before citing an operational flow** ("as you already do with X"), check it exists.

## 2. Design sessions vs execution sessions

- **In a design, grilling or advisory session nothing is executed.** Decisions are recorded (doc, issue, ADR), not implemented along the way. Any action (code, commit, issue creation) is announced first and starts only after an explicit ok.
- **Grilling: one topic at a time.** Never declare a decision closed without an explicit ok.
- **Questions before code, each with a recommended answer.** Within a topic, ask every question the owner can already answer, numbered, each with the answer you recommend, so "yes to all" is a valid reply. Facts come from the code (send a subagent to look); only decisions go to the owner. Answers land in an ADR and the glossary before code is written (skill `grill-with-docs`).
- **Start from the base, never from the projection.** Downstream decisions (synthesis, final rendering, wording) close after upstream ones (what the section tells, method, surfaces).
- **When every path converges on a central hole, attack the hole**: produce the central piece, even rough, instead of deciding the frame. Real samples unlock more decisions than any mockup.
- **Visual decisions close on mockups with real data**, not on options in prose. See `ux-principles.md`.
- **Before a batch of work, show ONE example of the final result that batch enables.** If it does not change the result, the batch is not done.
- **Do not turn the label of a concept into a mandatory formula.** The name of a slot in a spec describes its function, not the string to write.
- **The test bench must not shape the artifact.** If you test a sequence of outputs, the final product stays as designed (e.g. every text self-contained), not as it looks in the bench.

## 3. Issues and triage

- **Self-contained issues**: goal, files involved, acceptance criteria, explicit dependencies, so an agent can work without asking. Template in `docs/templates/issue.md`.
- **An issue says how the work will be proven**, not only what to build: "a regression test seen failing on the current code; the gate green".

## 4. The loop for every piece of work

1. Questions and decisions (section 2), written into an ADR and the glossary.
2. A failing test, then the code, then the gate (`quality-gate.md`).
3. **Review by fresh agents with no context**, launched without being asked: one against the project's standards, one against what the issue asked for (skill `code-review`). An agent can be wrong and sound certain, in code and in commit messages. Review at each milestone, before building on top.
4. One commit per review fix.
5. Every so often, refactor where `git log` shows the code keeps changing (skill `improve-codebase-architecture`).
- **A `needs-triage` issue is never executed directly**: "let's do X" on a needs-triage issue means discuss and triage it together. Execute on `ready-for-agent` or after an explicit ok.
- **"Close" means close**: a resolved issue is closed, not left open as a reference.
- **Coverage gaps found during a task are all recorded** (dedicated issue), even if not solved now.

## 5. Subagents and delegation

- **The main agent supervises, subagents execute** when the work is large or serial: the main plans, verifies and reports.
- **Explicit, minimal model for every subagent**: a mid model by default, a small one for mechanical work, the top model only for judgment, verification or on request. Compact prompts.
- **Never wake a long-running agent for a micro task**: start a fresh one with a short brief.
- **Every piece of work gets a fresh-agent review** (section 4). Delicate code (parsers, payments, data migrations, media pipelines, access control) also gets a reviewer briefed on that risk.
- **Before a heavy multi-agent round**, give the owner a cost estimate and ask whether it is worth it.
- **Subagent output is a lead, not a finding.** Re-read every claim in the source (and in generated output) before reporting it. Check visual results on screen, not in their report.
- **Full samples, never cited.** When delegating a rewrite, approved sample texts are pasted in full into the prompt or issue: an agent told to "remember the approved samples" rebuilds them by ear.
- **Never tell an agent to skip part of the writing rules.** Whoever writes text reads ALL of them plus the reference sample.
- **Adversarial check for generated content**: a second pass looks for claims unsupported by the sources, wrong attributions, reversed meanings. Then a human spot check.
- **Mechanical check against invention**: a script lists every number and proper name in generated text that does not appear in the sources. The model then explains or removes each one.
- **Primary sources beat secondary ones.** Say which one a claim rests on. Names garbled by a transcription stay as written, with the likely reading in brackets.
- **Text extraction from documents is mechanical, never by the model.** If a text layer exists (PDF, epub), extract it with a tool; the model only picks ranges and interprets afterwards. Models that "transcribe" pages invent and invert.
- **LLM-generated text is never committed or shown in the UI** until the owner has seen and approved it.
- **Prompts written in a language with accents use real accents** (Italian `è`, `più`, never `e'`, `piu'`): models copy the spelling of the prompt.
- **Simple constants (dates, paths) are written in the body of orchestration scripts**, not passed as arguments that may arrive badly serialized.
- **One browser verification pass at the end of a round**, not incremental checks.
- **Agent tokens are scoped**: revocable, valid for one environment, allowed to create drafts and proposals the owner approves, nothing else. Stored outside the repo with owner-only permissions, never printed or committed. A 401 means "ask for a new token".
- **A long, invasive round (a restyle, a migration) runs in its own worktree or clone.** The agents never touch the main clone, push or merge.
- **Build only what you are working on.** A full build of every package runs on request or before a release.

## 6. Parallel sessions in the same clone

- Several sessions may share one working tree. Coordination of areas is the owner's, but the agent protects others' work: see `git-and-release.md` (pathspec commits, no destructive checkout, worktree for deploys).
- Shared log or note files accumulate writes from several sessions: append, never include them in your task's commits, never regenerate them wholesale without a copy.
- A file can change from outside mid-session (IDE, formatter, another session): re-read before every edit; if the state is inconsistent, verify and rewrite knowingly.
- A shared automation browser profile is shared state: check who is logged in before diagnosing, close the tabs you opened.
- Never kill the owner's dev servers or squat their ports. If you start a server to verify something, stop it before finishing. Do not report the state of your own temporary servers.
- The automation browser shares cookies and session with the owner. To act as another user, go through the API; never swap the owner's session.
- **Monorepos with a shared library**: a session working on one module only adds to the shared library. Changes to existing shared code go into a TODO for a session that owns the whole repo.

## 7. Memory

- Use the agent's native memory for owner preferences, non-obvious learnings and mistakes not to repeat. The threshold for writing is low: a redundant entry costs little, a missing one makes you rediscover the same thing.
- Project traps go into the Working notes of `AGENTS.md` (the rule, what happened, what it cost), committed like code. General technical gotchas go into `docs/engineering-lessons.md`; structural decisions go into `docs/adr/`; domain words go into the root `CONTEXT.md` (created from `docs/templates/CONTEXT.md` the first time).
- A superseded entry is marked as such, never silently deleted.
- **Prune periodically**: remove duplicates, session narration, stale state and anything the code already shows; resolve contradictions to the current truth.
- **A fact repeated in several documents is updated everywhere at once**: grep for it and update every copy in the same commit as the code. Better, keep it in one place and point to it.

## 8. Handoff

When work continues in a new session, write a handoff with `docs/templates/handoff.md`, built from `git status` and `git log`, under ~2k tokens: where we are, what to read, decisions already taken (not to reopen), open questions for the owner, one next step, what not to do. For several agents in parallel, use `docs/templates/round-brief.md`.

## 9. Delivery

- The gate green before saying "done" (`quality-gate.md`). If something fails or was skipped, say so.
- Visual work: screenshots compared with the LETTER of the decisions taken, point by point, not "by eye". Then the owner looks.
- **UI work runs the skill `ui-slop-check` before it is shown** (`frontend-standards.md`, section 8).
- **Read the screenshot, do not stop at the green test.** Bugs that pass every assertion are often obvious in the image.
- **Check every place the change appears**, on the real pages, not only in the Pattern Library: desktop and mobile widths, every theme the app has.
- **Never type credentials** into a page. Protected pages are verified on the code, or by the owner.
- Never deliver a visual artifact (mockup, page, report) without having opened and looked at it.
- Final check on touched files for the em dash: `grep -n "$(printf '\342\200\224')" <files>` (U+2014, works with both GNU and BSD grep).
