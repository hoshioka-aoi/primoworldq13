import { merge } from "../src/merge";

describe("merge(collection1 asc, collection2 desc, collection3 asc)", () => {
  it("merges three typical collections", () => {
    expect(merge([1, 4, 7], [9, 6, 3, 0], [2, 5, 8])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
  });

  it("returns an empty array when all inputs are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("handles one non-empty collection (each position)", () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
    expect(merge([], [3, 2, 1], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [1, 2, 3])).toEqual([1, 2, 3]);
  });

  it("handles two non-empty collections", () => {
    expect(merge([1, 5], [6, 2], [])).toEqual([1, 2, 5, 6]);
    expect(merge([], [6, 2], [1, 5])).toEqual([1, 2, 5, 6]);
    expect(merge([2, 6], [], [1, 5])).toEqual([1, 2, 5, 6]);
  });

  it("keeps duplicates, within and across collections", () => {
    expect(merge([1, 1, 3], [3, 1, 1], [1, 3, 3])).toEqual([
      1, 1, 1, 1, 1, 3, 3, 3, 3,
    ]);
  });

  it("handles collections of very different lengths", () => {
    expect(merge([5], [100, 90, 80, 70, 60, 50, 0], [1, 2, 3, 4])).toEqual([
      0, 1, 2, 3, 4, 5, 50, 60, 70, 80, 90, 100,
    ]);
  });

  it("handles non-overlapping ranges", () => {
    expect(merge([1, 2], [30, 20], [10, 11])).toEqual([1, 2, 10, 11, 20, 30]);
    expect(merge([20, 21], [3, 2], [10, 11])).toEqual([2, 3, 10, 11, 20, 21]);
  });

  it("handles single-element collections", () => {
    expect(merge([3], [1], [2])).toEqual([1, 2, 3]);
  });

  it("works with negative numbers too", () => {
    expect(merge([-5, 0, 5], [4, -1, -9], [-3, 3])).toEqual([
      -9, -5, -3, -1, 0, 3, 4, 5,
    ]);
  });

  it("does not mutate the input arrays", () => {
    const a = [1, 4];
    const b = [9, 2];
    const c = [3, 5];
    merge(a, b, c);
    expect(a).toEqual([1, 4]);
    expect(b).toEqual([9, 2]);
    expect(c).toEqual([3, 5]);
  });

});
