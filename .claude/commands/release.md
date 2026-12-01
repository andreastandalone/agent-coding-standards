---
description: Release develop to production: propose the version, wait for the owner's approval, then changelog, merge, tag, push, verify.
---

Run a production release following `docs/standards/git-and-release.md` (sections 3, 4, 5, 6 and 9). The owner asked for it, so the round needs no further approval except the version number.

1. **State of the branches.** `git fetch`, then list what `develop` has that `main` does not (`git log --oneline origin/main..origin/develop`). Check untracked files in content and source folders. Run the gate. If anything is red or `develop` is not pushed, stop and say so.
2. **Propose the version.** From what actually changed, recommend patch, minor or major (`docs/standards/git-and-release.md`, section 4), with one line of reason. Show a summary of at most ten lines: version, the user-facing changes, anything risky (migrations, env changes). **Wait for the owner to approve the version.** Do not continue on a generic "ok" to something else.
3. **Changelog.** Draft the CHANGELOG entry (user-facing items only, neutral developer language) and show it. Commit it on `develop` with an explicit pathspec once approved, together with the version bump in its single source.
4. **Merge and tag in a temporary worktree**, never by switching branches in the shared clone:
   ```sh
   git worktree add <scratch>/release main
   git -C <scratch>/release merge --no-ff origin/develop -m "Release vX.Y.Z"
   git -C <scratch>/release tag vX.Y.Z
   ALLOW_PUSH_MAIN=1 git -C <scratch>/release push origin main vX.Y.Z
   git worktree remove <scratch>/release
   ```
   Stop if the tag already exists.
5. **Wait for the CI run of that commit**, then verify the live result (the changed pages or endpoints, with `curl` or the browser).
6. **Report**: version, what went live, what was verified and how, anything skipped.
