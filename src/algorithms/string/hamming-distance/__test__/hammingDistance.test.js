import hammingDistance from '../hammingDistance';

describe('hammingDistance', () => {
  it('should throw an error when trying to compare the strings of different lengths', () => {
    const compareStringsOfDifferentLength = () => {
      hammingDistance('a', 'aa');
    };

    expect(compareStringsOfDifferentLength).toThrow();
    expect(() => hammingDistance('🐱', 'ab')).toThrow('Strings must be of the same length');
  });

  it('should compare Unicode code points at corresponding positions', () => {
    expect(hammingDistance('a🐱b', 'axb')).toBe(1);
    expect(hammingDistance('🐱', '🦊')).toBe(1);
    expect(hammingDistance('🐱a', 'a🐱')).toBe(2);
  });

  it('should calculate difference between two strings', () => {
    expect(hammingDistance('a', 'a')).toBe(0);
    expect(hammingDistance('a', 'b')).toBe(1);
    expect(hammingDistance('abc', 'add')).toBe(2);
    expect(hammingDistance('karolin', 'kathrin')).toBe(3);
    expect(hammingDistance('karolin', 'kerstin')).toBe(3);
    expect(hammingDistance('1011101', '1001001')).toBe(2);
    expect(hammingDistance('2173896', '2233796')).toBe(3);
  });
});
