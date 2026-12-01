#!/bin/sh
# SessionStart hook: remind which docs are always read and which are read before the matching
# work. AGENTS.md is already loaded via CLAUDE.md; the docs themselves are read on demand.
[ -f "${CLAUDE_PROJECT_DIR:-.}/AGENTS.md" ] || exit 0
cat <<'EOF'
=== This session ===
Always: docs/standards/collaboration.md and docs/standards/agent-workflow.md.
Before code: docs/standards/coding-standards.md and docs/standards/quality-gate.md (run the gate after every piece of work).
Before UI work: docs/standards/frontend-standards.md, and the skill ui-slop-check before delivering it; before designing a surface: docs/standards/ux-principles.md.
Before any text a person reads: docs/standards/writing-rules.md.
Before git, release, deploy or DB work: docs/standards/git-and-release.md.
Before touching an area with known traps: its section in docs/standards/engineering-lessons.md.
Never use the em dash (U+2014). Anywhere.
EOF
