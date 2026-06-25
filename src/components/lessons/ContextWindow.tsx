import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const TURNS = [
  'system prompt (rules, tools)',
  'system prompt + 1st tool schema',
  '+ user message',
  '+ asst: will use Read',
  '+ tool result (file contents)',
  '+ asst: will run the test',
  '+ tool result (test output)',
  '+ asst: editing…',
  '+ tool result (edit confirmed)',
  'approaching limit → compaction',
]

function bar(i: number) {
  const pct = Math.min(100, Math.round((i + 1) / TURNS.length * 100))
  const danger = pct > 80
  return (
    <div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, marginBottom: 8 }}>
        context used: <span style={{ color: danger ? 'var(--danger)' : 'var(--text)' }}>{Math.round(pct)}%</span> of window
      </div>
      <div style={{ height: 26, background: 'var(--bg-elev-2)', border: '1px solid var(--border)', borderRadius: 7, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: danger ? 'var(--danger)' : 'linear-gradient(90deg, var(--accent), var(--accent-strong))', transition: 'width 0.2s' }} />
      </div>
      <div style={{ marginTop: 16, fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, color: 'var(--text-muted)' }}>
        appended: {TURNS.slice(0, i + 1).map((t) => t).join('  ›  ')}
      </div>
      {danger && (
        <div style={{ marginTop: 14, padding: '10px 12px', border: '1px solid var(--warn)', borderRadius: 7, background: 'rgba(251,191,36,0.08)', color: 'var(--warn)', fontSize: 13 }}>
          ⚠ window approaching capacity — the harness will summarize older turns before the next model call.
        </div>
      )}
    </div>
  )
}

export default function ContextWindow() {
  return (
    <>
      <p>
        Every turn — your message, the model's reply, each tool result — is appended to one
        growing list and re-sent wholesale on the next call. The model has no hidden state: the
        full conversation up to now is the context. But the window is finite, measured in tokens.
      </p>
      <Code>{`messages = [system, user, asst, tool_result, asst, tool_result, asst, ...]
#        └──────── re-sent every model call ────────────┘
# total tokens must stay < model.context_window`}</Code>

      <StepPlayer
        badge="tokens accumulate"
        steps={TURNS.map((t, i) => ({ label: `turn ${i + 1} · ${t.split('+ ').pop()}`, render: () => bar(i) }))}
        interval={900}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Watch the bar creep toward 100% — each tool result is the expensive part.</div>}
      />

      <div className="callout warn">
        <div className="label">why this matters</div>
        Tool results (file contents, command output) blow up the budget fastest. A 5000-line file
        read once can eat a tenth of the window. That is exactly why a harness summarizes or
        drops old context — covered in the next lesson.
      </div>

      <Quiz
        question="What gets re-sent to the model on every new turn?"
        options={['Only the newest message.', 'Only the model’s last reply.', 'The entire accumulated conversation so far.', 'A hash of previous turns.']}
        correct={2}
        explanation="LLMs are stateless within a session — the harness re-sends the full conversation each call, which is why context grows until compaction is needed."
      />
    </>
  )
}