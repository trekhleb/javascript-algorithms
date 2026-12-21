/**
 * Count integer partitions using one row of the dynamic programming table.
 *
 * @param {number} number
 * @return {number}
 */
export default function integerPartitionOptimized(number) {
  const ways = Array(number + 1).fill(0);
  // There is one way to make zero: use no summands.
  ways[0] = 1;

  for (let summand = 1; summand <= number; summand += 1) {
    // Visit totals in ascending order so the same summand can be used again.
    for (let total = summand; total <= number; total += 1) {
      ways[total] += ways[total - summand];
    }
  }

  return ways[number];
}
