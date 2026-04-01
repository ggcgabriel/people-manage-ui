import { describe, it, expect } from 'vitest'
import { rules } from '../usePersonForm'

describe('usePersonForm rules', () => {
  describe('fullName', () => {
    it('rejects empty name', () => {
      expect(rules.fullName[0]('')).toBe('Nome completo é obrigatório')
    })

    it('rejects whitespace-only name', () => {
      expect(rules.fullName[0]('   ')).toBe('Nome completo é obrigatório')
    })

    it('accepts valid name', () => {
      expect(rules.fullName[0]('João da Silva')).toBe(true)
    })
  })

  describe('email', () => {
    it('rejects empty email', () => {
      expect(rules.email[0]('')).toBe('E-mail é obrigatório')
    })

    it('rejects invalid email format', () => {
      expect(rules.email[1]('not-an-email')).toBe('E-mail inválido')
    })

    it('accepts valid email', () => {
      expect(rules.email[0]('test@example.com')).toBe(true)
      expect(rules.email[1]('test@example.com')).toBe(true)
    })
  })

  describe('cpf', () => {
    it('rejects empty CPF', () => {
      expect(rules.cpf[0]('')).toBe('CPF é obrigatório')
    })

    it('rejects invalid CPF', () => {
      expect(rules.cpf[1]('12345678900')).toBe('CPF inválido')
    })

    it('accepts valid CPF (digits only)', () => {
      expect(rules.cpf[1]('52998224725')).toBe(true)
    })

    it('accepts valid CPF (formatted)', () => {
      expect(rules.cpf[1]('529.982.247-25')).toBe(true)
    })
  })

  describe('birthDate', () => {
    it('rejects empty date', () => {
      expect(rules.birthDate[0]('')).toBe('Data de nascimento é obrigatória')
    })

    it('accepts valid date', () => {
      expect(rules.birthDate[0]('2000-01-15')).toBe(true)
    })
  })

  describe('phone', () => {
    it('rejects empty phone', () => {
      expect(rules.phone[0]('')).toBe('Telefone é obrigatório')
    })

    it('rejects invalid phone format', () => {
      expect(rules.phone[1]('12345')).toBe('Telefone inválido. Ex: (11) 91234-5678')
    })

    it('accepts valid phone with parentheses', () => {
      expect(rules.phone[1]('(11) 91234-5678')).toBe(true)
    })

    it('accepts valid phone without formatting', () => {
      expect(rules.phone[1]('11912345678')).toBe(true)
    })
  })
})
