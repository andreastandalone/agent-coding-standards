# Dependencies

Every package this repository installs, why it is here, and where it comes from. A test fails on a package with no row, a row with no package, and an upstream that is not the repository the installed package declares (`docs/standards/quality-gate.md`, section 4).

**Before adding a package, check it is the one you meant**: its repository, its weekly downloads, the date it was first published. Then add its row in the same commit, saying what it does that a few lines of our own could not.

**Where** is the workspace that installs it, or `root`.

| Package | Where | Why | Upstream |
|---|---|---|---|
| <name> | <root / workspace> | <what it does here, and the file that uses it> | <owner/repo> |
