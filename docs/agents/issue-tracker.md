# Issue tracker: GitHub

Issues and PRDs live as GitHub issues in `<owner>/<repo>`. Use the `gh` CLI for everything (it infers the repo from `git remote -v`).

- **Create**: `gh issue create --title "..." --body "..."` (heredoc for multi-line bodies). Structure in `docs/templates/issue.md`.
- **Read**: `gh issue view <n> --comments`. Always with comments: decisions often live there.
- **List**: `gh issue list --state open --json number,title,labels --jq '[.[] | {number, title, labels: [.labels[].name]}]'` with `--label` / `--state` filters.
- **Comment**: `gh issue comment <n> --body "..."`
- **Labels**: `gh issue edit <n> --add-label "..."` / `--remove-label "..."`
- **Close**: `gh issue close <n> --comment "..."`. A resolved issue is closed, not left open as a reference.

"Publish to the tracker" means create a GitHub issue. "Fetch the ticket" means `gh issue view <n> --comments`.

Issue titles and bodies are written in the repo language (default English), even when the owner chats in another language.

GitHub shares numbering between issues and PRs: a bare `#42` is resolved with `gh pr view 42`, then `gh issue view 42`. External PRs are not treated as feature requests unless stated here.

## Priority

If tracked, priority lives in the GitHub Project's native **Priority** field (P0/P1/P2), not in a label. `gh project field-list <n> --owner <owner>` gives field and option ids; `gh project item-edit` sets it.

## Roadmap

A GitHub Project view with one draft item per milestone (not one row per issue), with start and target dates. It is the owner's mental map, not system state: check the repo and production for what is actually live.

## Maps and dependencies (optional)

- **Map**: an issue labelled `map` holding Notes / Decisions so far / Fog.
- **Children**: sub-issues linked to the map (or a task list in its body plus `Part of #<map>` at the top of each child).
- **Blockers**: GitHub native dependencies (`gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<db id of the blocker>`, id from `gh api repos/<owner>/<repo>/issues/<n> --jq .id`), or a `Blocked by: #n` line at the top of the body.
