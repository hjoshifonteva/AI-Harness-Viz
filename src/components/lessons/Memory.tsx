import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const flow = [
  {
    label: 'session N: a useful fact',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--text)' }}>“user prefers tabs over spaces, deploys via pnpm”</div>
      </div>
    ),
  },
  {
    label: 'write memory file to disk',
    render: () => (
      <div className="scalar" style={{ fontSize: 12.5, color: 'var(--success)' }}>
        ✎ wrote: ~/.claude/projects/<span style={{ color: 'var(--text)' }}>&lt;repo&gt;</span>/memory/tabs-deploy.md
      </div>
    ),
  },
  {
    label: 'session N+1 starts (fresh)',
    render: () => (
      <div className="scalar" style={{ fontSize: 13, color: 'var(--text-dim)' }}>
        ↻ new session — context window empty
      </div>
    ),
  },
  {
    label: 'harness loads memory at startup',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--accent)' }}>load MEMORY.md index → relevant memory file →</div>
        <div style={{ color: 'var(--text-muted)' }}>injected silently into starting context</div>
      </div>
    ),
  },
  {
    label: 'model knows without being told',
    render: () => (
      <div style={{ fontSize: 14 }}>
        <span style={{ color: 'var(--success)' }}>✓</span> <span style={{ color: 'var(--text-muted)' }}>acts on tabs + pnpm from turn 1 — fact survived the session boundary.</span>
      </div>
    ),
  },
]

export default function Memory() {
  return (
    <>
      <p>
        Context resets every session — the window starts empty. Persistent memory is the harness
        writing <strong>facts to files on disk</strong> so a later session can read them back. The
        model decides what's worth saving; the harness persists and re-injects.
      </p>
      <Code>{`# MEMORY.md — the index, loaded every session
- [tabs & deploys](tabs-deploy.md) — user uses tabs + pnpm

# tabs-deploy.md — one fact per file
---
name: tabs-deploy
description: user's formatting & deploy prefs
---
User indents with tabs and deploys via pnpm. ...`}</Code>

      <StepPlayer
        badge="persist"
        steps={flow}
        interval={1300}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Memory is just files — readable, editable, version-controllable like any other.</div>}
      />

      <div className="callout">
        <div className="label">memory vs context</div>
        <strong>Context</strong> is the live, in-flight conversation — gone when the session ends.
        <strong> Memory</strong> is durable notes on disk — survives across sessions. The harness
        bridges them: load memory in at start, write new facts out as they arise.
      </div>

      <Quiz
        question={'What survives a session restart in a harness with persistent memory?'}
        options={['The live context window.', 'The model’s last token logits.', 'Facts written to memory files on disk.', 'The system prompt only.']}
        correct={2}
        explanation={"Context is ephemeral; only facts explicitly written to memory files are re-loaded into the next session's startup context."}
      />
    </>
  )
}