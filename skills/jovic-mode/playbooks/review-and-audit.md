# Playbook: Review and audit

Read-only review. Compare the complete branch or MR against its base unless Joao explicitly scopes it to one file, commit, or paragraph. Do not edit files unless asked.

1. Read applicable `AGENTS.md` files and the requirement, ticket, or design doc.
2. For an MR, fetch its head and review it in a detached worktree, removed afterwards. For local work, use `git diff --merge-base <base>` (committed, staged and unstaged) plus the untracked files listed by `git status --short`. Inspect Git state, the full diff, callers, tests, migrations, and generated contracts.
3. Run the review gate (`references/roles.md`) in a fresh context on the full diff.
4. For high-risk changes, shared primitives, or subtle diffs:
   - Run `blast-radius` to prove the one safety fact beyond grep.
   - Run `interrogate` for multi-vendor adversarial repros when Joao wants stress testing.
5. Validate every suspected finding against real code before reporting it. Drop speculation and style nits on untouched lines.
6. Group findings by concern (DB/migration, model/mapping, service/ownership, API/BFF, frontend, tests/rollout) and separate Blockers from Optional improvements and Pre-existing issues.

**Reply:** lead with verdict (PASS / NEEDS CHANGES and blocker count), then structured findings (`severity | file:line | failure/risk | fix`), followed by validation run.
