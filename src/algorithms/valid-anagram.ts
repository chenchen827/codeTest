export function validAnagram(first: string, second: string): boolean {
  if (first.length !== second.length) {
    return false
  }

  const counts = new Map<string, number>()

  for (const char of first) {
    counts.set(char, (counts.get(char) ?? 0) + 1)
  }

  for (const char of second) {
    const count = counts.get(char)

    if (!count) {
      return false
    }

    counts.set(char, count - 1)
  }

  return true
}
