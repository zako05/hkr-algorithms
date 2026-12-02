import { test, expect } from "vitest";
import { bigSorting } from "../src/scripts/bigSorting";
import {
  bigSorting as improveBigSorting,
} from "../src/scripts/improveBigSorting";

const unsortedArray = ['3','200','150','1']
const sortedArray = ['1','3','150','200']

export const unsortedArray2 =
  ['8','1','2','100','12303479849857341718340192371','3084193741082937','3084193741082938','111','200']
const sortedArray2 = [
  '1',
  '2',
  '8',
  '100',
  '111',
  '200',
  '3084193741082937',
  '3084193741082938',
  '12303479849857341718340192371'
]

test(`Sorted array [${unsortedArray}] to [${sortedArray}]`, () => {
  expect(bigSorting(unsortedArray)).toEqual(sortedArray)
})

test(`Sorted array [${unsortedArray2}] to [${sortedArray2}]`, () => {
  expect(bigSorting(unsortedArray2)).toEqual(sortedArray2)
})

test(`Improve: Sorted array [${unsortedArray}] to [${sortedArray}]`, () => {
  expect(improveBigSorting(unsortedArray)).toEqual(sortedArray)
})
