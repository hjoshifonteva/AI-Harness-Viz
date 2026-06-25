import { useState } from 'react'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const RULES: { tool: string; arg: string; level: string; tone: 'good' | 'warn' | 'bad' }[] = [
  { tool: 'Read', arg: 'any path', level: 'allow', tone: 'good' },
  { tool: 'Glob', arg: 'pattern', level: 'allow', tone: 'good' },
  { tool: 'Bash', arg: 'npm test', level: 'allow', tone: 'good' },
  { tool: 'Bash', arg: 'rm -rf', level: 'deny', tone: 'bad' },
  { tool: 'Edit', arg: 'config.yml', level: 'ask', tone: 'warn' },
  { tool: 'Write', arg: '.env', level: 'deny', tone: 'bad' },
]

export default function Permissions() {
  const [approveEdit, setApproveEdit] = useState<boolean | null>(null)
  return (
    <>
      <p>
        Between "model requests a tool call" and "harness runs it" sits a permission gate. Every
        call is classified against rules in <code>settings.json</code>: <strong>allow</strong> (run
        silently), <strong>ask</strong> (pause and prompt you), or <strong>deny</strong> (refuse and
        tell the model it can't). This is the harness's safety spine.
      </p>
      <Code>{`// .claude/settings.json — permission rules
{
  "permissions": {
    "allow": ["Read", "Glob", "Bash(npm test:*)"],
    "ask":   ["Edit", "Write"],
    "deny":  ["Bash(rm -rf:*)", "Read(.env:*)"]
  }
}`}</Code>

      <h2>A tool hits the gate</h2>
      <div className="widget-card">
        <div className="widget-head"><span className="t">incoming call</span><span className="badge">permission gate</span></div>
        <div className="widget-body">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <tbody>
              {RULES.map((r, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="scalar" style={{ padding: '9px 6px', color: 'var(--text)' }}>{r.tool}</td>
                  <td className="scalar" style={{ padding: '9px 6px', color: 'var(--text-muted)' }}>{r.arg}</td>
                  <td style={{ padding: '9px 6px' }}>
                    <span
                      style={{
                        fontSize: 12, fontWeight: 700, padding: '3px 9px', borderRadius: 5,
                        fontFamily: "'JetBrains Mono', monospace",
                        color:
                          r.tone === 'good' ? 'var(--success)' : r.tone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                        background:
                          r.tone === 'good' ? 'rgba(52,211,153,0.12)' : r.tone === 'warn' ? 'rgba(251,191,36,0.12)' : 'rgba(248,113,113,0.12)',
                      }}
                    >
                      {r.level.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <h2>Interactive: an "ask" prompt</h2>
      <p>The model wants to <code>Edit</code> <code>config.yml</code>. The harness pauses and asks:</p>
      <div className="widget-card">
        <div className="widget-head"><span className="t">Edit(config.yml) — line 4</span><span className="badge">awaiting approval</span></div>
        <div className="widget-body">
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, marginBottom: 16 }}>
            <span style={{ color: 'var(--danger)' }}>- timeout_seconds: 30</span>
            <br />
            <span style={{ color: 'var(--success)' }}>{`>+`}</span>
            <span> timeout_seconds: 90</span>
          </div>
          {approveEdit === null ? (
            <div className="controls">
              <button className="btn primary" onClick={() => setApproveEdit(true)}>✓ allow once</button>
              <button className="btn" onClick={() => setApproveEdit(true)}>allow always (this session)</button>
              <button className="btn" onClick={() => setApproveEdit(false)}>✗ deny</button>
            </div>
          ) : approveEdit ? (
            <div style={{ color: 'var(--success)', fontSize: 14 }}>✓ approved — edit applied, call result returned to the model. (<a onClick={() => setApproveEdit(null)} style={{ cursor: 'pointer' }}>retry</a>)</div>
          ) : (
            <div style={{ color: 'var(--danger)', fontSize: 14 }}>✗ denied — harness returns a denial message; model must try another route. (<a onClick={() => setApproveEdit(null)} style={{ cursor: 'pointer' }}>retry</a>)</div>
          )}
        </div>
      </div>

      <div className="callout warn">
        <div className="label">why deny ≠ crash</div>
        Denial is a signal, not a hard fault. The harness returns a short "permission denied"
        message as the tool result, and the model adapts — picks a different tool or asks you.
        The loop keeps running; only this branch is blocked.
      </div>

      <Quiz
        question="A tool call classified as 'ask' will:"
        options={['Run silently.', 'Be refused immediately.', 'Pause and prompt the user for approval.', 'Skip the model entirely.']}
        correct={2}
        explanation="'ask' suspends execution until you approve or deny; the model sees your decision as the tool result and proceeds accordingly."
      />
    </>
  )
}