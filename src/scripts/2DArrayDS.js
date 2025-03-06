/*
 * The function is expected to return an INTEGER.
 * The function accepts 2D_INTEGER_ARRAY arr as parameter.
 */
export function hourglassSum(arr) {
  if (!is6x6Array(arr)){
    console.log('It isn\'t 6x6 array!')

    return
  } else {
    console.log('Array: ', arr)
  }

  let sum = []
  for (let i=0; i<3; i++) {

    for (let j=0; j<3; j++) {
      sum.push(
        (arr[i][j] + arr[i][j+1] + arr[i][j+2]) +
        (arr[i+1][j+1]) +
        (arr[i+2][j] + arr[i+2][j+1] + arr[i+2][j+2])
      )
    }
  }

  return Math.max(...sum)
}

export function is6x6Array(array) {
  if (!Array.isArray(array) || array.length !== 6) {
    return false
  }
  for(let row of array) {
    if (!Array.isArray(row) || row.length !== 6) {
      return false
    }
  }

  return true
}

/*
 * The hourglass sums are:
 *  -63, -34, -9, 12,
 *  -10,   0, 28, 23,
 *  -27, -11, -2, 10,
 *    9,  17, 25, 18
 *
 *  highest sum = 28
 */
// const hrArray = [
//   [-9,-9,-9,1,1,1],
//   [0,-9,0,4,3,2],
//   [-9,-9,-9,1,2,3],
//   [0,0,8,6,6,0],
//   [0,0,0,-2,0,0],
//   [0,0,1,2,4,0],
// ]

const array = [
[-1,-1,0,-9,-2,-2],
[-2,-1,-6,-8,-2,-5],
[-1,-1,-1,-2,-3,-4],
[-1,-9,-2,-4,-4,-5],
[-7,-3,-3,-2,-9,-9],
[-1,-3,-1,-2,-4,-5]
]

hourglassSum(array)
