/*
 * XOR | a ^ b
 * ----|------
 * 1 0 | 1
 * 0 1 | 1
 * 1 1 | 0
 * 0 0 | 0
 *
 * Operator returns a number or BigInt
 * whose binary representation has a 1 in each bit position
 * for which the corresponding bits of either but not both operands are 1.
 *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_XOR
*/
export function dynamicArray(n, queries) {
  let lastAnswer = 0
  let answers = []
  let arr = Array.from({ length: n }, () => [])

  for (const query of queries) {
    const idx = (lastAnswer ^ query[1]) % n

    if (query[0] === 1) {
      arr[idx].push(query[2])
    } else {
      lastAnswer = arr[idx][query[2] % arr[idx].length]
      answers.push(lastAnswer)
    }
  }

  return answers
}
