---
name: deploy
description: Stage, commit and push changes to GitHub to trigger a live release
---

# Deploy

Stage, commit, and push local changes to `origin main` on GitHub to trigger a live release.

## Steps

1. **Inspect working tree status**
   - Run `git status` and `git branch --show-current`.
   - Confirm you are on the `main` branch. If you are on a different branch, stop and ask the user before switching or pushing.
   - Review modified, added, and deleted files to ensure no unintended or sensitive files (such as `.env` secrets) will be committed.
   - If the working tree is clean and there are no unpushed commits on `main`, inform the user that there is nothing to deploy and stop.

2. **Stage all changes**
   - Run `git add -A`.
   - Inspect the staged summary with `git diff --cached --stat` (and `git diff --cached` if needed) to understand what changed.

3. **Commit with a concise summary**
   - Write a clear, concise commit message summarizing the staged changes.
   - Run `git commit -m "<concise commit message>"`.

4. **Push to `origin main`**
   - Run `git push origin main`.
   - If the push fails (for example, because `origin/main` has new commits or authentication fails), report the error clearly instead of force-pushing.

5. **Report the result**
   - Share the resulting commit SHA, commit message, and confirmation that `origin main` was updated.
