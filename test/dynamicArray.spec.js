import { test, expect } from "vitest"
import { dynamicArray } from "../src/scripts/dynamicArray"

const n = 2 // n empty arrays
const array = [
  [1,0,5],
  [1,1,7],
  [1,0,3],
  [2,1,0],
  [2,1,1]
]
const answer = [7,3]

test('Dynamic 2D array succeede', () => {
  expect(dynamicArray(n, array)).toEqual(answer)
})
