import { bench, describe } from 'vitest'
import { anagramCounter } from '../src/scripts/anagramCounter.js'
import { improveAnagramCounter } from '../src/scripts/improveAnagramCounter.js'

/*
 * Vitest benchmark output explanation:
 * name: The name of each benchmark test.
 * hz: Operations per second. Higher hz means the function is faster.
 * min / max / mean: Execution times in milliseconds (lower mean is faster).
 * p75, p99, p995, p999: Percentiles showing execution time distribution and outliers.
 * rme: Relative margin of error (lower rme = more reliable results).
 * samples: Number of times the function was run in the benchmark.
 */

function generateLargeArray(size) {
  const chars = 'abcdefghijklmnopqrstuvwxyz'
  const result = []
  for (let i = 0; i < size; i++) {
    let word = ''
    for (let j = 0; j < 5; j++) {
      word += chars[Math.floor(Math.random() * chars.length)]
    }
    result.push(word)
  }
  return result
}

describe('anagram', () => {
  const dictionary = generateLargeArray(10000)
  const query = generateLargeArray(1000)

  bench('anagram count', () => {
    anagramCounter(dictionary, query)
  })

  bench('improve anagram count', () => {
    improveAnagramCounter(dictionary, query)
  })
})
