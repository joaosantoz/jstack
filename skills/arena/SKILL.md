---
name: arena
description: Give the same task to two or three parallel candidates, pick the best and add the good parts of the others.
disable-model-invocation: true
---

# Arena

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook. `<jovic-mode-dir>` is the absolute path of that folder.

Use `arena` when a single attempt at a design, spec, algorithm, or implementation risks locking in a suboptimal shape.

Open the task list with the 6 phases (Frame, Fan out, Cross-judge, Pick, Graft, Verify) before launching anything.

## Phase 1: Frame

Every candidate receives the exact same prompt, so the prompt is the contract:
1. State the exact artifact each candidate must produce (design doc, patch/diff, module layout, or prototype).
2. Write a 3-6 criterion gradeable rubric for the picker and judge (candidates do NOT see the rubric; they only see the task and constraints).
3. Choose 2-3 candidates. Use different vendors or models when the harness offers them. Otherwise use fresh contexts with a different design constraint each, and say the panel was single-vendor.
4. Assign each candidate an isolated output path (`Separate Before Serializing Shared State`):
   - For design/doc/prototype artifacts: `/tmp/jstack-arena-<slug>/candidate-<1|2|3>/`
   - For code diffs: either patch files in `/tmp/jstack-arena-<slug>/candidate-<n>/` or separate temporary detached-HEAD git worktrees (`git worktree add --detach /tmp/jstack-arena-<slug>/wt-<n> <base-sha>`, cleaned up after Phase 6). Git forbids checking out the same named branch in two worktrees, and two candidates must never write the same working tree.

## Phase 2: Fan out

Spawn all candidates in parallel in a single turn.
Each kickoff starts with:
`Read <jovic-mode-dir>/references/worker.md before anything else.`
Include the shared grounding file paths, the exact task, the isolated output path, and require a short `rationale.md` listing alternatives considered and rejected. If one candidate fails or drops out, continue with the remaining candidates and note the dropout.

## Phase 3: Cross-judge

After candidates finish, have one read-only judge in a fresh context (another vendor when available) score candidates by anonymous label (`candidate-1`, `candidate-2`, `candidate-3`) criterion by criterion against the rubric and recommend a base.

## Phase 4: Pick a base

Read every candidate end to end yourself before reading the judge's pick. Score each against the rubric. Compare your pick with the cross-judge:
- Agreement confirms the base.
- Disagreement flags bias or an ambiguous rubric; inspect both rationales carefully before choosing.
- Tie-breaker: simpler ownership boundary, lower reader load, smaller API (`Laziness Protocol`).

## Phase 5: Graft

Inspect losing candidates for 1-2 concrete wins worth porting into the base (edge case handled, cleaner type, sharper test). Fold grafts in manually under one coherent mental model (`Redesign from First Principles`); never paste incompatible styles together.
- Strong convergence across candidates: note consensus and ship without grafting.
- Wild divergence: Phase 1 was under-specified; tighten the framing and rerun instead of averaging incompatible designs.

## Phase 6: Verify

Verify the synthesized artifact on the real surface (`Prove It Works`: compile, tests, the module checks, the review gate). If it fails, return to Graft when a candidate already handled the case. Otherwise reframe and rerun, and do not patch over it. Clean up temporary worktrees if created.

**Reply:** chosen base and why, rubric scorecard table, cross-judge verdict, concrete grafts ported (with source candidate), rejected ideas, and verification evidence.
