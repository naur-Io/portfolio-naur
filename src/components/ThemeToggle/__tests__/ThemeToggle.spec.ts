import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ThemeToggle from '../ThemeToggle.vue'
import { i18n } from '../../../i18n'
import { useTheme, THEME_STORAGE_KEY } from '../../../composables/useTheme'

describe('ThemeToggle.vue Component', () => {
  beforeEach(() => {
    localStorage.clear()
    const { setTheme } = useTheme()
    setTheme('dark')
    i18n.global.locale.value = 'pt-BR'
  })

  it('renders dark and light theme options and defaults to dark', () => {
    const wrapper = mount(ThemeToggle, {
      global: {
        plugins: [i18n]
      }
    })

    const buttons = wrapper.findAll('.theme-btn')
    expect(buttons).toHaveLength(2)
    expect(buttons[0]!.classes()).toContain('active')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('switches to light theme and persists choice', async () => {
    const wrapper = mount(ThemeToggle, {
      global: {
        plugins: [i18n]
      }
    })

    const lightBtn = wrapper.findAll('.theme-btn')[1]!
    await lightBtn.trigger('click')

    expect(lightBtn.classes()).toContain('active')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })
})
