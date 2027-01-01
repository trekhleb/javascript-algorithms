import manacher from '../manacher';

describe('manacher', () => {
  it('should return an empty string for an empty input', () => {
    expect(manacher('')).toEqual('');
  });

  it('should return the string itself for a single character', () => {
    expect(manacher('a')).toEqual('a');
  });

  it('should find the longest odd-length palindrome', () => {
    expect(manacher('babad')).toEqual('bab');
    expect(manacher('racecar')).toEqual('racecar');
    expect(manacher('forgeeksskeegfor')).toEqual('geeksskeeg');
  });

  it('should find the longest even-length palindrome', () => {
    expect(manacher('cbbd')).toEqual('bb');
    expect(manacher('abba')).toEqual('abba');
    expect(manacher('aabbaa')).toEqual('aabbaa');
  });

  it('should return the first character when there is no longer palindrome', () => {
    expect(manacher('abc')).toEqual('a');
    expect(manacher('abcd')).toEqual('a');
  });

  it('should handle palindromes at the start and at the end', () => {
    expect(manacher('aaab')).toEqual('aaa');
    expect(manacher('baaa')).toEqual('aaa');
  });

  it('should handle strings of repeated characters', () => {
    expect(manacher('aaaa')).toEqual('aaaa');
    expect(manacher('aaaaa')).toEqual('aaaaa');
  });

  it('should handle long strings in linear time', () => {
    const longString = `${'a'.repeat(10000)}b${'a'.repeat(10000)}`;
    expect(manacher(longString)).toEqual(longString);
  });
});
