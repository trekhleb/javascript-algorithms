# Zeckendorf Representation

Zeckendorf's theorem states that every positive integer can be represented
uniquely as a sum of one or more distinct Fibonacci numbers such that the sum
does not include any two consecutive Fibonacci numbers. This representation,
using the Fibonacci numbers `F(2) = 1, F(3) = 2, F(4) = 3, F(5) = 5, ...`,
is called the Zeckendorf representation of the number.

## How it works

The greedy algorithm produces the representation:

1. Find the largest Fibonacci number less than or equal to the input.
2. Subtract it from the input and record it.
3. Repeat with the remainder until it reaches zero.

Because the remainder after subtracting `F(k)` is always smaller than
`F(k - 1)`, no two recorded numbers are consecutive.

## Example

`100 = 89 + 8 + 3`, so the Zeckendorf representation of `100` is `[89, 8, 3]`.

## Complexity

Generating the Fibonacci numbers up to `n` takes `O(log n)` numbers, so both
time and space complexity are `O(log n)`.

## References

- [Zeckendorf's theorem on Wikipedia](https://en.wikipedia.org/wiki/Zeckendorf%27s_theorem)
