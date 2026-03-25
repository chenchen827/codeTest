export function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>()

  for (let index = 0; index < nums.length; index += 1) {
    const value = nums[index]
    const complement = target - value
    const matchIndex = seen.get(complement)

    if (matchIndex !== undefined) {
      return [matchIndex, index]
    }

    seen.set(value, index)
  }

  return null
}
