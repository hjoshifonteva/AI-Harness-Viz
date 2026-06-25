import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

const flow = [
  {
    label: 'external capability needed',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--text)' }}>“query the production metrics dashboard”</div>
        <div style={{ color: 'var(--text-dim)' }}>no built-in tool for this</div>
      </div>
    ),
  },
  {
    label: 'MCP server already connected',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--accent)' }}>▸ mcp server: “metrics” (stdio)</div>
        <div style={{ color: 'var(--text-muted)' }}>advertises tools + resources to harness</div>
      </div>
    ),
  },
  {
    label: 'harness registers its tools',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--success)' }}>added to tool registry:</div>
        <pre style={{ margin: '6px 0', fontSize: 12 }}>{`metrics_query(sql)     // tool
metrics_schema()      // tool
metrics://dash/q42   // resource`}</pre>
      </div>
    ),
  },
  {
    label: 'model calls it like any tool',
    render: () => (
      <div className="scalar" style={{ fontSize: 13 }}>
        <div style={{ color: 'var(--accent)' }}>tool_calls: [{`{ name: "metrics_query", input: {...} }`}]</div>
        <div style={{ color: 'var(--text-muted)', marginTop: 6 }}>harness forwards the call over the MCP protocol to the server, returns its reply.</div>
      </div>
    ),
  },
  {
    label: 'result re-enters the loop',
    render: () => (
      <div style={{ fontSize: 14 }}>
        <span style={{ color: 'var(--success)' }}>✓</span> <span style={{ color: 'var(--text-muted)' }}>opaque to the model that it was external — it's just another tool result in context.</span>
      </div>
    ),
  },
]

export default function Mcp() {
  return (
    <>
      <p>
        The Model Context Protocol (MCP) is a standard for plugging <strong>external</strong>
        tools, resources, and prompts into a harness. An MCP server (local process or remote)
        advertises capabilities; the harness registers them alongside built-in tools. The model
        can't tell a built-in from an MCP tool — both are just entries in the tool registry.
      </p>
      <Code>{`// .claude/mcp.json — declare a server
{
  "mcpServers": {
    "metrics": {
      "command": "npx",
      "args": ["@example/metrics-server"],
      "env": { "API_KEY": "***" }
    }
  }
}
// harness connects, lists capabilities, registers as tools.`}</Code>

      <StepPlayer
        badge="MCP"
        steps={flow}
        interval={1300}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>One protocol turns any service into first-class tools — no harness changes needed.</div>}
      />

      <div className="callout">
        <div className="label">the value of a protocol</div>
        A well-authored harness can gain a Postgres client, a bug tracker, a browser, a file
        system — all by connecting MCP servers, without shipping new code. Capability becomes
        configuration, not a release.
      </div>

      <Quiz
        question="From the model's perspective, calling an MCP-provided tool is:"
        options={['Different and slower than built-ins.', 'Identical to any other tool in the registry.', 'Forbidden by default.', 'Only allowed via subagents.']}
        correct={1}
        explanation="Both built-in and MCP tools appear as normal entries in the tool registry, so the model invokes them identically; the harness routes the call by name."
      />
    </>
  )
}