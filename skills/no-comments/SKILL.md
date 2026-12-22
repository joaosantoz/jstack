---
name: no-comments
description: Remove unneeded comments from the diff and fix the workarounds they hide.
disable-model-invocation: true
---

# No comments

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

Enforce Joao's zero-comment standard on new code and turn workaround comments into real structural fixes.

## Scope

Use the files or diff Joao named; otherwise use `git diff --merge-base <base>` (committed, staged and unstaged) plus the untracked files listed by `git status --short`, limited to the scope.

## Steps

1. Run the comment audit in `../jovic-mode/references/roles.md`, read-only, in a fresh context when available.
   Pass the exact repo path, base ref, and scoped files/diff command.
2. Inspect every finding returned by the comment audit:
   - Respect pragmatic `KEEP` findings: comments that are genuinely needed, match surrounding files in the same module/context, or follow repository/org conventions (`AGENTS.md`, Javadoc, license headers, `@SuppressWarnings` justifications).
   - Verify `DELETE` findings do not strip required `@SuppressWarnings` justifications or license headers.
   - Verify every `MUST KILL` flag points to real workaround or confusing code inside scope.
3. Delete confirmed unnecessary comments.
4. For confirmed `MUST KILL` flags:
   - Fix trivial ones directly (rename unclear symbol, extract helper, drop dead branch, remove unnecessary suppression).
   - If a `MUST KILL` needs a non-trivial boundary change, run `architect` first, then land the smallest root-cause fix inside scope (`Fix Root Causes`) without widening scope to untouched files.
   - If a comment encodes a real invariant ("do not change order", "must match enum X"), replace the prose comment with a targeted test, type constraint, or check (`Encode Lessons in Structure`), then delete the comment.
5. Re-run the repository formatter (if code changed) and narrow module tests to verify behavior stays green.

**Reply:** counts (`deleted`, `kept`, `MUST KILL fixed`, `open out-of-scope`), table of structural fixes applied, and test verification output.
