---
name: swarm
description: Split work into separate slices, run them in parallel and return one report.
disable-model-invocation: true
---

# Swarm

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook. `<jovic-mode-dir>` is the absolute path of that folder.

Parallel execution across cleanly partitioned slices with one aggregated report.

Open the task list with 4 phases: Frame, Fan out, Aggregate, Report.

## Phase 1: Frame

1. State the exact done predicate and report schema every worker must return.
2. Partition work into disjoint slices (`Separate Before Serializing Shared State`), or define a race rule (`first-pass`, `rank-all`, `best-of`) upfront.
3. Choose the worker role:
   - Read-only audits, searches, and verification: a read-only subagent or the review gate.
   - Scoped edits or command-heavy verification per slice: an implementation subagent (each worker gets disjoint files or its own output file under `/tmp/jstack-swarm-<slug>/`).
4. When auditing or testing a commit, include the exact commit SHA (`git rev-parse --short HEAD`) in every worker brief so results cannot mix heads.

5. For measurements, fix the sample count, what one sample is and the order in the brief, and require them back. Race workers get identical briefs, and the report names the selection rule.

## Phase 2: Fan out

Spawn all N workers in parallel in one turn. Keep fan-out bounded and sensible (typically 2-8 slices; batch larger sweeps).

Every brief stands alone and opens with:
`Read <jovic-mode-dir>/references/worker.md before anything else.`

Require each worker to return:
- Status: `PASS`, `ISSUES`, or `BLOCKED`
- Exact SHA or files inspected
- Commands run and observed evidence
- Every provable issue in its slice (not only the first)

## Phase 3: Aggregate

Inspect every terminal report. If a worker omits required evidence or SHA, respawn that slice once; after a second miss, record `GAP` (a gap never counts as `PASS`). Do not dump raw worker transcripts into the main reply (`Guard the Context Window`).

## Phase 4: Report

Return one concise consolidated report:
- Summary verdict (`N PASS / M ISSUES / K BLOCKED / G GAP`).
- Result table (`Slice | Status | Key evidence | Issues`).
- Actionable issue list with `file:line`.
- Any dropouts or gaps.
