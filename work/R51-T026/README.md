# R51-T026 — pascalTriangle

## Refactor
The coefficient calculation now names its intermediate values:
- `previousCoefficient`
- `coefficientMultiplier`
- `nextCoefficient`

This extracts the existing recurrence into readable steps. It does not change the loop, recurrence, public argument, returned array, coefficient order, or side effects.

## Preconditions
The function documentation in `src/algorithms/math/pascal-triangle/pascalTriangle.js` identifies `lineNumber` as zero-based. The Pascal Triangle README states that the recurrence applies for non-negative integer row numbers and valid coefficient indices. This task tests valid row numbers; it does not add input validation.

## Test fixtures
- Input `0`; independently expected output: `[1]`
- Input `5`; independently expected output: `[1, 5, 10, 10, 5, 1]`

The expected row for input 5 is the binomial-coefficient sequence for row 5.

## Check
From the repository root, run:

```sh
python3 work/R51-T026/check.py
```

The runner invokes the repository's Jest test script in non-watch mode, captures the actual output and exit status, and writes `results.json`. The check is not considered passed until the command exits with status 0 and the recorded output reports passing tests.
