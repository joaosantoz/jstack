---
name: architect
description: Compare two shapes for types, signatures and module boundaries before writing code that crosses a boundary.
disable-model-invocation: true
---

# Architect

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

Before writing code that crosses a function, service, API, or module boundary, settle the shape first. Do not write production code during this skill.

## Steps

1. Trace every layer and caller the change touches (BFF/resource, owning service, repository/query, OpenAPI/generated contract, migration, tests). Verify actual types and existing utilities in the repo.
2. Sketch two distinct candidate shapes covering:
   - Core data types, enums, and illegal states prevented (`Type System Discipline`, `Model the Domain`).
   - Ownership boundary and where authorization/scoping is enforced (`Boundary Discipline`).
   - Signatures, module placement, and dependency direction.
   - How defaults, errors, concurrency, and idempotency behave.
3. Compare the two shapes in a concise tradeoffs table and pick the one where:
   - Each piece of state has one owner.
   - Each task has one clear way to do it.
   - Callers need to know the least.
   - Zero speculative abstractions or compatibility shims exist (`Laziness Protocol`).
4. If workarounds repeat in the existing code, propose a clean first-principles redesign inside the module boundary rather than bolting on another branch (`Redesign from First Principles`).
5. If the design is large, irreversible, or genuinely contested across multiple valid shapes, route to `arena` instead of sketching alone.

**Reply:** affected boundary, concise comparison table of Shape A vs Shape B, chosen shape with exact types/signatures, and what was explicitly left out.
