import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import UpdateBadge from '../UpdateBadge.vue'
import { i18n } from '../../../i18n'

describe('UpdateBadge.vue Component', () => {
  beforeEach(() => {
    i18n.global.locale.value = 'pt-BR'
  })

  it('renders localized Novo/New badge text reactively', async () => {
    const wrapper = mount(UpdateBadge, {
      global: {
        plugins: [i18n]
      }
    })

    expect(wrapper.text()).toBe('Novo')

    i18n.global.locale.value = 'en'
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toBe('New')
  })
})
