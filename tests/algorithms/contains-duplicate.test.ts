import { describe, expect, it } from 'vitest'

import { containsDuplicate } from '../../src/algorithms/contains-duplicate'

describe('containsDuplicate', () => {
  it('returns true when duplicates exist', () => {
    expect(containsDuplicate([1, 2, 3, 1])).toBe(true)
  })

  it('returns false when all values are unique', () => {
    expect(containsDuplicate([1, 2, 3, 4])).toBe(false)
  })

  it('returns false for a single-item array', () => {
    expect(containsDuplicate([9])).toBe(false)
  })
})
