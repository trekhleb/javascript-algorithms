import bwPowerSet from '../bwPowerSet';

describe('bwPowerSet', () => {
  it('should include exactly the empty subset for an empty input', () => {
    // The empty set has one subset, not zero.
    expect(bwPowerSet([])).toEqual([[]]);
  });

  it('should keep subsets independent when their elements are falsy', () => {
    // These distinct values must both survive subset generation.
    const subsets = bwPowerSet([0, false]);
    // Disallow missing or duplicate subsets without requiring a traversal order.
    expect(subsets).toHaveLength(4);
    // Check the contents before mutating one returned subset.
    expect(subsets).toEqual(expect.arrayContaining([[], [0], [false], [0, false]]));
    // Modifying one result must not change another result.
    subsets[0].push('changed');
    // Only the modified subset should contain the new element.
    expect(subsets.filter((subset) => subset.includes('changed'))).toHaveLength(1);
  });

  it('should calculate power set of given set using bitwise approach', () => {
    expect(bwPowerSet([1])).toEqual([
      [],
      [1],
    ]);

    expect(bwPowerSet([1, 2, 3])).toEqual([
      [],
      [1],
      [2],
      [1, 2],
      [3],
      [1, 3],
      [2, 3],
      [1, 2, 3],
    ]);
  });
});
