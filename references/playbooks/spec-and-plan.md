# Playbook: Spec and plan

Produce one concrete, implementation-ready specification or multi-MR plan. Do not edit source code.

1. If the change is one or two files with an obvious shape, say so and skip formal multi-phase planning.
2. Ground in real code: read applicable `AGENTS.md` files, the ticket, existing callers, services, persistence, migrations, generated OpenAPI contracts, and tests.
3. Structure the spec as: goal and non-goals, current behavior with `file:line`, proposed contract and data shape, ownership, failure and rollback behavior, tests, task split.
4. Settle empirical or technical forks by prototyping first (`references/playbooks/prototype.md`) rather than guessing. Ask Joao only for product, ownership, or preference decisions that code cannot settle.
5. For non-trivial shapes crossing module boundaries, run `architect` (or `arena` if design is contested).
6. For multi-MR work, include:
   - landing order and dependency graph (which MRs are independent vs stacked);
   - exact modules/files each MR touches;
   - concrete verification boxes per MR (narrow unit tests, contract/component tests, generated-client checks, the module health check, and real runtime check when relevant).
7. Leave zero unresolved Option A/Option B branches in the final plan. Mark external-owner decisions explicitly as pending.
8. Save local spec artifacts under `.local/` only when requested or clearly useful as a deliverable. Stop and wait for Joao's explicit go before implementing.

**Reply:** proposed direction first, spec or `.local/` path, dependency/MR order, validation commands, and open decisions with owners.
