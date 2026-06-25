import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

interface Msg {
  role: 'user' | 'assistant' | 'tool' | 'summary'
  text: string
  tone?: 'good' | 'warn' | 'bad'
}

const CYCLE: Msg[][] = [
  [{ role: 'user', text: 'Find the typo in config.yml and fix it.' }],
  [
    { role: 'user', text: 'Find the typo in config.yml and fix it.' },
    { role: 'assistant', text: "I'll read the file first.", tone: 'good' },
  ],
  [
    { role: 'user', text: 'Find the typo in config.yml and fix it.' },
    { role: 'assistant', text: "I'll read the file first.", tone: 'good' },
    { role: 'tool', text: '➜ Read("config.yml") → name: prodcut  env: prod', tone: 'warn' },
  ],
  [
    { role: 'user', text: 'Find the typo in config.yml and fix it.' },
    { role: 'assistant', text: "I'll read the file first.", tone: 'good' },
    { role: 'tool', text: '➜ Read("config.yml") → name: prodcut  env: prod', tone: 'warn' },
    { role: 'assistant', text: 'Typo: “prodcut”. Editing line 1.', tone: 'good' },
  ],
  [
    { role: 'user', text: 'Find the typo in config.yml and fix it.' },
    { role: 'assistant', text: "I'll read the file first.", tone: 'good' },
    { role: 'tool', text: '➜ Read("config.yml") → name: prodcut  env: prod', tone: 'warn' },
    { role: 'assistant', text: 'Typo: “prodcut”. Editing line 1.', tone: 'good' },
    { role: 'tool', text: '➞ Edit(config.yml: "prodcut"→"product")  ✓ applied', tone: 'good' },
  ],
  [
    { role: 'user', text: 'Find the typo in config.yml and fix it.' },
    { role: 'assistant', text: "I'll read the file first.", tone: 'good' },
    { role: 'tool', text: '➜ Read("config.yml") → name: prodcut  env: prod', tone: 'warn' },
    { role: 'assistant', text: 'Typo: “prodcut”. Editing line 1.', tone: 'good' },
    { role: 'tool', text: '➞ Edit(config.yml: "prodcut"→"product")  ✓ applied', tone: 'good' },
    { role: 'assistant', text: 'Done — no more tool calls. Stopping.', tone: 'good' },
  ],
]

const LABELS = [
  '1 · User turn',
  '2 · Assistant thinks',
  '3 · Observe (tool result)',
  '4 · Decide next action',
  '5 · Observe (edit result)',
  '6 · No tool call → stop',
]

const toneColor: Record<string, string> = {
  user: 'var(--text)',
  assistant: 'var(--success)',
  tool: 'var(--warn)',
  summary: 'var(--accent)',
}

function Panel({ i }: { i: number }) {
  const msgs = CYCLE[i] ?? CYCLE[CYCLE.length - 1]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {msgs.map((m, idx) => (
        <div
          key={idx}
          style={{
            display: 'flex',
            gap: 10,
            opacity: idx === msgs.length - 1 ? 1 : 0.5,
            transition: 'opacity 0.2s',
          }}
        >
          <span
            className="scalar"
            style={{ color: toneColor[m.role], width: 80, flexShrink: 0, fontWeight: 600 }}
          >
            {m.role}
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13.5 }}>{m.text}</span>
        </div>
      ))}
      <div style={{ marginTop: 14, padding: '10px 12px', border: '1px dashed var(--border)', borderRadius: 7, color: 'var(--text-dim)', fontSize: 13 }}>
        loop active · model turn → execute pending tools → append results → repeat
      </div>
    </div>
  )
}

export default function AgentLoop() {
  return (
    <>
      <p>
        The whole harness collapses to one loop. Each pass: send the assembled context to the
        model, get back either prose or tool calls, execute those tool calls, append their
        results as <code>tool</code> messages, and recurse. The loop ends only when the model
        returns text with <em>no</em> tool calls — that's the signal it's finished.
      </p>
      <Code>{`while True:
    resp = model.send(context)        # one reasoning step
    context.append(resp)
    if not resp.tool_calls:
        return resp.text              # model stopped → done
    for call in resp.tool_calls:
        result = harness.execute(call)   # gated by permissions
        context.append({ role: "tool", content: result })`}</Code>

      <StepPlayer
        badge="think · act · observe"
        steps={LABELS.map((label, i) => ({ label, render: () => <Panel i={i} /> }))}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Press ▶ to auto-advance one full cycle.</div>}
      />

      <h2>Two termination conditions</h2>
      <ul>
        <li><strong>Natural stop</strong> — model emits plain text, no tool calls. Harness returns it and exits.</li>
        <li><strong>Forced stop</strong> — a hard limit fires: max turns, max tokens, a <code>Stop</code> hook, or the user pressing escape.</li>
      </ul>

      <Quiz
        question="What single event ends the agent loop?"
        options={['The model outputs any text.', 'The model outputs text without a tool call.', 'A tool returns an error.', 'The context window fills.']}
        correct={1}
        explanation="Plain assistant text with no attached tool_calls is the model signaling it has nothing left to do, so the harness returns and the loop exits."
      />
    </>
  )
}