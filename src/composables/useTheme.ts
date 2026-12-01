import { ref, watch } from 'vue'

export type ThemeMode = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'naur_portfolio_theme'

const readInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      return saved
    }
  } catch {
    // ignore storage errors
  }
  return 'dark'
}

const theme = ref<ThemeMode>(readInitialTheme())

const applyThemeToDom = (mode: ThemeMode) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', mode)
  }
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode)
    } catch {
      // ignore storage errors
    }
  }
}

applyThemeToDom(theme.value)

watch(theme, (nextMode) => {
  applyThemeToDom(nextMode)
})

export const useTheme = () => {
  const setTheme = (mode: ThemeMode) => {
    theme.value = mode
  }

  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return {
    theme,
    setTheme,
    toggleTheme
  }
}
