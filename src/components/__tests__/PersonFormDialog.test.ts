import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import PersonFormDialog from '../PersonFormDialog.vue'

const vuetify = createVuetify({ components, directives })

function mountDialog(props = {}) {
  return mount(PersonFormDialog, {
    props: {
      modelValue: true,
      person: null,
      loading: false,
      ...props,
    },
    global: {
      plugins: [vuetify],
    },
    attachTo: document.body,
  })
}

describe('PersonFormDialog', () => {
  it('renders "Nova Pessoa" title for create mode', () => {
    const wrapper = mountDialog()
    expect(document.body.textContent).toContain('Nova Pessoa')
    wrapper.unmount()
  })

  it('renders "Editar Pessoa" title when person is provided', async () => {
    const person = {
      id: '1',
      fullName: 'João',
      email: 'joao@test.com',
      cpf: '52998224725',
      birthDate: '2000-01-15T00:00:00.000Z',
      phone: '11987654321',
      isActive: true,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }

    const wrapper = mountDialog({ modelValue: false, person })
    await wrapper.setProps({ modelValue: true })
    await flushPromises()
    expect(document.body.textContent).toContain('Editar Pessoa')
    wrapper.unmount()
  })

  it('emits update:modelValue false on cancel click', async () => {
    const wrapper = mountDialog()
    await flushPromises()

    const buttons = Array.from(document.querySelectorAll('.v-card-actions .v-btn'))
    const cancelBtn = buttons.find(b => b.textContent?.includes('Cancelar')) as HTMLElement | undefined
    cancelBtn?.click()
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
    wrapper.unmount()
  })

  it('does not emit save when form is empty (validation fails)', async () => {
    const wrapper = mountDialog()
    await flushPromises()

    const buttons = Array.from(document.querySelectorAll('.v-card-actions .v-btn'))
    const saveBtn = buttons.find(b => b.textContent?.includes('Salvar')) as HTMLElement | undefined
    saveBtn?.click()
    await flushPromises()

    expect(wrapper.emitted('save')).toBeFalsy()
    wrapper.unmount()
  })
})
