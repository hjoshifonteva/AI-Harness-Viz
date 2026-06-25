import { useEffect, useState } from 'react'

export type ThemeMode = 'dark' | 'light' | 'system'
const KEY = 'ai-harness-viz-theme'

export function applyTheme(mode: ThemeMode) {
  const eff =
    mode === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      : mode
  document.documentElement.setAttribute('data-theme', eff)
  document.documentElement.style.colorScheme = eff
  if (mode !== 'system') localStorage.setItem(KEY, mode)
  else localStorage.removeItem(KEY)
}

export function getStoredTheme(): ThemeMode {
  const p = localStorage.getItem(KEY)
  return p === 'light' || p === 'dark' || p === 'system' ? p : 'dark'
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(getStoredTheme)
  useEffect(() => {
    applyTheme(mode)
    if (mode === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = () => applyTheme('system')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }
  }, [mode])
  return { mode, setMode }
}