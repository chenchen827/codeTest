import { describe, expect, it } from 'vitest'

import { binarySearch } from '../../src/algorithms/binary-search'

describe('binarySearch', () => {
  it('returns the index when the target exists', () => {
    expect(binarySearch([1, 3, 5, 7, 9], 7)).toBe(3)
  })

  it('returns -1 when the target does not exist', () => {
    expect(binarySearch([1, 3, 5, 7, 9], 4)).toBe(-1)
  })

  it('works with a single-item array', () => {
    expect(binarySearch([8], 8)).toBe(0)
  })
})
