import { describe, expect, it } from 'vitest'
import { calculateFine } from './fine-calculator.js'

describe('calculateFine', () => {
  const due = new Date('2026-12-01T00:00:00.000Z')
  it('returns zero for an on-time return', () => {
    expect(calculateFine(due, new Date('2026-12-01T23:59:00.000Z'), 2)).toBe(0)
  })
  it('calculates a fine for a late return', () => {
    expect(calculateFine(due, new Date('2026-12-03T00:00:00.000Z'), 2)).toBe(4)
  })
})
