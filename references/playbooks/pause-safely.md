# Playbook: Pause safely

Stop at a clean boundary so a cold-start session can continue in seconds with zero lost context.

1. Finish or cleanly back out of the current atomic edit. Do not start new workstreams.
2. Take zero irreversible or remote actions (no push, no MR submit, no destructive cleanup). Do not commit unless Joao asked for a WIP commit.
3. Write or update one authoritative handoff file under `.local/handoff-<slug>.md` in the task's worktree. Removing that worktree deletes it, so say so. Include:
   - goal, scope, and current branch/worktree/status;
   - completed work and exact validation that actually ran (never list planned checks as passed);
   - selected decisions and rejected alternatives (or link the `show-me-your-work` TSV path instead of duplicating it);
   - exact next action and open questions with owners;
   - stale/historical docs and untouched workspace files to preserve.
4. Verify no stray temporary files were left in tracked directories.

**Reply:** current boundary, absolute paths of the worktree and the handoff file, Git tree state, and the exact first instruction for the next session.
