import { bench, describe } from 'vitest'
import { bigSorting } from '../src/scripts/bigSorting'
import {
  bigSorting as improveBigSorting,
} from '../src/scripts/improveBigSorting'
import { unsortedArray2 } from './bigSorting.spec'

describe('bigSorting', () => {
  bench('Big Sorting', () => {
    bigSorting(unsortedArray2)
  })

  bench('Improve Big Sorting', () => {
    improveBigSorting(unsortedArray2)
  })
})
