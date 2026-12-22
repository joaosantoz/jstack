# Playbook: Perf issue

Tie every change to a vetted measurement. Never optimize from intuition alone.

1. Capture a real baseline measurement on realistic inputs from a fresh process (include heaviest case and cold/first-call cost when relevant).
2. Vet the baseline (`Explain the Number`):
   - Identify the true limiter (CPU, GC, DB query/index, lock contention, serialization, network round-trip).
   - Check repeat runs for variance and rule out warmup or caching bias.
   - Verify the benchmark reproduces the complaint and measures the real end-to-end work inside the timed region, not an artificial proxy.
   - Count errors and check the outputs: a fast failure is not a speedup.
   - Then freeze the benchmark, with the same build, data and settings on both sides.
3. Apply the performance order, cheapest first, stopping as soon as the target is met:
   1. Eliminate unused work.
   2. Avoid repeating work (batching, caching with clear invalidation).
   3. Do less work (narrow queries, tighter projections, pagination).
   4. Defer non-critical work.
   5. Parallelize safely without shared mutable state.
   6. Optimize the hot path itself.
4. Implement one hypothesis at a time (`Sequence Verifiable Units`), measuring before and after each change. Alternate at least 5 runs per side and report median and range. A gap inside the variation is "no measurable difference". An unknown limiter or an unequal setup is "inconclusive". Revert any change that fails to improve the metric or trades away correctness/accuracy.
5. Verify tests, the module health check, and post-fix numbers under the exact same conditions as the baseline.
6. Open `references/playbooks/mr-readiness.md` and follow it, even when nobody asked for a commit or an MR. The work is not done until its review gate returns a verdict.

**Reply:** baseline metric, post-fix metric, delta with sample count/conditions, identified limiter, verification output, review gate verdict, and MR brief.
