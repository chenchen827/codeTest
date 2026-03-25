/**
 * 给定一个整数 n（通常从 1 开始），要求返回一个字符串数组，对应 1 到 n 的每个数字：
 * 如果数字能被 3 整除 → 输出 "Fizz"
 * 如果数字能被 5 整除 → 输出 "Buzz"
 * 如果数字能同时被 3 和 5 整除 → 输出 "FizzBuzz"
 * 否则 → 输出该数字本身的字符串形式
 */
export function fizzBuzz(number: number): string[] {
  const result: string[] = [];

  for (let n = 1; n <= number; n++) {
    if (n % 3 === 0 && n % 5 === 0) {
      result.push("FizzBuzz");
    } else if (n % 3 === 0) {
      result.push("Fizz");
    } else if (n % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(n.toString());
    }
  }

  return result;
}
