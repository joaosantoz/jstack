---
name: interrogate
description: Have independent reviewers, on different models when available, try to break a PR, diff or design. Only findings proven by a run survive.
disable-model-invocation: true
---

# Interrogate

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook. `<jovic-mode-dir>` is the absolute path of that folder.

Launch independent adversaries to break a change or design. Only findings proven by an executable run survive. Report findings; do not apply fixes during `interrogate`.

## 1. Frame

Identify the exact scope (what Joao named, or `git diff --merge-base <base>` (committed, staged and unstaged) plus the untracked files listed by `git status --short`). Restate the intent in 2-3 plain sentences from Joao's request, commit messages, and ticket or spec context. If intent is genuinely unclear, ask Joao directly before fanning out.

## 2. Fan out in parallel

Run three independent adversaries in parallel, using the adversary brief in `../jovic-mode/references/roles.md`. Use different vendors or models when the harness offers them. Otherwise use fresh contexts and give each a different angle: correctness and state, security and ownership, contracts and data.

When a repro must compile or run inside the project, give each adversary a detached worktree under `/tmp/jstack-interrogate-<slug>/<n>`, with the scope's uncommitted and untracked files copied in. Remove it afterwards. For a design, attack it with a throwaway prototype or a probe of the current code.

For a small diff, two adversaries are enough. State the panel used, and say so when it was single-vendor, because agreement within one model family is weaker evidence.

Give every adversary the same kickoff, changing only the angle when the panel is single-vendor:
- Line 1: `Read <jovic-mode-dir>/references/worker.md before anything else.`
- The exact repo/worktree path, base ref, scope, and stated intent.
- Instruction:
  > Try to break this change. Do not edit tracked files in the main worktree; put any temporary repro script under `/tmp/jstack-interrogate-<your-name>/` and clean up or report its path. Prove every finding with a real command, failing test, or executable probe against the actual code. For each finding report: title, `file:line`, exact command run, expected output, observed output, and how it violates the intent. Omit anything unproven (no style nits, no hypothetical future risks). Zero findings is a valid result.

## 3. Independently verify

Never trust an adversary's report blindly (`Prove It Works`). For every reported finding:
1. Rerun the exact repro command yourself.
2. Keep a finding ONLY if the rerun reproduces the failure AND it genuinely breaks the stated intent or contract.
3. Deduplicate findings that share a root cause and record which adversaries found each.
4. Tally dropped findings per adversary with one-line reasons (unreproducible, wrong premise, style-only, pre-existing).

## 4. Report

- **Intent:** restated goal.
- **Panel:** models and angles run and any dropouts.
- **Verified findings:** table or numbered list with severity, `file:line`, exact command, observed output, intent violation, and which adversaries caught it. State "No verified findings" when none survive.
- **Dropped:** count and brief reason per adversary.
