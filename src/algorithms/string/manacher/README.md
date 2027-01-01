# Manacher's Algorithm

Manacher's algorithm finds the **longest palindromic substring** of a string in linear time `O(n)`, where `n` is the length of the string. A naive check of every substring takes `O(n^3)` time, and expanding around every center takes `O(n^2)` time in the worst case (for example, for a string of repeated characters).

## How it works

1. Insert a separator character (for example `#`) between every character of the string and at both ends, and add distinct sentinels at the very ends. After this transformation every palindrome, whether its original length was even or odd, has an odd length and a well-defined center. For example, `abba` becomes `^#a#b#b#a#$`.
2. For each center in the transformed string, compute the radius of the longest palindrome around that center by expanding outwards while the characters match.
3. Keep track of the palindrome that reaches furthest to the right. For a new center inside that palindrome, the radius of the mirrored center gives a lower bound, so expansion only needs to check characters beyond what is already known. This reuse is what makes the total number of comparisons linear.
4. The largest radius equals the length of the longest palindromic substring in the original string, and its center gives the substring's position.

## Example

For the string `forgeeksskeegfor` the longest palindromic substring is `geeksskeeg`.

## Complexity

- **Time:** `O(n)`
- **Space:** `O(n)`

## References

- [Wikipedia](https://en.wikipedia.org/wiki/Longest_palindromic_substring#Manacher's_algorithm)
