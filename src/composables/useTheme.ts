import { ref } from 'vue'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'kelan-theme'

function readInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'light'
}

const theme = ref<Theme>(typeof window !== 'undefined' ? readInitialTheme() : 'light')

function applyTheme(value: Theme) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', value)
  }
}

export function initTheme() {
  applyTheme(theme.value)
}

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(theme.value)
    try {
      localStorage.setItem(STORAGE_KEY, theme.value)
    } catch {
      // ignore storage errors
    }
  }

  return {
    theme,
    toggleTheme,
  }
}
