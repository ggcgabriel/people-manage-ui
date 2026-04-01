import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import ConfirmDialog from '../ConfirmDialog.vue'

const vuetify = createVuetify({ components, directives })

function mountDialog(props = {}) {
  return mount(ConfirmDialog, {
    props: {
      modelValue: true,
      title: 'Confirmar',
      message: 'Tem certeza?',
      loading: false,
      ...props,
    },
    global: {
      plugins: [vuetify],
    },
    attachTo: document.body,
  })
}

describe('ConfirmDialog', () => {
  it('renders title and message', () => {
    const wrapper = mountDialog()
    expect(document.body.textContent).toContain('Confirmar')
    expect(document.body.textContent).toContain('Tem certeza?')
    wrapper.unmount()
  })

  it('emits confirm on confirm button click', async () => {
    const wrapper = mountDialog()
    const buttons = document.querySelectorAll('.v-card-actions .v-btn')
    const confirmBtn = Array.from(buttons).find(b => b.textContent?.includes('Confirmar'))
    confirmBtn?.dispatchEvent(new Event('click', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('confirm')).toBeTruthy()
    wrapper.unmount()
  })

  it('emits update:modelValue false on cancel', async () => {
    const wrapper = mountDialog()
    const buttons = document.querySelectorAll('.v-card-actions .v-btn')
    const cancelBtn = Array.from(buttons).find(b => b.textContent?.includes('Cancelar'))
    cancelBtn?.dispatchEvent(new Event('click', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
    wrapper.unmount()
  })
})
