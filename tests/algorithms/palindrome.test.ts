import { describe, expect, it } from 'vitest'

import { isPalindrome } from '../../src/algorithms/palindrome'

describe('isPalindrome', () => {
  it('returns true for a palindrome word', () => {
    expect(isPalindrome('level')).toBe(true)
  })

  it('returns false for a non-palindrome word', () => {
    expect(isPalindrome('hello')).toBe(false)
  })

  it('treats an empty string as a palindrome', () => {
    expect(isPalindrome('')).toBe(true)
  })
})
