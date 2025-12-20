import { test, expect } from 'bun:test'
import { parseCmd } from './cmdparser'

test('positional arguments should match the requisite', () => {
  const result = parseCmd('abc def ghi-jkl', {
    positionals: 3
  })

  expect(result).toEqual({
    positionals: ['abc', 'def', 'ghi-jkl'],
    optionals: {},
  })

  expect(parseCmd(
    'abc def', {
      positionals: 3
    }
  )).toEqual({
    positionals: ['abc', 'def'],
    optionals: {},
  })

  expect(parseCmd(
    'abc def -ghi-jkl', {
      positionals: 3
    }
  )).toEqual({
    positionals: ['abc', 'def'],
    optionals: {},
  })

  expect(parseCmd(
    'abc def ghi jklm abcdef', {
      positionals: 3
    }
  )).toEqual({
    positionals: ['abc', 'def', 'ghi'],
    optionals: {},
  })
})

test('optional arguments should match the requisite', () => {
  const result1 = parseCmd('-string hello -number 67 -explicit-boolean false -implicit-boolean', {
    optionals: {
      string: 'string',
      number: 'number',
      'explicit-boolean': 'boolean',
      'implicit-boolean': 'boolean',
    }
  })

  expect(result1).toEqual({
    positionals: [],
    optionals: {
      string: 'hello',
      number: 67,
      'explicit-boolean': false,
      'implicit-boolean': true,
    },
  })
})

test('positional and optional arguments should match the requisite', () => {
  const result = parseCmd('po-si tio nal excessive-data -string hello -number 67 -explicit-boolean false -implicit-boolean -excessive data', {
    positionals: 3,
    optionals: {
      string: 'string',
      number: 'number',
      'explicit-boolean': 'boolean',
      'implicit-boolean': 'boolean',
    }
  })

  expect(result).toEqual({
    positionals: ['po-si', 'tio', 'nal'],
    optionals: {
      string: 'hello',
      number: 67,
      'explicit-boolean': false,
      'implicit-boolean': true,
    },
  })
})
