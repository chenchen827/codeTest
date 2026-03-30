/**
 * 给定一个整数数组 nums 和一个目标值 target，要求在数组中找出两个数：
 * - 这两个数的和等于 target
 * - 返回它们的下标
 * - 如果不存在这样的两个数，返回 null
 *
 * 例如：
 * twoSum([2, 7, 11, 15], 9) // [0, 1]
 * twoSum([1, 2, 3], 7) // null
 */
export function twoSum(
  nums: number[],
  target: number,
): [number, number] | null {
  // <值,下标>
  const map = new Map<number, number>();

  for (let index = 0; index < nums.length; index++) {
    const value = nums[index];
    const match = target - value;
    const matchIndex = map.get(match);

    if (matchIndex !== void 0) {
      return [matchIndex, index];
    } else {
      map.set(value, index);
    }
  }

  return null;
}
