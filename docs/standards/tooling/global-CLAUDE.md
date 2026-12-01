# Global Rules
- Maximum simplicity: never duplicate or complicate code without a reason; simplify as much as possible.
- No band-aids: fix the problem at the root.
- Think laterally: question the premise before adding machinery.

# Servers
- Manual backups (a .bak, a dump, a config before editing it) go in `/var/backups/<project>/`, never in the home directory or the current folder.

# Output
- No bridge narration before tool calls ("now I check X", "searching Y"). Work silently.
- Write only: questions, decisions, and the final result or summary.
- Keep tool descriptions minimal.
- Chat, reports and plans for me in <my language>; code, commits, issues and docs in English unless the project says otherwise.

HARD RULE: never ever use the em dash (U+2014). Anywhere.
