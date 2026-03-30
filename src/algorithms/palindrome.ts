/**
 * 给定一个字符串 text，判断它是否是回文串：
 * - 如果从左往右读和从右往左读完全相同，返回 true
 * - 否则返回 false
 *
 * 例如：
 * isPalindrome("level") // true
 * isPalindrome("hello") // false
 */
export function isPalindrome(text: string): boolean {
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    if (text[left] !== text[right]) return false;

    left++;
    right--;
  }

  return true;
}
