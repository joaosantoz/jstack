# Playbook: Bug fix

Be scientific. Every shipped line must trace to observed runtime or test evidence. Speculative guards do not ship.

1. Confirm the branch follows the repository profile in `SKILL.md` (a dedicated worktree unless Joao said otherwise). Reproduce the defect starting from the reported state on the matching surface. If it does not reproduce directly, tighten conditions or inspect logs/instrumentation until it fires.
2. Binary-search the root cause (`Fix Root Causes`). Check `why` for regression history when helpful. Eliminate candidate hypotheses with real evidence until one mechanism survives. If two fixes sharing one premise fail, stop and apply `Attack the Premise`.
3. Plan the smallest root-cause fix. Run `architect` if it crosses a boundary. Check for sibling instances of the same fault pattern in scope.
4. Write a failing test that reproduces the defect first (when a cheap local test path exists) and verify it fails for the right reason.
5. Implement the minimal fix (directly or via an implementation subagent), keeping new code compliant with Joao's style rules (no comments, no `else`, no nested conditionals).
6. Verify the original repro and full relevant module checks now pass (repository formatter, module tests, health/lint checks). Run `blast-radius` if the fix touches shared code or contracts.
7. Run `references/playbooks/mr-readiness.md`.

**Reply:** what was broken, root cause with `file:line`, minimal fix, verbatim failing-then-passing verification evidence, and any open follow-up.
