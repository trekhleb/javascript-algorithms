/**
 * Manacher's algorithm finds the longest palindromic substring
 * of a string in linear time.
 *
 * The string is first transformed by inserting a separator between
 * every character (and at both ends), so palindromes of even and odd
 * length are handled by the same code path. For each center in the
 * transformed string we keep the radius of the longest palindrome
 * around it. Radii inside the rightmost palindrome found so far can
 * be seeded from the mirrored center, which is what makes the total
 * number of character comparisons linear.
 *
 * @param {string} string
 * @return {string} the longest palindromic substring (the first one
 *   when several substrings share the maximum length)
 */
export default function manacher(string) {
  if (!string) {
    return '';
  }

  // Transform "abba" into "^#a#b#b#a#$". The sentinels ^ and $ never
  // match each other or a separator, so expansion always stops at
  // the boundaries without explicit index checks.
  const transformed = `^#${string.split('').join('#')}#$`;

  // palindromeRadii[i] is the radius of the longest palindrome
  // centered at transformed[i].
  const palindromeRadii = new Array(transformed.length).fill(0);

  // Center and right boundary of the palindrome that reaches
  // furthest to the right so far.
  let center = 0;
  let rightBoundary = 0;

  for (let i = 1; i < transformed.length - 1; i += 1) {
    // Mirror of i with respect to the current center.
    const mirror = 2 * center - i;

    if (i < rightBoundary) {
      // The palindrome at i is at least as large as the smaller of
      // the mirrored radius and the distance to the right boundary.
      palindromeRadii[i] = Math.min(
        rightBoundary - i,
        palindromeRadii[mirror],
      );
    }

    // Try to expand the palindrome centered at i.
    while (
      transformed[i + palindromeRadii[i] + 1]
      === transformed[i - palindromeRadii[i] - 1]
    ) {
      palindromeRadii[i] += 1;
    }

    // If the palindrome centered at i reaches further right than
    // any previous one, it becomes the new reference palindrome.
    if (i + palindromeRadii[i] > rightBoundary) {
      center = i;
      rightBoundary = i + palindromeRadii[i];
    }
  }

  // Find the largest radius. Its value equals the length of the
  // corresponding palindrome in the original string.
  let maxRadius = 0;
  let maxCenter = 0;
  for (let i = 1; i < palindromeRadii.length - 1; i += 1) {
    if (palindromeRadii[i] > maxRadius) {
      maxRadius = palindromeRadii[i];
      maxCenter = i;
    }
  }

  const startIndex = (maxCenter - maxRadius) / 2;
  return string.substring(startIndex, startIndex + maxRadius);
}
