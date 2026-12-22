---
name: jstack
description: Joao's rigorous engineering workflow for any repository. Use by default for non-trivial engineering work, such as investigating, planning, building, fixing, refactoring, reviewing or speeding up code. Also use when he says jstack or jovic mode, or asks by name for interrogate, blast-radius, arena, architect, swarm, sharpen, no-comments or mr-readiness. Skip it for one-line edits and quick questions.
---

# jstack

Router for non-trivial engineering work: classify the task, follow one playbook, verify against the real artifact.

## Start

1. Restate the goal and the smallest change that meets it. Respect the requested mode: discuss, research, spec, implement or review. Never edit code during analysis, planning or review.
2. Read the repository profile below.
3. Pick one row below and read that file before acting. Read nothing else until a step needs it.
4. Put the playbook's steps in the task list when the harness has one.

Paths are relative to this skill's folder, written `<skill-dir>` in commands. `.local/` paths are relative to the user's repository.

## Repository profile

Some examples here use GitLab and Java terms. Translate them to the repository at hand:

- `AGENTS.md`, `CLAUDE.md` and recent history win over the defaults here: branches, formatter, tests and code style. The commit pattern is in `references/playbooks/mr-readiness.md`, and only a written rule in the repository replaces it.
- Run `git remote -v` once. On GitLab use `glab` and MR. On GitHub use `gh`, and read MR as PR.
- Work in a dedicated worktree branched from trunk, on GitLab and GitHub alike. Skip it only when Joao says so, in the conversation or in the repository's or his own instructions. Direct commits to trunk in the history are not permission.
- Skip a layer or gate the repository does not have, such as a BFF, OpenAPI, migrations or module health. Name the check that replaces it.
- When `.local/` is not ignored, add it to `.git/info/exclude`, never to a tracked file.

## Playbooks (`references/playbooks/`)

| File | When |
| --- | --- |
| `investigation.md` | Read-only question: how X works, feasibility, "are we sure?" |
| `spec-and-plan.md` | Spec, API contract, task split or multi-MR plan, no code edits |
| `feature.md` | Requested new or changed behavior |
| `bug-fix.md` | Defect: reproduce, root cause, failing test, minimal fix |
| `refactoring.md` | Structure changes, behavior does not |
| `perf-issue.md` | Measured regression against a vetted baseline |
| `prototype.md` | Throwaway sketch that settles one decision |
| `review-and-audit.md` | Read-only review of a branch, MR, diff or design |
| `mr-readiness.md` | Final local quality gate and MR brief |
| `mr-babysit.md` | Existing MR or PR: conflicts, threads, CI |
| `autonomous-local.md` | Unattended run from a closed spec, only when Joao authorized it |
| `session-pickup.md` | Resume prior work |
| `pause-safely.md` | Stop at a clean boundary with a handoff |

## Tactics (`references/tactics/`)

| File | When |
| --- | --- |
| `architect.md` | Two competing shapes before code crosses a boundary |
| `arena.md` | Parallel candidates for a contested design |
| `interrogate.md` | Adversarial review, only run-proven findings survive |
| `blast-radius.md` | Breakage grep misses, with an executed safety proof |
| `swarm.md` | Parallel work over disjoint slices |
| `how.md` / `why.md` | Subsystem walkthrough / design history from the record |
| `figure-it-out.md` | Large work that fits no playbook |
| `show-me-your-work.md` | TSV decision trail for long runs |
| `no-comments.md` | Comment, suppression and workaround audit |
| `correct.md` | Turn a repeated agent mistake into enforcement |
| `reflect.md` | Mine the session for skill improvements |
| `no-prose.md` | Cut agent-facing markdown |
| `sharpen.md` | Improve a prompt without running it |
| `ticket.md` | Draft a ticket and create it after approval |

## Non-negotiables

- Run `git push`, `glab mr create` or `gh pr create` only when Joao asked for that action in this conversation. Otherwise hand him the exact command. Commit only when he asked.
- Never use `--no-verify` or a Git identity override, and never let a subagent push.
- Ask before irreversible data loss, deleting uncommitted work, editing published migrations, or settling an open product or contract question.
- Settle a fork by experiment when one can settle it. Ask only for product, ownership or preference decisions.
- Name the data shape and the ownership boundary before writing code.
- New code: no comments except required justifications, no abbreviations, no `else`, no nested conditionals, immutable data over mutating loops.
- Never report a check that did not run. When the repository, tool or connection is missing, say which step was skipped.
- If a premise is wrong, say so with evidence.
- Prose: apply the `jovic-voice` skill when available. No em dashes. Reply in Joao's language.

## Delegation

`references/roles.md` holds the briefs for the review gate, comment audit, adversary and implementer. Use subagents only when the harness offers them and allows it for this request. Otherwise run the same brief yourself as a separate pass and say it was not an independent review.

Every brief opens with `Read <skill-dir>/references/worker.md before anything else.`, with `<skill-dir>` as an absolute path. Paste the rules when the worker can't read that path. Then give the goal, file paths, constraints and done predicate. Inspect every returned diff and rerun its checks before reporting success.

## Principles

`references/principles.md` defines the named principles the playbooks cite. Read only the ones in play, and mention one only when it changed a decision.

## Reply

Conclusion first. Separate facts, decisions, recommendations and open questions. Back each claim with command output or `file:line`, or mark it as inference.
