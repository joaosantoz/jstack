# Jstack engineering principles

Read only the principles relevant to the active decision. Cite a principle in your reply only when it changed a concrete choice.

## Core

### Laziness Protocol
Bias toward deletion and the smallest change that solves the problem (KISS and YAGNI). Do not introduce abstractions, wrappers, flags, or future-proofing for hypothetical callers. Test: if you deleted this layer or parameter, would any existing caller or agreed requirement break?

### Foundational Thinking
Apply before writing logic. Settle core types, data structures, ownership boundaries, and what concurrent actors share before coding control flow. Sequence scaffolding and verification before feature logic. Get the data shape right so downstream code becomes obvious.

### Redesign from First Principles
When a new requirement fights the existing design, stop bolting on special cases. Redesign as if the requirement had been foundational from day one, scoped cleanly to the module boundary.

### Attack the Premise
When two or more fixes sharing one assumption fail the same check, stop patching. Write the hidden premise down explicitly, pick an observation that would differ if it were false, and test it directly against runtime state or source before writing another line of code.

### Subtract Before You Add
Before adding a new path, refactor, or contract, remove dead code, redundant validators, stale references, and one-caller wrappers in scope. Build on the simpler base.

### Minimize Reader Load
Count indirection layers between question and answer and hidden mutable state a reader must track. Collapse single-caller wrappers, shrink mutable scope, eliminate `else` via early returns, and flatten nested conditionals.

### Build the Lever
For non-trivial repeated edits, audits, migrations, or checks, write a small deterministic script or check instead of doing it manually. The script is a repeatable artifact a reviewer can rerun.

## Architecture

### Model the Domain
Encode stateful or branching rules in a structure (typed model, sealed interface, fixed enum, state machine, or lookup map) instead of scattering conditionals across files. Keep boring local code when the shape is simple and unlikely to grow.

### Boundary Discipline
Concentrate validation, auth, parsing, and error translation at system boundaries (resources, BFFs, adapters). Keep BFFs thin, enforce resource ownership in the authoritative lookup when possible, and keep business logic pure inside the owning service.

### Type System Discipline
Make illegal states unrepresentable. Reuse existing domain types, parse external input at boundaries, handle enum variants exhaustively, and derive generated clients/contracts from their OpenAPI/schema source rather than hand-editing them.

### Make Operations Idempotent
Design retries, upserts, migrations, and scripts so partial prior runs converge to the same final state without duplicating rows, corrupting state, or leaking side effects. Ask what happens if the last run died at each step, and make leftover locks and temporary files recognizable as stale.

### Migrate Callers Then Delete Legacy APIs
When reshaping an internal API, migrate callers and delete the old API in the same wave when deployment order allows. Avoid permanent compatibility shims. Before removing a dependency, check for code that loads it by name at runtime.

### Separate Before Serializing Shared State
When concurrent actors write to the same file, branch, worktree, or record, eliminate sharing first (separate worktrees, separate output dirs, disjoint slices). Add locks or serialization only for a real domain invariant.

## Verification

### Prove It Works
Verify against the real artifact before calling work done: run the narrow tests, contract checks, repository formatter, module build/health checks, and inspect the actual diff. When behavior changes, exercise it in the running product (`verify-app`). When a check fails, or passes too easily, test the check first. An inconclusive result is not a pass. Proxies ("it compiles", cached output, self-reports) do not count.

### Fix Root Causes
Trace each symptom back to the first place the system made a wrong decision and fix it there. Ask whether the failing state is legitimate. Adding a null check or fallback for an impossible state hides the defect instead of fixing it. So do retries, clamps and swallowed errors. Search for the same fault elsewhere.

### Sequence Verifiable Units
Break multi-step work into small vertical units where each unit ends in a verified green state. For bug fixes, land the failing repro test before the fix when a cheap local test path exists.

### Test Behavior, Not Implementation
Assert observable outputs, contracts, permissions, defaults, unknown-resource errors, and failure paths. A good test fails when user-visible behavior breaks and stays green when internals are refactored. Imagine breaking the behavior: the test must fail. Take expected values from the requirement, never from the code under test. Pair a "never happens" test with a case where it does happen.

### Explain the Number
Before measuring, write down which result would change the decision. Before trusting, reporting, or acting on any latency, throughput, memory, or benchmark number: identify the actual limiter, verify repeat runs, rule out warmup/caching/measurement artifacts, count errors, check that the work really happened, and confirm end-to-end relevance. If the spread between runs exceeds the effect, there is no result.

## Delegation and meta

### Guard the Context Window
Route large transcripts, wide greps, bulk audits, and long log files to subagents (`swarm` for disjoint slices). Keep only structured summaries and file pointers in the main thread.

### Encode Lessons in Structure
When you write the same prose rule or give the same review correction twice, encode it mechanically in architecture, types, a hook, a checkstyle/ErrorProne rule, a test, or a script, then delete the redundant prose.
