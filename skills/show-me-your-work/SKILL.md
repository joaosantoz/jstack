---
name: show-me-your-work
description: Keep a decision log during a long run and review it at the end.
disable-model-invocation: true
---

# Show me your work

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook. `<skill-dir>` is the absolute path of the folder of this file.

Keep one append-only, single-line-cell TSV trail that lets Joao review a long run in two minutes without reading every tool call.

## Where the log lives

Store under `.local/decisions-<task-slug>.tsv` in the repository (never committed unless Joao explicitly asks).

## Logging rows with the lever

Always use the deterministic script:

```bash
node <skill-dir>/scripts/decision-log.mjs append \
  <logfile> <phase> <decision> <why> <evidence> <result>
```

Columns: `ts`, `phase`, `decision`, `why`, `evidence`, `result`.
- `decision` and `why`: plain, concise human language (zero jargon, zero em dashes).
- `evidence`: concrete pointer only (`file:line`, commit SHA, test command + count, `.local/` artifact path). Never a paragraph.
- `result`: short verifiable state (`tests green (14/14)`, `reverted`, `VERIFIED`, `INCONCLUSIVE`, `open`).
- Formula-injection protection and single-line sanitization are handled automatically by `decision-log.mjs`. It refuses a row with an empty cell.

What to log: real forks chosen, completed units with verification proof, pivots or reverts with trigger, blockers discovered, and `start` rows whenever a new session resumes an existing log. Skip trivial reads.

Rules:
- Strictly append-only. Never edit or delete prior rows; supersede a wrong call with a new row. The one exception is repairing the format of a malformed row, without changing what it says.

## Audit and render

Before handing back:
1. Run `node <skill-dir>/scripts/decision-log.mjs audit <logfile>` to verify schema integrity, column counts, timestamps, and non-empty evidence pointers.
2. Run `node <skill-dir>/scripts/decision-log.mjs render <logfile>` when inspecting in terminal.
3. Open every evidence pointer and confirm it shows what the row claims. The script only checks that the cell is filled. After a compacted or resumed session, check against this run's transcript when the harness keeps one, not memory. Add any missing pivot or revert as a new row.

## Cross-vendor Attention review

Before final handback on substantial runs, have one read-only reviewer in a fresh context (another vendor when available) check the TSV, the full diff and this run's transcript, or the saved check output when there is none. It names every verification it could not confirm, and flags:
- decisions logged with weak or missing evidence;
- verification steps skipped or overstated;
- risky shortcuts, scope creep, or symptom guards.

End the reply with an **Attention** section:
- First line: `Reviewed by <model>`
- Bullet list of concrete flags citing row index or `file:line`, or `No flags.`
