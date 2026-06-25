import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const STEPS = [
  {
    label: 'main thread: hard task',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--text-dim)' }}>main context (full, expensive)</div>
        <div style={{ color: 'var(--text)' }}>“audit all 40 files for XSS”</div>
      </div>
    ),
  },
  {
    label: 'spawns 3 isolated subagents',
    render: () => (
      <div style={{ display: 'flex', gap: 12 }}>
        {['scan·A', 'scan·B', 'scan·C'].map((n) => (
          <div key={n} style={{ flex: 1, border: '1px solid var(--accent)', borderRadius: 9, padding: 12, background: 'var(--accent-soft)', fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
            <div style={{ color: 'var(--accent-strong)', fontWeight: 700 }}>{n}</div>
            <div style={{ color: 'var(--text-muted)', marginTop: 6 }}>fresh context · scoped tools</div>
          </div>
        ))}
      </div>
    ),
  },
  {
    label: 'each runs its own loop',
    render: () => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {['A: looping… Read,Grep', 'B: looping… Read,Grep', 'C: looping… Read,Grep'].map((t) => (
          <div key={t} className="scalar" style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>▸ {t}</div>
        ))}
        <div style={{ color: 'var(--text-dim)', fontSize: 13 }}>subagents do not bloat the main context window.</div>
      </div>
    ),
  },
  {
    label: 'return only their conclusion',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--success)' }}>result returned →</div>
        <pre style={{ margin: '6px 0', fontSize: 12 }}>{`main context gains ONE message:
  "Subagent A found 3 XSS sinks in auth/*"`}</pre>
      </div>
    ),
  },
  {
    label: 'main synthesizes',
    render: () => (
      <div style={{ fontSize: 14 }}>
        <span style={{ color: 'var(--text-muted)' }}>main thread sees only compact summaries — context budget preserved.</span>
      </div>
    ),
  },
]

export default function Subagents() {
  return (
    <>
      <p>
        A subagent is a child agent loop with its <strong>own context window</strong>. The main
        thread spawns it with a scoped prompt and toolset; the child runs independently and
        returns only its final conclusion. The key win: the child's many tool results stay in the
        child's context — the parent's window is charged just for the summary.
      </p>
      <Code>{`// main thread
const result = await agent({
  prompt: "audit auth/* for XSS",
  tools: [Read, Grep],
  maxTurns: 12,
})
// result is the subagent's final message —
// its 30 Read outputs never enter the parent context.`}</Code>

      <StepPlayer
        badge="delegate"
        steps={STEPS}
        interval={1300}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Subagents = parallel work + context budgeting in one move.</div>}
      />

      <div className="callout">
        <div className="label">two benefits, one mechanism</div>
        <strong>Parallelism</strong> — independent scans run at once. <strong>Context economy</strong> —
        the parent doesn't soak up every file a child read. The parent stays small and focused;
        the children do the messy, token-heavy reading.
      </div>

      <Quiz
        question={'What enters the parent agent’s context after a subagent finishes?'}
        options={['Every tool result the subagent produced.', 'Only the subagent’s final summary message.', 'The subagent’s full transcript.', 'Nothing — the parent forgets it ran.']}
        correct={1}
        explanation={"Only the return value (final message) is appended to the parent; the subagent's internal tool chatter lives and dies in its own context."}
      />
    </>
  )
}