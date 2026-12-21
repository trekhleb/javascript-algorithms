import integerPartition from '../integerPartition';
import integerPartitionOptimized from '../integerPartitionOptimized';

describe('integerPartition', () => {
  it('should partition the number', () => {
    expect(integerPartition(1)).toBe(1);
    expect(integerPartition(2)).toBe(2);
    expect(integerPartition(3)).toBe(3);
    expect(integerPartition(4)).toBe(5);
    expect(integerPartition(5)).toBe(7);
    expect(integerPartition(6)).toBe(11);
    expect(integerPartition(7)).toBe(15);
    expect(integerPartition(8)).toBe(22);
  });
});

describe('integerPartitionOptimized', () => {
  it('counts the empty partition once', () => {
    expect(integerPartitionOptimized(0)).toBe(1);
  });

  it('allows repeated summands without counting different orders', () => {
    expect(integerPartitionOptimized(4)).toBe(5);
    expect(integerPartitionOptimized(100)).toBe(190569292);
  });

  it('matches the matrix implementation', () => {
    for (let number = 1; number <= 30; number += 1) {
      expect(integerPartitionOptimized(number)).toBe(integerPartition(number));
    }
  });
});
