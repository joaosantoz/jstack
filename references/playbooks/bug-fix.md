# Playbook: Bug fix

Be scientific. Every shipped line must trace to observed runtime or test evidence. Speculative guards do not ship.

1. Confirm the branch follows the repository profile in `SKILL.md` (a dedicated worktree unless Joao said otherwise). Reproduce the defect starting from the reported state on the matching surface. If it does not reproduce directly, tighten conditions or inspect logs/instrumentation until it fires.
2. Binary-search the root cause (`Fix Root Causes`). Check `why` for regression history when helpful. Treat Joao's suspected cause as one hypothesis. Eliminate candidate hypotheses with real evidence until one mechanism survives, and revert whatever a disproved one added. If two fixes sharing one premise fail, stop and apply `Attack the Premise`.
3. Plan the smallest root-cause fix. Run `architect` if it crosses a boundary. Check for sibling instances of the same fault pattern in scope.
4. Write a failing test that reproduces the defect first (when a cheap local test path exists) and verify it fails for the right reason. Without a cheap path, save the closest repeatable check (a request, a script, browser steps) and run the same one before and after the fix, instead of a test built on mocks.
5. Implement the minimal fix (directly or via an implementation subagent), keeping new code compliant with Joao's style rules (no comments, no `else`, no nested conditionals).
6. Verify the original repro and full relevant module checks now pass (repository formatter, module tests, health/lint checks). Run the original scenario as its user would, with `verify-app`: if it can't run, report `NOT VERIFIED` and why. Run `blast-radius` if the fix touches shared code or contracts.
7. Open `references/playbooks/mr-readiness.md` and follow it, even when nobody asked for a commit or an MR. The work is not done until its review gate returns a verdict.

**Reply:** what was broken, root cause with `file:line`, minimal fix, verbatim failing-then-passing verification evidence, review gate verdict, MR brief, and any open follow-up.
