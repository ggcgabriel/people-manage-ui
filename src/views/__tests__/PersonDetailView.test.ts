import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import { createRouter, createWebHistory } from 'vue-router'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import PersonDetailView from '../PersonDetailView.vue'
import type { Person } from '../../types/person'

const vuetify = createVuetify({ components, directives })

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: { template: '<div />' } },
    { path: '/people/:id', name: 'person-detail', component: PersonDetailView, props: true },
  ],
})

const samplePerson: Person = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  fullName: 'Maria Souza',
  email: 'maria@email.com',
  cpf: '52998224725',
  birthDate: '2000-01-15T00:00:00.000Z',
  phone: '11987654321',
  isActive: true,
  createdAt: '2026-04-01T10:30:00.000Z',
  updatedAt: '2026-04-01T14:45:00.000Z',
}

vi.mock('../../services/personService', () => ({
  personService: {
    getById: vi.fn().mockResolvedValue(samplePerson),
    toggleStatus: vi.fn().mockResolvedValue({ ...samplePerson, isActive: false }),
    update: vi.fn().mockResolvedValue(samplePerson),
  },
}))

function mountView() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return mount(PersonDetailView, {
    props: { id: samplePerson.id },
    global: {
      plugins: [vuetify, router, [VueQueryPlugin, { queryClient }]],
      provide: {
        [Symbol.for('snackbar')]: {
          snackbar: { show: false, message: '', color: '' },
          showSuccess: vi.fn(),
          showError: vi.fn(),
        },
      },
    },
    attachTo: document.body,
  })
}

describe('PersonDetailView', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders person details after loading', async () => {
    const wrapper = mountView()
    await flushPromises()

    const text = document.body.textContent ?? ''
    expect(text).toContain('Maria Souza')
    expect(text).toContain('maria@email.com')
    expect(text).toContain('529.982.247-25')
    expect(text).toContain('15/01/2000')
    expect(text).toContain('Ativo')
    wrapper.unmount()
  })

  it('shows formatted datetime for createdAt and updatedAt', async () => {
    const wrapper = mountView()
    await flushPromises()

    const text = document.body.textContent ?? ''
    expect(text).toContain('01/04/2026 10:30')
    expect(text).toContain('01/04/2026 14:45')
    wrapper.unmount()
  })

  it('renders page title', async () => {
    const wrapper = mountView()
    await flushPromises()

    const text = document.body.textContent ?? ''
    expect(text).toContain('Detalhes da Pessoa')
    wrapper.unmount()
  })

  it('renders back button', async () => {
    const wrapper = mountView()
    await flushPromises()

    const text = document.body.textContent ?? ''
    expect(text).toContain('Voltar à listagem')
    wrapper.unmount()
  })

  it('renders edit and toggle action buttons', async () => {
    const wrapper = mountView()
    await flushPromises()

    const editBtn = document.querySelector('[aria-label="Editar pessoa"]')
    const toggleBtn = document.querySelector('[aria-label="Desativar pessoa"]')
    expect(editBtn).toBeTruthy()
    expect(toggleBtn).toBeTruthy()
    wrapper.unmount()
  })
})
