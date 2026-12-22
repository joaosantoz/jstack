---
name: figure-it-out
description: Design and run an auditable workflow for large work that fits no playbook.
disable-model-invocation: true
---

# Figure it out

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

When no standard playbook fits (large migration, cross-module refactor, multi-step investigation, or ambitious multi-phase effort), design the workflow first, then execute it with scientific rigor and an auditable trail.

Open the task list with Phases A through E before doing any work.

## Phase A: Frame

Ground in real files and repo state first. State explicitly:
1. **Falsifiable done predicate** (`Prove It Works`): exact commands, tests, or observable checks that prove completion.
2. **Quantified scope**: modules, files, approximate units, and discovered blockers.
3. **Rigor level**: higher for irreversible/high-blast-radius work (migrations, shared contracts, ownership boundaries); lighter for reversible local tasks.

Present the framing and get Joao's confirmation before editing code if the work starts as a plan or spans multiple modules.

## Phase B: Design the workflow

1. Decompose into atomic, independently verifiable units (`Sequence Verifiable Units`). Put riskiest unknowns and verification scaffolding first (`Foundational Thinking`).
2. Build or capture the baseline check before changing anything so every step compares old vs new.
3. For one-way-door design forks, run `architect` (or `arena` when contested). Skip for settled mechanical work (`Laziness Protocol`).
4. Parallelize only across disjoint seams (`swarm`). Keep shared writes serialized.
5. Add the concrete units to the task list between Phase C and Phase D.

## Phase C: Execute the hypothesis loop

For each unit:
1. State the hypothesis and make the smallest change.
2. Verify against the real artifact (build wrapper, tests, scripts), never a self-report.
3. Keep if verified; revert cleanly if it fails or regresses. Without permission to commit, save a patch in `.local/` after each verified unit so there is a point to return to. After two failed attempts sharing one assumption, stop and apply `Attack the Premise`.
4. Label every unit verdict strictly: `VERIFIED`, `NOT VERIFIED`, or `INCONCLUSIVE` (inconclusive is never a pass).

## Phase D: Maintain the audit trail

Log every real decision, fork, revert, and unit verification via `show-me-your-work` (`decision-log.mjs`) in `.local/decisions-<slug>.tsv` as each step finishes.

## Phase E: Final verification and handback

1. Verify the whole change against the Phase A done predicate.
2. Run `no-comments` and the review gate, plus the "Attention" audit on the decision trail.
3. If a recurring mistake surfaced during the run, propose encoding it structurally (`Encode Lessons in Structure` / `correct`).
4. Stop locally unless Joao asked for the push in the current task, and hand back exact git commands if committing/pushing.

**Reply:** designed workflow, rigor level, `.local/` decision-trail path, verified results against the predicate, Attention flags, and open items.
