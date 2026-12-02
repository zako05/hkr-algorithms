import { expect, test } from 'vitest'
import { sortStringsInArray, anagramCounter } from '../src/scripts/anagramCounter.js'
import { improveAnagramCounter } from '../src/scripts/improveAnagramCounter.js'

const dictionary = ['learn', 'nearl', 'a', 'wealth', 'althwe', 'a', 'thweal']
const query = ['a', 'learn', 'wealth', 'do']

test('anagram counter array should be [2,2,3,0]', () => {
  expect(anagramCounter(dictionary, query))
    .toStrictEqual([2, 2, 3, 0])
})

test('all strings are sorted and return in the array', () => {
  expect(sortStringsInArray(dictionary))
    .toStrictEqual(['aelnr', 'aelnr', 'a', 'aehltw', 'aehltw', 'a', 'aehltw'])
})

test('improve anagram counter', () => {
  expect(improveAnagramCounter(dictionary, query))
    .toStrictEqual([2, 2, 3, 0])
})
