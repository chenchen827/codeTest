import { describe, expect, it } from 'vitest'

import { validAnagram } from '../../src/algorithms/valid-anagram'

describe('validAnagram', () => {
  it('returns true for matching anagrams', () => {
    expect(validAnagram('listen', 'silent')).toBe(true)
  })

  it('returns false when the letters differ', () => {
    expect(validAnagram('rat', 'car')).toBe(false)
  })

  it('returns false when the lengths differ', () => {
    expect(validAnagram('note', 'tonee')).toBe(false)
  })
})
