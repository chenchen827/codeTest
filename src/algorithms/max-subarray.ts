export function maxSubarray(nums: number[]): number {
  let currentMax = nums[0]
  let bestMax = nums[0]

  for (let index = 1; index < nums.length; index += 1) {
    currentMax = Math.max(nums[index], currentMax + nums[index])
    bestMax = Math.max(bestMax, currentMax)
  }

  return bestMax
}
