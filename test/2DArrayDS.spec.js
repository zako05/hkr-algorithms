import { expect, test } from 'vitest'
import {
  is6x6Array,
  hourglassSum,
} from '../src/scripts/2DArrayDS.js'
import { hourglassSum as improveHourglassSum } from '../src/scripts/improve2DArrayDS.js'

const isNotHourglassArray = [
  [1,2,3],
  [4,5,6],
  [7,8,9],
]

export const maxHourgalssSumArray = [
  [-9,-9,-9,1,1,1],
  [0,-9,0,4,3,2],
  [-9,-9,-9,1,2,3],
  [0,0,8,6,6,0],
  [0,0,0,-2,0,0],
  [0,0,1,2,4,0],
]

const anotherMaxHourgalssSumArray = [
  [-1,-1,0,-9,-2,-2],
  [-2,-1,-6,-8,-2,-5],
  [-1,-1,-1,-2,-3,-4],
  [-1,-9,-2,-4,-4,-5],
  [-7,-3,-3,-2,-9,-9],
  [-1,-3,-1,-2,-4,-5]
]

test('Given 6x6 2D maxHourgalssSumArray', () => {
  expect(is6x6Array(maxHourgalssSumArray)).toBe(true)
})

test('Given 6x6 2D anotherMaxHourgalssSumArray', () => {
  expect(is6x6Array(anotherMaxHourgalssSumArray)).toBe(true)
})

test('Is not 6x6 2D hourglass array', () => {
  expect(is6x6Array(isNotHourglassArray)).toBe(false)
})

test('Hourglass sum is 28', () => {
  expect(hourglassSum(maxHourgalssSumArray)).toEqual(28)
})

test('Hourglass sum is -6', () => {
  expect(hourglassSum(anotherMaxHourgalssSumArray)).toEqual(-6)
})

test('Improve hourglass sum is 28', () => {
  expect(hourglassSum(maxHourgalssSumArray)).toEqual(28)
})

test('Improve hourglass sum is -6', () => {
  expect(improveHourglassSum(anotherMaxHourgalssSumArray)).toEqual(-6)
})
