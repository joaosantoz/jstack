---
name: no-prose
description: Cut instructions written for agents and replace the enforceable ones with checks.
disable-model-invocation: true
---

# No prose

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

Cut unstructured agent-facing markdown bloat without losing real guardrails. Default scope is the path Joao names (a skill folder, `AGENTS.md`, `CLAUDE.md`, or a module's docs).

## 1. Inventory and classify

List every agent-facing `.md` file in scope with its byte count. Classify each claim (not only whole files) into one of four buckets:
- **Duplicate / dead:** already enforced by code, compiler, checkstyle, ErrorProne, active hooks, or restated verbatim in another always-on file.
- **Mechanically enforceable:** can be replaced by a type, hook, lint, or test.
- **On-demand workflow:** belongs in a `disable-model-invocation: true` skill or reference file, not an always-on root file.
- **Irreducible guardrail:** operational, safety, policy, or judgment rule no current check enforces.

## 2. Enforce first, then prune

1. Delete duplicate and dead claims cleanly. For a mechanically enforceable one, build the check, prove it fails on a violation, then delete the prose. Use `correct` when that is more than a small check.
2. Never delete an operational, Git-safety, or security guardrail before real enforcing code exists and is verified on a violation.
3. Move task-specific procedures out of always-on root files (`AGENTS.md`) into on-demand skills/references (`Guard the Context Window`).
4. Tighten surviving prose through `jovic-voice` (short declarative sentences, tables over paragraphs, zero em dashes).

## 3. Report before/after

If Joao asked for an audit only, stop and present the table before editing. When editing is requested, apply the cleanup, run the relevant checks, and report:
- Byte count table (`File | Before | After | Delta | What was cut or encoded`).
- Any surviving rules worth converting into a hook or check next (`correct`).
