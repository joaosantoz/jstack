# Playbook: Autonomous local run

You own the exit condition. Drive an approved spec or objective target to verified local completion without stopping for reversible choices, and stop cleanly before any remote Git write.

Precondition: Joao explicitly authorized unattended local execution ("run until done", "don't stop", "autonomous-local") and either provided a closed spec (`.local/*.md`) or a concrete, falsifiable exit predicate. If product or contract decisions are still open, stop before editing and ask only those blocking questions once.

1. **Verify worktree isolation and define the exit predicate upfront.** Always use a dedicated worktree branched from trunk (e.g. `../<repo>-<slug>`), even in a repository where Joao normally skips it, because nobody is watching. No stacked MRs unless asked. Write the exact checkable predicate in the task list (for example: all slices from `.local/<spec>.md` implemented, formatter clean, module tests and health checks green, `no-comments` clean, review gate PASS). Never relax the predicate to declare victory.
2. **Initialize the decision trail.** Start `.local/decisions-<slug>.tsv` via `show-me-your-work` (`decision-log.mjs`). Log one row per completed slice, retry, pivot, revert, or discovered blocker.
3. **Decompose and parallelize safely.**
   - Sequence blocking gates first (schema/migration, OpenAPI contract, shared types).
   - Fan out disjoint slices in parallel to implementation subagents (`Separate Before Serializing Shared State`), each kickoff starting with `worker.md` and an explicit file boundary inside the MR worktree. When concurrent edits or builds would collide, use temporary `--detach` worktrees (Git forbids two worktrees on the same named branch), integrate into the MR branch, and remove the temporary worktrees.
   - Keep shared-file edits serialized in one owner.
4. **Drive the iteration loop without asking.**
   - Each iteration makes the smallest change the evidence justifies (`Sequence Verifiable Units`) and runs its verification check immediately.
   - Revert changes that fail to advance the predicate; never leave speculative guards behind.
   - When a slice fails a gate, retry in a fresh context with the exact failure output. After two failures on the same gate, stop patching and apply `Attack the Premise`.
5. **Handle mid-run discoveries autonomously.** Fix related in-scope test flakes, generated-client drift, or broken local checks yourself and return to the main predicate. Do not modify unrelated workspace files, published migrations, or deployment and dev environment folders.
6. **Hard stop boundaries.** Pause immediately and run `references/playbooks/pause-safely.md` (writing a `.local/` handoff) ONLY when hitting:
   - a genuine unresolved product, ownership, or API-contract decision;
   - an irreversible or `high`-risk action requiring confirmation;
   - a true dead end after exhausting root-cause hypotheses (never spin silently).
7. **Final local quality gate.** Once the exit predicate is green:
   - Run `references/playbooks/mr-readiness.md` (formatter, `no-comments`, module tests/health checks, the review gate).
   - Run `interrogate` when the diff touches shared contracts, permissions, or high-risk logic.
   - Run `decision-log.mjs audit` and the **Attention** review from `show-me-your-work`.
8. **Stop locally.** Never push, submit or open an MR or PR. Commit locally ONLY if Joao explicitly asked to commit in the kickoff; otherwise leave a clean working tree or requested local commits and hand Joao the exact `cd` + `git push`, `glab mr create` or `gh pr create` command.

**Reply:** exit predicate and final verdict, slices/iterations completed vs reverted, `.local/` decision trail path, Attention flags, exact verification outputs, and exact `cd` + push/submit commands (or pause-safely handoff path if blocked).
