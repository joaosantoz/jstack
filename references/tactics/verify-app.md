# Verify app

Prove a change by using the running product the way its user does. Passing tests show that the code does what the tests say. This shows that the product works.

## 1. Find the way in

1. Use what the repository already has: a verification skill, a saved recipe, browser tests, a run script. Look for a recipe in `.local/verify-app.md` of every path in `git worktree list`.
2. Otherwise find in the repository the start command, port, seed data, login and the signal that it is ready to use, not only that the process answers. Ask Joao only what the repository cannot tell you.
3. Never use production data or a real customer channel. Use a test account and a separate port or data folder when the app allows it.

## 2. Confirm the instance

Before touching it, confirm that you started it and that it runs this version of the code. A host may keep an old build loaded. Never drive or stop an instance you did not start.

## 3. Match the proof to the change

| Change | Proof |
| --- | --- |
| Endpoint | Real request and response, stored row read back, one denied or invalid request |
| Job or consumer | Trigger it, check the side effect, trigger it again when retries matter |
| Screen or UI mod | Reload the host, use the feature, look at a screenshot, then restart and look again |
| Command | Real command, output and exit code, plus one bad input |
| Migration or parser | Run it over realistic existing data and compare before and after |
| Library | A small program that uses the public API |

Use the path the user takes, not an internal setter or a test-only route. For a dry-run mode, check what it really skips.

## 4. Keep the evidence

1. Capture the action and the resulting state, not only the final screen.
2. Stop only what you started, by its process id. Keep the evidence and say where it is.
3. Label the result `VERIFIED`, `NOT VERIFIED` or `INCONCLUSIVE`. If the app cannot run, name what is missing. Never replace this with a mock and call it verified.

## 5. Save the recipe

When finding the way in took effort, write the working steps to `.local/verify-app.md` in the main checkout: start, ready signal, use, evidence, stop. Offer to turn it into a skill of the project, but do not commit it unasked. If a saved recipe fails, find out whether the recipe is old or the app is broken. Fix the recipe, report the app.

**Reply:** what you did as the user, observed result, evidence path, label, and what stayed unverified.
