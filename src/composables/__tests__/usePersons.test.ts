import { describe, it, expect } from 'vitest'
import { getChangedFields } from '../usePersons'
import type { Person, PersonFormData } from '../../types/person'

const basePerson: Person = {
  id: '1',
  fullName: 'João da Silva',
  email: 'joao@email.com',
  cpf: '52998224725',
  birthDate: '2000-01-15T00:00:00.000Z',
  phone: '(11) 98765-4321',
  isActive: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

describe('getChangedFields', () => {
  it('returns null when nothing changed', () => {
    const form: PersonFormData = {
      fullName: 'João da Silva',
      email: 'joao@email.com',
      cpf: '52998224725',
      birthDate: '2000-01-15',
      phone: '(11) 98765-4321',
    }
    expect(getChangedFields(basePerson, form)).toBeNull()
  })

  it('detects fullName change', () => {
    const form: PersonFormData = {
      fullName: 'João Atualizado',
      email: 'joao@email.com',
      cpf: '52998224725',
      birthDate: '2000-01-15',
      phone: '(11) 98765-4321',
    }
    expect(getChangedFields(basePerson, form)).toEqual({ fullName: 'João Atualizado' })
  })

  it('detects email change', () => {
    const form: PersonFormData = {
      fullName: 'João da Silva',
      email: 'novo@email.com',
      cpf: '52998224725',
      birthDate: '2000-01-15',
      phone: '(11) 98765-4321',
    }
    expect(getChangedFields(basePerson, form)).toEqual({ email: 'novo@email.com' })
  })

  it('detects cpf change', () => {
    const form: PersonFormData = {
      fullName: 'João da Silva',
      email: 'joao@email.com',
      cpf: '12345678909',
      birthDate: '2000-01-15',
      phone: '(11) 98765-4321',
    }
    expect(getChangedFields(basePerson, form)).toEqual({ cpf: '12345678909' })
  })

  it('detects birthDate change (compares substring)', () => {
    const form: PersonFormData = {
      fullName: 'João da Silva',
      email: 'joao@email.com',
      cpf: '52998224725',
      birthDate: '1995-06-20',
      phone: '(11) 98765-4321',
    }
    expect(getChangedFields(basePerson, form)).toEqual({ birthDate: '1995-06-20' })
  })

  it('detects phone change', () => {
    const form: PersonFormData = {
      fullName: 'João da Silva',
      email: 'joao@email.com',
      cpf: '52998224725',
      birthDate: '2000-01-15',
      phone: '(21) 91234-5678',
    }
    expect(getChangedFields(basePerson, form)).toEqual({ phone: '(21) 91234-5678' })
  })

  it('detects multiple changes at once', () => {
    const form: PersonFormData = {
      fullName: 'Maria Souza',
      email: 'maria@email.com',
      cpf: '52998224725',
      birthDate: '2000-01-15',
      phone: '(21) 91234-5678',
    }
    expect(getChangedFields(basePerson, form)).toEqual({
      fullName: 'Maria Souza',
      email: 'maria@email.com',
      phone: '(21) 91234-5678',
    })
  })
})
