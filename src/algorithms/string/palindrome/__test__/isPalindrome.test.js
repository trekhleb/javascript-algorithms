import isPalindrome from '../isPalindrome';

describe('palindromeCheck', () => {
  it('should compare whole Unicode code points', () => {
    expect(isPalindrome('😀')).toBe(true);
    expect(isPalindrome('a😀a')).toBe(true);
    expect(isPalindrome('𐌵ab ba𐌵')).toBe(true);
    expect(isPalindrome('😀a😁')).toBe(false);
  });

  it('should return whether or not the string is a palindrome', () => {
    expect(isPalindrome('a')).toBe(true);
    expect(isPalindrome('pop')).toBe(true);
    expect(isPalindrome('deed')).toBe(true);
    expect(isPalindrome('kayak')).toBe(true);
    expect(isPalindrome('racecar')).toBe(true);

    expect(isPalindrome('rad')).toBe(false);
    expect(isPalindrome('dodo')).toBe(false);
    expect(isPalindrome('polo')).toBe(false);
  });
});
