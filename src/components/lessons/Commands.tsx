import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const flow = [
  {
    label: 'user types /review',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--text-dim)' }}>input line</div>
        <div style={{ color: 'var(--text)' }}>/review --fix</div>
      </div>
    ),
  },
  {
    label: 'harness matches command',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--accent)' }}>→ skill "review" found in .claude/skills/review/</div>
        <div style={{ color: 'var(--text-muted)' }}>  SKILL.md frontmatter: triggers, allowed tools, model</div>
      </div>
    ),
  },
  {
    label: 'skill loaded as a prompt',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--success)' }}>expanded prompt →</div>
        <pre style={{ margin: '6px 0', fontSize: 12 }}>{`Review the current diff for correctness bugs
and reuse opportunities. Apply fixes inline (--fix).
Use these tools: Read, Grep, Edit.`}</pre>
      </div>
    ),
  },
  {
    label: 'model runs it like any turn',
    render: () => (
      <div style={{ fontSize: 14 }}>
        <span style={{ color: 'var(--text-muted)' }}>The expanded text becomes the user message — the agent loop takes over exactly as usual.</span>
      </div>
    ),
  },
]

export default function Commands() {
  return (
    <>
      <p>
        A slash command or skill is a <strong>reusable prompt template</strong>. Typing
        <code>/review</code> doesn't call a function — it expands into a pre-written instruction
        and feeds it to the loop as if you'd typed that whole block yourself. Standards let the
        harness find, validate, and load them from disk.
      </p>
      <Code>{`# .claude/skills/review/SKILL.md
---
name: review
description: Review the current diff for bugs + reuse.
allowed-tools: [Read, Grep, Edit]
model: inherit
---
Review the current diff for correctness bugs and
reuse/simplification opportunities. Apply fixes inline. ...`}</Code>

      <StepPlayer
        badge="/command"
        steps={flow}
        interval={1300}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>A command is just a prompt on a hotkey — the loop treats it like any user turn.</div>}
      />

      <div className="callout">
        <div className="label">why skills</div>
        They encode repeatable workflows (review, security-audit, scaffold, test) once, so you
        invoke them with one word instead of re-explaining the procedure every session. The
        harness enforces the frontmatter (allowed tools, model) per invocation.
      </div>

      <Quiz
        question={'When you type /review, what actually gets sent into the agent loop?'}
        options={['A remote function call to a server.', 'The expanded SKILL.md prompt as a user message.', 'Nothing — it runs without the model.', 'A compiled binary.']}
        correct={1}
        explanation={'The skill body is templated into plain text and handed to the loop as a user turn; the model then proceeds with its normal tool-using behavior.'}
      />
    </>
  )
}