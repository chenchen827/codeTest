export function mergeSortedArrays(first: number[], second: number[]): number[] {
  const merged: number[] = []
  let firstIndex = 0
  let secondIndex = 0

  while (firstIndex < first.length && secondIndex < second.length) {
    if (first[firstIndex] <= second[secondIndex]) {
      merged.push(first[firstIndex])
      firstIndex += 1
    } else {
      merged.push(second[secondIndex])
      secondIndex += 1
    }
  }

  while (firstIndex < first.length) {
    merged.push(first[firstIndex])
    firstIndex += 1
  }

  while (secondIndex < second.length) {
    merged.push(second[secondIndex])
    secondIndex += 1
  }

  return merged
}
