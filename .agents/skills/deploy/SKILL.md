---
name: deploy
description: Stage, commit and push changes to GitHub and deploy to Cloudflare Pages (dungeon-helper)
---

# Deploy

Stage, commit, and push local changes to `origin main` on GitHub, then deploy the current folder directly to the `dungeon-helper` Cloudflare Pages project.

## Steps

1. **Inspect working tree status**
   - Run `git status` and `git branch --show-current`.
   - Confirm you are on the `main` branch. If you are on a different branch, stop and ask the user before switching or pushing.
   - Review modified, added, and deleted files to ensure no unintended or sensitive files (such as `.env` secrets) will be committed.

2. **Stage, commit, and push to `origin main`** *(when there are uncommitted changes or unpushed commits)*
   - If there are uncommitted changes:
     - Run `git add -A`.
     - Inspect the staged summary with `git diff --cached --stat` (and `git diff --cached` if needed) to understand what changed.
     - Write a clear, concise commit message summarizing the staged changes and run `git commit -m "<concise commit message>"`.
   - If a commit was created or `main` is ahead of `origin/main`, run `git push origin main`.
   - If the push fails (for example, because `origin/main` has new commits or authentication fails), report the error clearly instead of force-pushing, and stop before deploying.

3. **Deploy to Cloudflare Pages**
   - Ensure `CLOUDFLARE_API_TOKEN` is available in the environment. If it is unset, request it securely from the user (never ask them to paste tokens in chat) before proceeding.
   - Deploy the current project folder directly to the `dungeon-helper` Cloudflare Pages project:
     ```bash
     CLOUDFLARE_ACCOUNT_ID="${CLOUDFLARE_ACCOUNT_ID:-b2dac0f91f954807341a20e2ef4318fa}" npx --yes wrangler pages deploy . --project-name=dungeon-helper
     ```

4. **Report the result**
   - Share the commit SHA and commit message (or note that Git was already up to date), confirmation that `origin main` is synced, and the live Cloudflare Pages deployment URL returned by Wrangler.
