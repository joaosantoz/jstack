---
name: correct
description: Turn a mistake that agents keep repeating into a type, check or test that prevents it.
disable-model-invocation: true
---

# Correct

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

When Joao has to correct agents for the same mistake more than once, fix the environment so the next agent cannot repeat it.

## 1. Identify mistake classes

If Joao named a pattern, verify its history; otherwise inspect recent commits, reverts, MR review comments, hooks, and instruction files. A mistake becomes a class once it has occurred at least twice.

## 2. Enforce at the highest level that works

Evaluate strictly in this order and stop at the highest feasible level:

1. **Architecture:** one owner per state, one supported API path, hide internal helpers, replace hand-synced lists with one source of truth, delete obsolete examples agents would copy.
2. **Types and contracts:** make the invalid state unrepresentable in Java/TypeScript/OpenAPI types.
3. **Deterministic hook, lint, or CI check:** add a check (repo checkstyle/ErrorProne, Gradle check, or personal hook) whose error message names the exact replacement. For pre-existing patterns, gate only added lines.
4. **Behavior test:** add a focused test that fails when the contract breaks and stays green on internal refactors.
5. **Prose rule (last resort):** only for true judgment calls no code check can express.

Present the table from section 4 and stop for Joao's approval.

## 3. Implement and prove

For each approved fix:
1. Implement the enforcement cleanly.
2. **Prove it fails on a real violation** (synthetic or historical bad input returns non-zero / fails test) and passes on valid input.
3. Delete any redundant prose rule that is now mechanically enforced (`Encode Lessons in Structure`).

## 4. Enforcement ledger

With approval, keep `Rule | Enforced by` rows in the repository's instruction file. When a listed rule is broken again and nothing enforces it, raise it to the highest feasible level now. Remove the row once the mistake is impossible.

Return a concise table pairing every mistake class with:
`Mistake class | Evidence | Level chosen | Why higher level did not fit | Enforcing artifact | Proof run`
