import { bench, describe } from 'vitest'
import { hourglassSum } from '../src/scripts/2DArrayDS.js'
import { hourglassSum as improveHourglassSum } from '../src/scripts/improve2DArrayDS.js'
import { maxHourgalssSumArray } from './2DArrayDS.spec.js'

describe('hourglassSum', () => {
  bench('Hourglass sum', () => {
    hourglassSum(maxHourgalssSumArray)
  })

  bench('Improved hourglass sum', () => {
    improveHourglassSum(maxHourgalssSumArray)
  })
})
