/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
export default function hammingDistance(a, b) {
  // String iterators keep each Unicode code point together, including surrogate pairs.
  const symbolsA = a[Symbol.iterator]();
  const symbolsB = b[Symbol.iterator]();
  let symbolA = symbolsA.next();
  let symbolB = symbolsB.next();

  let distance = 0;

  while (!symbolA.done && !symbolB.done) {
    if (symbolA.value !== symbolB.value) {
      distance += 1;
    }

    symbolA = symbolsA.next();
    symbolB = symbolsB.next();
  }

  if (symbolA.done !== symbolB.done) {
    throw new Error('Strings must be of the same length');
  }

  return distance;
}
