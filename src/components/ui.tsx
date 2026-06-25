export function Code({ children }: { children: string }) {
  return (
    <pre>
      <code>{children}</code>
    </pre>
  )
}

import type { ReactNode } from 'react'

export function Row({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>{children}</div>
}

export function Chip({ k, v, tone = 'default' }: { k: string; v: string; tone?: 'default' | 'good' | 'warn' | 'bad' }) {
  const colors: Record<string, string> = {
    default: 'var(--accent)',
    good: 'var(--success)',
    warn: 'var(--warn)',
    bad: 'var(--danger)',
  }
  return (
    <span
      style={{
        display: 'inline-flex', gap: 6, alignItems: 'center',
        fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
        background: 'var(--code-bg)', border: '1px solid var(--border)',
        borderRadius: 6, padding: '4px 8px',
      }}
    >
      <span style={{ color: colors[tone] }}>{k}</span>
      <span style={{ color: 'var(--text-dim)' }}>=</span>
      <span>{v}</span>
    </span>
  )
}