import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

// lifecycle: where each hook fires within the loop
const STEPS = [
  { label: 'UserPromptSubmit', at: 'before model sees the prompt' },
  { label: 'PreToolUse', at: 'before a tool executes' },
  { label: 'PostToolUse', at: 'after a tool returns' },
  { label: 'Notification', at: 'async events surface to model' },
  { label: 'Stop', at: 'loop is about to exit' },
  { label: 'SubagentStop', at: 'a subagent finished' },
]

function lane(i: number) {
  const active = STEPS[i]
  return (
    <div style={{ fontSize: 14 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {STEPS.map((s, j) => {
          const on = j === i
          return (
            <div
              key={j}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '8px 12px', borderRadius: 7,
                border: `1px solid ${on ? 'var(--accent)' : 'var(--border)'}`,
                background: on ? 'var(--accent-soft)' : 'transparent',
                transform: on ? 'translateX(4px)' : 'none',
                transition: 'all 0.2s',
              }}
            >
              <span className="scalar" style={{ color: on ? 'var(--accent)' : 'var(--text-dim)', width: 8 }}>{on ? '▸' : '·'}</span>
              <span className="scalar" style={{ fontWeight: 600, color: on ? 'var(--accent-strong)' : 'var(--text)', minWidth: 130 }}>{s.label}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>— {s.at}</span>
            </div>
          )
        })}
      </div>
      <div style={{ marginTop: 16, padding: '12px 14px', border: '1px solid var(--border)', borderRadius: 7, background: 'var(--code-bg)', fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>
        <span style={{ color: 'var(--accent)' }}>▸ {active.label}</span>
        <span style={{ color: 'var(--text-dim)' }}> fires — your script runs here &amp; can:</span>
        <br />
        <span style={{ color: 'var(--text-muted)' }}>  approve / block · append context · rewrite tool input · exit early</span>
      </div>
    </div>
  )
}

export default function Hooks() {
  return (
    <>
      <p>
        Hooks are <strong>your code</strong> that the harness runs at fixed points in its own
        lifecycle — not tools the model calls, but checkpoints where a shell command you registered
        executes automatically. They let you observe and mold the loop without changing the
        harness source.
      </p>
      <Code>{`// .claude/settings.json
{
  "hooks": {
    "PreToolUse":  [{ matcher: "Bash", hooks: [{ command: "scripts/guard.sh" }] }],
    "PostToolUse": [{ matcher: "Edit", hooks: [{ command: "scripts/lint.sh"  }] }],
    "Stop":        [{ hooks: [{ command: "scripts/notify.sh" }] }]
  }
}`}</Code>

      <StepPlayer
        badge="lifecycle"
        steps={STEPS.map((s, idx) => ({ label: s.label, render: () => lane(idx) }))}
        interval={1100}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Each hook is a deterministic event in the loop your code can latch onto.</div>}
      />

      <div className="callout">
        <div className="label">hook vs tool</div>
        A <em>tool</em> runs because the <strong>model</strong> asked for it. A <em>hook</em> runs
        because the <strong>harness reached a checkpoint</strong>, regardless of what the model
        wants. Hooks are deterministic; tools are model-driven.
      </div>

      <Quiz
        question={'What distinguishes a hook from a tool call?'}
        options={['Hooks are written in Python, tools in JS.', 'Hooks fire at harness lifecycle checkpoints; tools run when the model requests them.', 'Hooks require internet; tools don’t.', 'There is no difference.']}
        correct={1}
        explanation={'Hooks are deterministic harness-side events; tool calls are model-initiated requests that the harness merely executes.'}
      />
    </>
  )
}