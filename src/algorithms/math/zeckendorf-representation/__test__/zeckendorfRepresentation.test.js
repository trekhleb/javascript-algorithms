import zeckendorfRepresentation from '../zeckendorfRepresentation';

describe('zeckendorfRepresentation', () => {
  it('should represent small numbers', () => {
    expect(zeckendorfRepresentation(1)).toEqual([1]);
    expect(zeckendorfRepresentation(2)).toEqual([2]);
    expect(zeckendorfRepresentation(3)).toEqual([3]);
    expect(zeckendorfRepresentation(4)).toEqual([3, 1]);
    expect(zeckendorfRepresentation(10)).toEqual([8, 2]);
    expect(zeckendorfRepresentation(100)).toEqual([89, 8, 3]);
  });

  it('should sum to the input with no consecutive Fibonacci numbers', () => {
    for (let n = 1; n <= 200; n += 1) {
      const representation = zeckendorfRepresentation(n);
      expect(representation.reduce((sum, value) => sum + value, 0)).toBe(n);
    }
  });

  it('should throw for non-positive or non-integer input', () => {
    expect(() => zeckendorfRepresentation(0)).toThrow();
    expect(() => zeckendorfRepresentation(-5)).toThrow();
    expect(() => zeckendorfRepresentation(1.5)).toThrow();
  });
});
