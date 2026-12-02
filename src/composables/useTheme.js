import { ref, watch } from 'vue'

const KEY = 'theme'

function initialTheme() {
  const set = document.documentElement.dataset.theme
  if (set === 'light' || set === 'dark') return set
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Shared across every component that calls useTheme()
const theme = ref(initialTheme())

watch(
  theme,
  (value) => {
    document.documentElement.dataset.theme = value
    try {
      localStorage.setItem(KEY, value)
    } catch (e) {
      /* storage can be blocked; the theme still works for this visit */
    }
  },
  { immediate: true }
)

export function useTheme() {
  const toggle = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggle }
}
