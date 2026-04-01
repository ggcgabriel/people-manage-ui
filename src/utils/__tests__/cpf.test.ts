import { describe, it, expect } from 'vitest'
import { isValidCpf, sanitizeCpf, formatCpf } from '../cpf'

describe('sanitizeCpf', () => {
  it('removes dots and dash', () => {
    expect(sanitizeCpf('123.456.789-09')).toBe('12345678909')
  })

  it('returns digits-only string unchanged', () => {
    expect(sanitizeCpf('12345678909')).toBe('12345678909')
  })

  it('removes all non-digit characters', () => {
    expect(sanitizeCpf('1a2b3c4d5e6f7g8h9i0j9')).toBe('12345678909')
  })
})

describe('isValidCpf', () => {
  it('accepts a valid CPF (digits only)', () => {
    expect(isValidCpf('52998224725')).toBe(true)
  })

  it('accepts another valid CPF', () => {
    expect(isValidCpf('12345678909')).toBe(true)
  })

  it('rejects CPF with wrong check digits', () => {
    expect(isValidCpf('12345678900')).toBe(false)
  })

  it('rejects all-same-digit CPFs', () => {
    for (let d = 0; d <= 9; d++) {
      expect(isValidCpf(String(d).repeat(11))).toBe(false)
    }
  })

  it('rejects CPF with wrong length', () => {
    expect(isValidCpf('123456789')).toBe(false)
    expect(isValidCpf('123456789012')).toBe(false)
    expect(isValidCpf('')).toBe(false)
  })

  it('works with formatted input after sanitization', () => {
    expect(isValidCpf(sanitizeCpf('529.982.247-25'))).toBe(true)
    expect(isValidCpf(sanitizeCpf('123.456.789-00'))).toBe(false)
  })
})

describe('formatCpf', () => {
  it('formats 11 digits correctly', () => {
    expect(formatCpf('12345678909')).toBe('123.456.789-09')
  })

  it('handles already-sanitized input', () => {
    expect(formatCpf('52998224725')).toBe('529.982.247-25')
  })
})
