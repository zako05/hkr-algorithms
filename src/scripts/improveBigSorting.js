export function bigSorting(unsorted) {
  const sorted = unsorted.sort(compare)

  return sorted
}

export function compare(a, b) {
  /*
   * If the lengths differ,
   * we can immediately determine the order without any further character-by-character comparisons.
  */
  if (a.length !== b.length) {
    return a.length - b.length
  }

  /*
   * This is significantly faster because parseInt involves parsing the entire string into a number,
   * which is computationally expensive.
   * By comparing characters directly (using a[i] - b[i]),
   * we leverage the fact that JavaScript compares character codes,
   * which effectively gives us the numerical order of the digits.
  */
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return a[i] - b[i] // Directly compare character codes
    }
  }

  return 0; // Strings are equal
}
