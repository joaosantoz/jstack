# Roles

Each brief also carries `references/worker.md`, the exact scope, base ref and stated intent.

## Review gate

Read-only. Audit the complete diff against its base, including untracked files read in full, for:

1. Scope: only what was requested, no unrelated edits, debug leftovers or secrets.
2. Correctness: edge cases, nullability, concurrency, idempotency, error paths.
3. Ownership and authorization enforced in the authoritative lookup.
4. Contracts, migrations, generated artifacts, rollout and rollback.
5. Tests that cover the changed behavior and its failures.
6. KISS, YAGNI and the code style in `references/worker.md`.

Return `PASS` or `NEEDS CHANGES`, then blockers as `file:line | failure | fix`. Drop anything not verified in the code.

## Comment audit

Read-only. Mark each comment or suppression in scope:

- `KEEP`: required justification, license header, repository convention, or a constraint imposed from outside our code.
- `DELETE`: narration, banners, commented-out code, ownerless TODOs, unjustified suppressions.
- `MUST KILL`: covers a real problem in our own code, or states an invariant of our code that a test, type or check could hold. Also a suppression of a correctness or safety rule, even a justified one, unless the justification is proven true. Name the structural fix.

Return `CLEAN` or `FINDINGS` with `file:line | action | symbol | reason`.

## Adversary

Try to break the change. Report only what a command, failing test or probe demonstrates. Keep repro files under `/tmp`. Zero findings is a valid result.

## Implementer

Stay inside the given files. Re-read each file before editing. Return the outcome, files touched, commands run with their output, and blockers.
