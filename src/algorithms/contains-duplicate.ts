/**
 * 给你一个整数数组 nums，判断里面是否有重复元素：
 * - 如果有任意数字出现至少 2 次，返回 true
 * - 如果所有数字都只出现 1 次，返回 false
 *
 * 例如：
 * containsDuplicate([1, 2, 3, 1]) // true
 * containsDuplicate([1, 2, 3, 4]) // false
 */
export function containsDuplicate(nums: number[]): boolean {
  const set = new Set(nums);
  return set.size !== nums.length;
}
