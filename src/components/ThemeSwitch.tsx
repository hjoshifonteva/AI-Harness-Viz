import type { ThemeMode } from '../theme'

const ICONS: Record<ThemeMode, string> = { light: '☀', dark: '☾', system: '⌂' }

export function ThemeSwitch({ mode, setMode }: { mode: ThemeMode; setMode: (m: ThemeMode) => void }) {
  return (
    <div className="theme-switch" title="Theme">
      {(['light', 'dark', 'system'] as ThemeMode[]).map((m) => (
        <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)} title={m}>
          {ICONS[m]}
        </button>
      ))}
    </div>
  )
}