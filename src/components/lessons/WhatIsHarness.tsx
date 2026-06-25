import { Code, Chip } from '../ui'
import { Quiz } from '../Quiz'

export default function WhatIsHarness() {
  return (
    <>
      <p>
        A raw LLM is stateless and inert: feed it a string, get a string back. It can't read your
        filesystem, run commands, or remember yesterday. An <strong>agent harness</strong> is the
        software shell wrapped around the model that converts it into something that can act over
        many turns in your environment.
      </p>
      <p>Three layers, bottom to top:</p>
      <ul>
        <li><strong>Model</strong> — the language model itself. Token in, token out. No tools, no state.</li>
        <li><strong>Harness</strong> — the program that owns the loop: it assembles the prompt, sends it, parses the model's output, executes any tool calls it requested, appends the results, and loops.</li>
        <li><strong>Tools &amp; environment</strong> — functions the harness exposes to the model (read file, run command, search) plus the filesystem, terminals, and services the harness touches.</li>
      </ul>

      <div className="callout">
        <div className="label">key idea</div>
        The model never touches your disk directly. Every side effect — every file write, every
        shell command — is executed by the <em>harness</em> in response to a structured request
        the model emitted. The harness is the one with hands.
      </div>

      <h2>Anatomy of one request</h2>
      <Code>{`# what the harness assembles for a single model call:
request = {
  model: "claude-...",
  system: "You are Claude Code...",     # fixed role + rules
  tools: [Read, Edit, Bash, ...],        # schema of allowed tools
  messages: [
    { role: "user", content: "fix the bug" },
    ...prior turns...,                   # context built so far
  ],
}

# the model returns structured output, not just prose:
response = {
  text: "I'll read the file first.",
  tool_calls: [{ name: "Read", input: { path: "auth.ts" } }],
}

# harness executes Read -> appends result -> loops
`}</Code>

      <h2>What the harness owns</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '16px 0' }}>
        <Chip k="loop" v="decide → act → observe" />
        <Chip k="context" v="token window mgmt" />
        <Chip k="tools" v="registry + execution" />
        <Chip k="permissions" v="gate dangerous ops" />
        <Chip k="memory" v="persist across sessions" />
      </div>
      <p>
        The rest of this course takes each of those apart. The next lesson steps through the loop
        itself so you can watch one full reasoning cycle run.
      </p>

      <Quiz
        question="Who actually performs a side effect (e.g. writing a file) in an agent harness?"
        options={['The LLM, directly.', 'The harness, in response to a tool call the model emitted.', 'The operating system autonomously.', 'The model provider’s servers.']}
        correct={1}
        explanation="The model only emits a structured tool-call request; the harness decides whether to permit it and executes it. The model has no direct access to your environment."
      />
    </>
  )
}