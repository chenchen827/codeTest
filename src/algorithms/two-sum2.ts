/**
 * 题目：Two Sum II（输入有序）
 *
 * 给定一个按升序排列的整数数组 nums 和一个整数 target，找出两个数使它们的和等于 target。
 *
 * 要求：
 * - 返回这两个数的下标（从 1 开始计数），形式为 [index1, index2]，并且 index1 < index2
 * - 尽量使用 O(1) 额外空间（提示：用双指针，不用 Map）
 * - 如果不存在这样的两个数，返回 null（更通用的版本）
 *
 * 例 1：
 * twoSum2([2, 7, 11, 15], 9) // [1, 2]
 *
 * 例 2：
 * twoSum2([1, 2, 3, 4, 4, 9, 56, 90], 8) // [4, 5]
 */
export const twoSum2 = (
  nums: number[],
  target: number,
): [number, number] | null => {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const sum = nums[left] + nums[right];

    if (sum === target) {
      return [left + 1, right + 1];
    }

    if (sum < target) {
      left += 1;
    } else {
      right -= 1;
    }
  }

  return null;
};
