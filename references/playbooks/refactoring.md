# Playbook: Refactoring

Structure changes; observable behavior does not. If you discover a missing feature or real bug, split it out instead of mixing it into the refactor.

1. Pin current behavior first. Trace the subsystem and ensure characterization or behavior tests cover the existing contract before moving code. Type-check and compile are not a behavior pin.
2. Name the missing structure (`Model the Domain`) and target shape (`Foundational Thinking`, `Redesign from First Principles`). Run `architect` if the target crosses a module boundary. Boring, clear local code stays untouched.
3. Subtract before adding (`Subtract Before You Add`): remove dead code, one-caller wrappers, and redundant checks in scope before introducing the new shape.
4. Move in small behavior-preserving steps (`Sequence Verifiable Units`), keeping the pin green after each step. For internal API reshapes, migrate callers and delete the old API in the same wave when safe, verifying that nothing loaded by name at runtime breaks.
5. Spot-check renames across strings, Spring configs, OpenAPI specs, SQL, and tests.
6. Prove behavior equivalence (`Prove It Works`) and confirm reader load actually decreased (`Minimize Reader Load`). Revert speculative cleanups that do not reduce reader load.
7. Open `references/playbooks/mr-readiness.md` and follow it, even when nobody asked for a commit or an MR. The work is not done until its review gate returns a verdict.

**Reply:** structure changed, behavior pin used, equivalence evidence, reader-load delta, review gate verdict, MR brief, and what was kept or reverted.
