export function bigSorting(unsorted) {
  const sorted = unsorted.sort(compare)

  return sorted //sorted in numerical order
}

export function compare(a, b) {
  /*
   * It calculates the difference between the lengths of the two strings.
   * If 'a' is shorter than 'b', the result will be a negative number.
   * If 'a' is longer than 'b', the result will be a positive number.
   * If the lengths are equal (which shouldn't happen here, as it's already been checked), the result will be 0.
   * Negative values place 'a' before 'b', and positive values place 'b' before 'a'.
   */
  if (a.length === b.length) {
    return parseInt(a, 10) - parseInt(b, 10)
  } else {
    return a.length - b.length
  }
}
