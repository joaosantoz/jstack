# Playbook: Session pickup

Resume prior work cleanly without redoing already-completed discovery or implementation.

1. Locate the authoritative prior trail:
   - First check `.local/` in every path from `git worktree list` for a handoff created by `pause-safely`.
   - Otherwise use the transcript or past conversation Joao points to. Never read unrelated workspaces. Summarize large transcripts in a read-only subagent (`Guard the Context Window`).
2. Reconstruct real repo state directly: `git branch --show-current`, `git status --short`, `git log -n 5 --oneline`, and `git diff --stat <base>...HEAD`.
3. Diff done vs pending against the prior plan or decision log (`.local/*.tsv`). Treat prior facts as authoritative starting context, but verify any inherited "tests pass" claim against current HEAD before building on it (`Prove It Works`).
4. State the exact resume point and route remaining work to the matching playbook (`feature`, `bug-fix`, `refactoring`, `spec-and-plan`, or `mr-readiness`).

**Reply:** where prior work stopped, authoritative source read, current Git state, what was inherited without redoing, and the next concrete step.
