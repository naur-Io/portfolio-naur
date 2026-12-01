import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SocialCard from '../SocialCard.vue'
import { i18n } from '../../../i18n'

describe('SocialCard.vue Component', () => {
  it('renders YouTube and VSCO as temporarily disabled gray items without active hrefs', () => {
    const wrapper = mount(SocialCard, {
      global: {
        plugins: [i18n]
      }
    })

    const disabledItems = wrapper.findAll('.social-item--disabled')
    expect(disabledItems).toHaveLength(2)
    expect(disabledItems[0]!.attributes('aria-disabled')).toBe('true')
    expect(disabledItems[1]!.attributes('aria-disabled')).toBe('true')

    const activeLinks = wrapper.findAll('a.social-item')
    expect(activeLinks).toHaveLength(4)
    activeLinks.forEach((link) => {
      expect(link.attributes('href')).toBeTruthy()
    })
  })
})
