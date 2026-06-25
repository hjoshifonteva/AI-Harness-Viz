import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export interface Step {
  /** Render function for the live panel; receives current step index. */
  render: (i: number) => ReactNode
  /** Side caption shown above progress. */
  label?: string
}

interface Props {
  steps: Step[]
  /** ms between auto steps; 0 = manual only. */
  interval?: number
  badge?: string
  footer?: ReactNode
}

export function StepPlayer({ steps, interval = 1400, badge, footer }: Props) {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)
  const n = steps.length
  const last = n - 1

  const stop = useCallback(() => {
    setPlaying(false)
    if (timer.current) {
      window.clearInterval(timer.current)
      timer.current = null
    }
  }, [])

  const step = useCallback(
    (dir: number) => {
      setI((cur) => {
        const next = Math.min(last, Math.max(0, cur + dir))
        if (next === last) stop()
        return next
      })
    },
    [last, stop],
  )

  const play = useCallback(() => {
    if (playing) {
      stop()
      return
    }
    if (i >= last) setI(0)
    setPlaying(true)
  }, [playing, i, last, stop])

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setI((cur) => {
        if (cur >= last) {
          stop()
          return cur
        }
        return cur + 1
      })
    }, interval)
    return stop
  }, [playing, interval, last, stop])

  useEffect(() => stop, [stop])

  return (
    <div className="widget-card">
      <div className="widget-head">
        <span className="t">{steps[i]?.label ?? 'Step ' + (i + 1)}</span>
        {badge && <span className="badge">{badge}</span>}
      </div>
      <div className="widget-body">{steps[i]?.render(i)}</div>
      <div className="widget-foot">
        <div className="controls">
          <button className="btn primary" onClick={play}>
            {playing ? '⏸ pause' : '▶ play'}
          </button>
          <button className="btn" disabled={i === 0} onClick={() => step(-1)}>← prev</button>
          <button className="btn" disabled={i >= last} onClick={() => step(1)}>next →</button>
          <button
            className="btn"
            onClick={() => {
              stop()
              setI(0)
            }}
          >
            ↺ reset
          </button>
          <span className="step-count">{i + 1} / {n}</span>
        </div>
        <div className="progress">
          <span style={{ width: `${((i + 1) / n) * 100}%` }} />
        </div>
        {footer && <div style={{ marginTop: 12 }}>{footer}</div>}
      </div>
    </div>
  )
}