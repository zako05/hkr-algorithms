/**
 * Calculates the maximum hourglass sum in a 6x6 2D array.
 *
 * @param {number[][]} arr - A 6x6 2D array of numbers.
 * @returns {number|null} - The maximum hourglass sum, or null if the input is invalid.
 */
export function hourglassSum(arr) {
  if (!is6x6Array(arr)) {
    console.error('Error: Input is not a 6x6 array.')
    return null
  }

  let maxSum = -Infinity // Initialize with negative infinity to handle negative numbers

  for (let i = 0; i <= 3; i++) {
    for (let j = 0; j <= 3; j++) {
      const currentSum =
        arr[i][j] + arr[i][j + 1] + arr[i][j + 2] +
        arr[i + 1][j + 1] +
        arr[i + 2][j] + arr[i + 2][j + 1] + arr[i + 2][j + 2];

      maxSum = Math.max(maxSum, currentSum)
    }
  }

  return maxSum
}

/**
 * Checks if a given array is a 6x6 2D array.
 *
 * @param {any[][]} array - The array to check.
 * @returns {boolean} - True if the array is a 6x6 2D array, false otherwise.
 */
export function is6x6Array(array) {
  if (!Array.isArray(array) || array.length !== 6) {
    return false
  }

  for (const row of array) {
    if (!Array.isArray(row) || row.length !== 6) {
      return false
    }
  }

  return true
}
