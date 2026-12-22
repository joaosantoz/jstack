# Playbook: Feature

You own the design, review, and verification. Stay in the lead and delegate focused implementation slices to an implementation subagent when separation improves review quality.

Precondition: Joao explicitly requested implementation and blocking contract decisions are resolved.

1. Confirm the branch follows the repository profile in `SKILL.md`: a dedicated worktree branched from trunk (e.g. `../<repo>-<slug>`) unless Joao said otherwise, never stacked on another MR unless asked. Inspect Git status, preserve all existing and untracked files, and trace every layer the change crosses, such as caller, BFF, service, persistence, generated contract and tests.
2. Name the data shape, ownership boundary, and domain structure first (`Model the Domain`, `Boundary Discipline`). If the change crosses a function or module boundary, run `architect`.
3. Write the throughput checkpoint in the task list:
   - Blocking first steps (gates, schema/contract changes, migrations).
   - Independent workstreams (disjoint modules/files that can parallelize).
   - Shared mutable state (split targets first; serialize only real invariants).
   - Smallest safe decomposition (if one worker is best, state why).
4. Implement the smallest complete vertical slice (directly for tiny single-file edits, or delegated to an implementation subagent with exact file paths, data shape, style rules, and done predicate; use `arena` when multiple valid designs compete). Keep BFFs thin, put business logic in the owning service, and enforce ownership in the authoritative lookup.
5. Add focused behavior tests covering happy paths, defaults, ownership boundaries, invalid inputs, unknown references, idempotency, and failure paths (`Test Behavior, Not Implementation`). For permission, idempotency and other costly rules, break the guard, watch the test fail, then undo that edit by hand. Never undo with `git checkout`, `git restore` or `git reset`: they also discard your uncommitted work. For retries or shared state, include a duplicate or overlapping run.
6. Regenerate generated artifacts (OpenAPI clients, specs, enums) from their source. Never hand-edit generated files.
7. Verify on the real surface (`Prove It Works`): repository formatter, narrow module unit tests, component/contract tests, module health/lint checks, and `git diff --check`. Then run the changed path as its user would, with `verify-app`. Tests alone do not replace this: if it can't run, report `NOT VERIFIED` and why. For a UI change, open the screen, use it and look at the result, including empty, failed and long content.
8. If the design is risky or contested, run `interrogate` or `blast-radius`.
9. Open `references/playbooks/mr-readiness.md` and follow it, even when nobody asked for a commit or an MR. The work is not done until its review gate returns a verdict.

**Reply:** implemented outcome first, layers/files changed, principles that shaped decisions, exact validation outputs (passed/failed/skipped), review gate verdict, MR brief, and next local git commands if committing/pushing.
