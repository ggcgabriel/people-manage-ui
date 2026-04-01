import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import { createRouter, createWebHistory } from 'vue-router'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import PersonTable from '../PersonTable.vue'
import type { Person, PaginationMeta, PersonFilters } from '../../types/person'

const vuetify = createVuetify({ components, directives })

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: { template: '<div />' } },
    { path: '/people/:id', name: 'person-detail', component: { template: '<div />' } },
  ],
})

const samplePerson: Person = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  fullName: 'João da Silva',
  email: 'joao@email.com',
  cpf: '52998224725',
  birthDate: '2000-01-15T00:00:00.000Z',
  phone: '11987654321',
  isActive: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

const defaultMeta: PaginationMeta = {
  total: 1,
  page: 1,
  limit: 10,
  totalPages: 1,
}

const defaultFilters: PersonFilters = {
  page: 1,
  limit: 10,
}

function mountTable(props = {}) {
  return mount(PersonTable, {
    props: {
      persons: [samplePerson],
      loading: false,
      meta: defaultMeta,
      filters: defaultFilters,
      ...props,
    },
    global: {
      plugins: [vuetify, router],
    },
    attachTo: document.body,
  })
}

describe('PersonTable', () => {
  it('renders person data in table', () => {
    const wrapper = mountTable()
    const text = document.body.textContent ?? ''
    expect(text).toContain('João da Silva')
    expect(text).toContain('joao@email.com')
    expect(text).toContain('529.982.247-25')
    expect(text).toContain('15/01/2000')
    expect(text).toContain('(11) 98765-4321')
    wrapper.unmount()
  })

  it('shows no-data text when persons is empty', () => {
    const wrapper = mountTable({ persons: [], meta: { ...defaultMeta, total: 0 } })
    const text = document.body.textContent ?? ''
    expect(text).toContain('Nenhuma pessoa cadastrada')
    wrapper.unmount()
  })

  it('shows active status chip', () => {
    const wrapper = mountTable()
    const text = document.body.textContent ?? ''
    expect(text).toContain('Ativo')
    wrapper.unmount()
  })

  it('shows inactive status chip', () => {
    const inactivePerson = { ...samplePerson, isActive: false }
    const wrapper = mountTable({ persons: [inactivePerson] })
    const text = document.body.textContent ?? ''
    expect(text).toContain('Inativo')
    wrapper.unmount()
  })

  it('renders filter inputs', () => {
    const wrapper = mountTable()
    const inputs = document.querySelectorAll('input')
    expect(inputs.length).toBeGreaterThanOrEqual(3)
    wrapper.unmount()
  })

  it('renders filter button', () => {
    const wrapper = mountTable()
    const text = document.body.textContent ?? ''
    expect(text).toContain('Filtrar')
    wrapper.unmount()
  })
})
