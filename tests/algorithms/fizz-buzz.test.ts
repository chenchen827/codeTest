import { describe, expect, it } from 'vitest'

import { fizzBuzz } from '../../src/algorithms/fizz-buzz'

describe('fizzBuzz', () => {
  it('returns the expected sequence up to 5', () => {
    expect(fizzBuzz(5)).toEqual(['1', '2', 'Fizz', '4', 'Buzz'])
  })

  it('includes FizzBuzz for numbers divisible by both 3 and 5', () => {
    expect(fizzBuzz(15)[14]).toBe('FizzBuzz')
  })

  it('returns an empty array when n is 0', () => {
    expect(fizzBuzz(0)).toEqual([])
  })
})
