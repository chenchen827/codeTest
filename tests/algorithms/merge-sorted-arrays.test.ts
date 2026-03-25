import { describe, expect, it } from 'vitest'

import { mergeSortedArrays } from '../../src/algorithms/merge-sorted-arrays'

describe('mergeSortedArrays', () => {
  it('merges two sorted arrays', () => {
    expect(mergeSortedArrays([1, 3, 5], [2, 4, 6])).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('returns the non-empty array when one side is empty', () => {
    expect(mergeSortedArrays([], [1, 2, 3])).toEqual([1, 2, 3])
  })

  it('keeps duplicates in the merged result', () => {
    expect(mergeSortedArrays([1, 2, 2], [2, 3])).toEqual([1, 2, 2, 2, 3])
  })
})
