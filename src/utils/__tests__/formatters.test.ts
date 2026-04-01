import { describe, it, expect } from 'vitest'
import { formatDate, formatDateTime, formatPhone } from '../formatters'

describe('formatDate', () => {
  it('formats ISO date string to dd/mm/yyyy', () => {
    expect(formatDate('2000-01-15T00:00:00.000Z')).toBe('15/01/2000')
  })

  it('formats date-only string', () => {
    expect(formatDate('1990-12-25T00:00:00.000Z')).toBe('25/12/1990')
  })

  it('pads single-digit day and month', () => {
    expect(formatDate('2005-03-05T00:00:00.000Z')).toBe('05/03/2005')
  })
})

describe('formatDateTime', () => {
  it('formats ISO datetime to dd/mm/yyyy hh:mm', () => {
    expect(formatDateTime('2026-04-01T10:30:00.000Z')).toBe('01/04/2026 10:30')
  })

  it('pads single-digit values', () => {
    expect(formatDateTime('2005-03-05T08:05:00.000Z')).toBe('05/03/2005 08:05')
  })

  it('formats midnight correctly', () => {
    expect(formatDateTime('2000-01-15T00:00:00.000Z')).toBe('15/01/2000 00:00')
  })

  it('formats end-of-day time', () => {
    expect(formatDateTime('2026-12-31T23:59:00.000Z')).toBe('31/12/2026 23:59')
  })
})

describe('formatPhone', () => {
  it('formats 11-digit mobile phone', () => {
    expect(formatPhone('11987654321')).toBe('(11) 98765-4321')
  })

  it('formats 10-digit landline phone', () => {
    expect(formatPhone('1134567890')).toBe('(11) 3456-7890')
  })

  it('returns original string for unexpected length', () => {
    expect(formatPhone('12345')).toBe('12345')
  })

  it('strips non-digits before formatting', () => {
    expect(formatPhone('(11) 98765-4321')).toBe('(11) 98765-4321')
  })
})
