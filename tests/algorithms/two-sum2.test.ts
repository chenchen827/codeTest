import { describe, expect, it } from "vitest";

import { twoSum2 } from "../../src/algorithms/two-sum2";

describe("twoSum", () => {
  it("returns indices for a matching pair", () => {
    expect(twoSum2([1, 2, 3, 4, 4, 9, 56, 90], 8)).toEqual([4, 5]);
  });

  it("works when the answer uses duplicate numbers", () => {
    expect(twoSum2([2, 7, 11, 15], 9)).toEqual([1, 2]);
  });

  it("returns null when no pair matches", () => {
    expect(twoSum2([1, 2, 3], 10)).toBeNull();
  });
});
