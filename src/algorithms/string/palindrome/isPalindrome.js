/**
 * @param {string} string
 * @return {boolean}
 */

export default function isPalindrome(string) {
  let left = 0;
  let right = string.length - 1;

  while (left < right) {
    // Move to the start of the rightmost code point if it spans a surrogate pair.
    if (string.codePointAt(right - 1) > 0xffff) {
      right -= 1;
    }

    const leftCodePoint = string.codePointAt(left);
    if (leftCodePoint !== string.codePointAt(right)) {
      return false;
    }
    left += leftCodePoint > 0xffff ? 2 : 1;
    right -= 1;
  }

  return true;
}
