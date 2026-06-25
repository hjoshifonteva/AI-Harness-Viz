import { useState } from 'react'

interface Props {
  question: string
  options: string[]
  correct: number
  explanation?: string
}

export function Quiz({ question, options, correct, explanation }: Props) {
  const [sel, setSel] = useState<number | null>(null)
  const done = sel !== null
  return (
    <div className="quiz">
      <div className="q">{question}</div>
      {options.map((opt, idx) => {
        let cls = 'opt'
        if (done && idx === correct) cls += ' correct'
        else if (done && idx === sel) cls += ' wrong'
        else if (idx === sel) cls += ' sel'
        return (
          <div key={idx} className={cls} onClick={() => !done && setSel(idx)}>
            <span className="mono">{String.fromCharCode(65 + idx)}</span>
            <span>{opt}</span>
          </div>
        )
      })}
      {done && (
        <div className="feedback">
          {sel === correct ? '✓ Correct.' : '✗ Not quite.'} {explanation}
          <div style={{ marginTop: 8 }}>
            <button className="btn" onClick={() => setSel(null)}>try again</button>
          </div>
        </div>
      )}
    </div>
  )
}