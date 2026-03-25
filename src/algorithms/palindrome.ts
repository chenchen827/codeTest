export function isPalindrome(text: string): boolean {
  let left = 0
  let right = text.length - 1

  while (left < right) {
    if (text[left] !== text[right]) {
      return false
    }

    left += 1
    right -= 1
  }

  return true
}
