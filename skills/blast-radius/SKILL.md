---
name: blast-radius
description: Find what a small change can break outside its diff, and prove by running code the fact that makes it safe.
disable-model-invocation: true
---

# Blast radius

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

Find what a change can break outside the diff before it ships. Listing static callers is not enough; the job is the breakage grep misses and proving the one fact that makes the change safe.

## Proof ladder

Push each safety-critical fact as far down this ladder as is cheap, and state explicitly where proof stopped:

1. Claimed in prose (not acceptable as proof).
2. Cited exact `file:line` or dependency source.
3. Traced execution step by step showing the failure path cannot trigger.
4. Executed a real test or probe script against the actual code/library that fails loudly if the assumption is false.
5. Verified on the running service or integration suite.

## Steps

1. Inspect the full diff (`git diff --merge-base <base>` (committed, staged and unstaged) plus the untracked files listed by `git status --short`): added, modified, and deleted symbols, defaults, serialization, SQL, and config.
2. Identify the one or two core facts the change's safety depends on (for example: "old saved files still open with the new parser" or "no existing row breaks the new constraint"). Spend most of your effort proving or refuting those facts.
3. Search where static symbol grep stops:
   - Wire formats: JSON field names, OpenAPI schemas, generated clients, frontend consumers.
   - Persistence: PostgreSQL columns, defaults, constraints, nullability, existing rows, rollback compatibility across deploy order.
   - Reflection and dynamic loading: Spring/DI beans, `Class.forName`, `ServiceLoader`, serialized class names, and anything loaded by name from configuration.
   - Dependencies and timing: source at the pinned version, local patches, transaction and async order, startup and shutdown.
   - Feature flags, scheduled jobs, async webhooks/queues, and downstream modules.
4. Separate confirmed risks (with realistic likelihood, impact, and `file:line`) from checked-and-cleared areas. Never fabricate a caller or risk.
5. Prove the core safety fact by running an existing test or a small targeted test/probe command and pasting the observed output.
6. For wide or high-risk diffs, recommend running `interrogate` for multi-vendor adversarial verification.

**Reply:**
- **What changed** (including implicit behavior shifts).
- **Core safety fact** (ladder level reached + exact proof output, or marked `UNPROVEN`).
- **Confirmed risks** (`file:line`, failure mode, likelihood/impact, mitigation).
- **Checked and cleared** (what was inspected and why it is safe).
- **Recommended pre-MR check** (the cheapest test/probe that guards the real risk).
