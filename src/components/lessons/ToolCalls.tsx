import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const steps = [
  {
    label: 'request → model',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--text-dim)' }}>// harness builds one API call</div>
        {`model.call({
  messages: [...],
  tools: [{ name: "Bash", schema: {...} },
          { name: "Read", schema: {...} }]
})`}
      </div>
    ),
  },
  {
    label: 'model returns structured call',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--success)' }}>// response — not prose, a tool_call object</div>
        {`{
  "text": "Running the tests.",
  "tool_calls": [
    { "id": "call_9", "name": "Bash",
      "input": { "command": "npm test" } }
  ]
}`}
      </div>
    ),
  },
  {
    label: 'harness parses + dispatches',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--accent)' }}>{`harness.dispatch(call_9)
  └─ looks up Bash in tool registry
  └─ validates input against schema
  └─ (permission gate — see next lesson)
  └─ executes...`}</div>
      </div>
    ),
  },
  {
    label: 'result returned as tool msg',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--warn)' }}>// result appended, not returned to user</div>
        {`messages.append({
  role: "tool",
  tool_call_id: "call_9",
  content: "3 passed, 0 failed (1.4s)"
})
// → next model turn sees this result`}
      </div>
    ),
  },
  {
    label: 'loop continues',
    render: () => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
        <span style={{ color: 'var(--success)' }}>✓</span>
        <span>tool result is now context — model decides next step, or stops.</span>
      </div>
    ),
  },
]

export default function ToolCalls() {
  return (
    <>
      <p>
        A tool call is the model's structured request to the harness: "run this named function with
        these arguments." The harness parses the JSON, matches the name to a registered tool,
        validates inputs against that tool's schema, runs it, and stuffs the output back into
        context as a <code>tool</code>-role message. The model never runs the function itself.
      </p>
      <Code>{`// tool schema the model sees — a strict JSON contract
{
  name: "Read",
  description: "Read a file from disk.",
  input_schema: {
    type: "object",
    properties: { path: { type: "string" } },
    required: ["path"],
  }
}`}</Code>

      <StepPlayer
        badge="tool_use"
        steps={steps}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Structured in, structured out — prose is just one possible output channel.</div>}
      />

      <div className="callout">
        <div className="label">why structured, not free text</div>
        If the model wrote <code>“please run npm test”</code> as prose, the harness would have to
        parse intent. By forcing an explicit <code>tool_calls</code> array with a schema, the
        contract is unambiguous and the harness can plan/parallelize/permit deterministically.
      </div>

      <Quiz
        question="What role does the tool’s result take when re-added to context?"
        options={['user', 'assistant', 'tool', 'system']}
        correct={2}
        explanation="Tool outputs are appended as role:'tool' messages, paired with the tool_call_id, so the model links result back to the request."
      />
    </>
  )
}