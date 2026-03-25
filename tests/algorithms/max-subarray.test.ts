import { describe, expect, it } from 'vitest'

import { maxSubarray } from '../../src/algorithms/max-subarray'

describe('maxSubarray', () => {
  it('returns the best sum for mixed numbers', () => {
    expect(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6)
  })

  it('returns the least negative number when all values are negative', () => {
    expect(maxSubarray([-5, -2, -8])).toBe(-2)
  })

  it('works with a single-item array', () => {
    expect(maxSubarray([7])).toBe(7)
  })
})
