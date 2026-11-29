import pascalTriangle from '../pascalTriangle';

describe('pascalTriangle', () => {
  it('should return the smallest valid line', () => {
    expect(pascalTriangle(0)).toEqual([1]);
  });

  it('should calculate coefficients for an ordinary line number', () => {
    expect(pascalTriangle(5)).toEqual([1, 5, 10, 10, 5, 1]);
  });
});
