# Playbook: MR readiness

Invoked at the end of implementation playbooks (`feature`, `bug-fix`, `refactoring`, `perf-issue`). Prepares a spotless local branch and stops before the push. It checks the work itself, so it applies with or without a commit or an MR.

1. Fetch, then inspect `git diff --merge-base <base>` (committed, staged and unstaged) plus the untracked files listed by `git status --short`. Read each untracked file in full and pass the list to every audit below. If trunk moved, say so and check for new callers and conflicts. Confirm zero unrelated edits, debug leftovers, secrets, or unintended files.
2. Run the repository formatter on touched files (per `AGENTS.md`). Run `git diff --merge-base <base> --check`.
3. Run `no-comments` (comment audit) over the scoped diff. Remove noisy comments and resolve accepted `MUST KILL` root causes.
4. Run required validation gates in order:
   - Narrow unit tests for touched modules.
   - Relevant component/contract/generated-client checks.
   - Module health/lint checks (when the module defines them).
   - `verify-app` evidence for changed behavior, from this version of the code. Run it now if it is missing, or report `NOT VERIFIED` and why.
5. Run the review gate (`references/roles.md`) in a fresh subagent whenever the harness has one, without waiting for Joao to ask, to audit the complete diff against scope, KISS/YAGNI, ownership, contracts, tests, and code style. Fix any verified blockers and rerun affected checks.
6. Prepare a concise MR briefing (under 40 lines, omitting empty sections):
   - Suggested commit subject (only commit if explicitly asked): use Conventional Commits, in English and lowercase, with a description that starts with a verb. Types include `feat`, `fix`, `refactor`, `docs` and `style`. When the work has a ticket, put its number first: `ABC-123 feat: add a dark theme`. Without one, use only the Conventional Commit: `feat: add a dark theme`. Written rules in the repository win.
   - `## Why`
   - `## What changed`
   - `## Scope`
   - `## Tradeoffs` (only rejected alternatives a reviewer would ask about)
   - `## Blast Radius`
   - `## Verification` (exact commands run and observed results)
7. Stop locally unless Joao already asked for the push in this conversation. Give Joao the exact commands to run:
   - `cd <absolute-worktree-path>`
   - `git add <files>` and `git commit -m "<subject>"` first, naming each file, when work is uncommitted
   - `git push -u origin <branch> && glab mr create` on GitLab or `git push -u origin <branch> && gh pr create` on GitHub (new MR or PR), or `git push` / `git push --force-with-lease` (updating an existing MR).

**Reply:** readiness verdict, review gate verdict (independent or your own pass), gate/test evidence, MR briefing draft, and exact `cd` + push/submit commands for Joao.
