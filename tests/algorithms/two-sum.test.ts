import { describe, expect, it } from 'vitest'

import { twoSum } from '../../src/algorithms/two-sum'

describe('twoSum', () => {
  it('returns indices for a matching pair', () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1])
  })

  it('works when the answer uses duplicate numbers', () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1])
  })

  it('returns null when no pair matches', () => {
    expect(twoSum([1, 2, 3], 10)).toBeNull()
  })
})
