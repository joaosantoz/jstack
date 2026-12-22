# Playbook: Prototype

The deliverable is a design or empirical decision, not production code. Speed and clarity of observation beat polish.

1. State the exact decision the prototype settles (behavior, timing, query plan, API ergonomics, or UI layout). No real decision means no prototype: route to `feature.md` or `investigation.md`.
2. Build in an isolated scratch directory (`/tmp/jstack-proto-<slug>/` or `.local/proto-<slug>/`), strictly outside production source trees so workspace diffs stay clean.
3. When comparing 2 or 3 alternatives, make each variant runnable side by side with identical inputs (`Foundational Thinking`).
4. Run the real thing and observe the actual output, timing, or behavior. Do not fabricate or extrapolate results.
5. Present variants explored, observed evidence, tradeoffs table, concrete recommendation, and scratch path. State explicitly that the prototype is throwaway.
6. Hand the chosen direction to `spec-and-plan.md` or `feature.md` for production implementation.

**Reply:** decision question, variants tested, observed evidence, tradeoffs table, recommendation, and scratch path.
