[![make.fun](https://make.fun/badge/rubiks-cube-solver-01-run-20261129.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![Rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/zonzonbk88/rubiks-cube-solver-v2/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)
[![Reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261129/zonzonbk88/rubiks-cube-solver-v2/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129)

# Rubik's Cube Solver v2

A fast, compact Kociemba two-phase solver for the make.fun "Build the best Rubik's Cube solver, 29 November 2026" bounty.

`main.ts` (Node 22, no dependencies) reads each `cube.txt` (Kociemba facelet order U,R,F,D,L,B) from `MAKEFUN_INPUT_DIR` and writes a move string in half-turn metric to `solution.txt` in `MAKEFUN_OUTPUT_DIR`.

How it works: two-phase search with BFS pruning tables (twist/flip/slice and corner/edge-permutation pairs), enumerating multiple phase-1 solutions and solving phase-2 for each, keeping the shortest total. The search runs in three whole-cube orientations (identity + two axis rotations), each also on the inverse cube, under a deterministic node budget — no wall-clock, no randomness, so repeated runs are byte-identical.

Practice set (kit scorer): **715,552** points, lengths 16, 19, 18, 20, 17, 19, 20, 19, 20, 17, in ~17 s for all 10 instances on this VM.
