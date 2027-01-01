/**
 * Return the Zeckendorf representation of a positive integer: the unique
 * representation as a sum of non-consecutive Fibonacci numbers, using the
 * Fibonacci numbers F(2) = 1, F(3) = 2, F(4) = 3, F(5) = 5, ...
 * The greedy algorithm (repeatedly take the largest Fibonacci number not
 * exceeding the remainder) produces this representation.
 *
 * @see https://en.wikipedia.org/wiki/Zeckendorf%27s_theorem
 * @param {number} number - positive integer to represent
 * @return {number[]} Fibonacci numbers in decreasing order summing to `number`
 */
export default function zeckendorfRepresentation(number) {
  if (!Number.isInteger(number) || number <= 0) {
    throw new Error('number must be a positive integer');
  }

  // Build Fibonacci numbers (starting 1, 2) up to `number`.
  const fibonacciNumbers = [1, 2];
  while (fibonacciNumbers[fibonacciNumbers.length - 1] <= number) {
    const next = fibonacciNumbers[fibonacciNumbers.length - 1]
      + fibonacciNumbers[fibonacciNumbers.length - 2];
    fibonacciNumbers.push(next);
  }

  const representation = [];
  let remainder = number;
  for (let i = fibonacciNumbers.length - 1; i >= 0 && remainder > 0; i -= 1) {
    if (fibonacciNumbers[i] <= remainder) {
      representation.push(fibonacciNumbers[i]);
      remainder -= fibonacciNumbers[i];
    }
  }

  return representation;
}
