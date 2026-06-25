import{j as e}from"./index-BgN4SF2G.js";import{C as t,a as s,Q as o}from"./ui-oUjorq-j.js";function a(){return e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:["A raw LLM is stateless and inert: feed it a string, get a string back. It can't read your filesystem, run commands, or remember yesterday. An ",e.jsx("strong",{children:"agent harness"})," is the software shell wrapped around the model that converts it into something that can act over many turns in your environment."]}),e.jsx("p",{children:"Three layers, bottom to top:"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Model"})," — the language model itself. Token in, token out. No tools, no state."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Harness"})," — the program that owns the loop: it assembles the prompt, sends it, parses the model's output, executes any tool calls it requested, appends the results, and loops."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Tools & environment"})," — functions the harness exposes to the model (read file, run command, search) plus the filesystem, terminals, and services the harness touches."]})]}),e.jsxs("div",{className:"callout",children:[e.jsx("div",{className:"label",children:"key idea"}),"The model never touches your disk directly. Every side effect — every file write, every shell command — is executed by the ",e.jsx("em",{children:"harness"})," in response to a structured request the model emitted. The harness is the one with hands."]}),e.jsx("h2",{children:"Anatomy of one request"}),e.jsx(t,{children:`# what the harness assembles for a single model call:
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
`}),e.jsx("h2",{children:"What the harness owns"}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8,margin:"16px 0"},children:[e.jsx(s,{k:"loop",v:"decide → act → observe"}),e.jsx(s,{k:"context",v:"token window mgmt"}),e.jsx(s,{k:"tools",v:"registry + execution"}),e.jsx(s,{k:"permissions",v:"gate dangerous ops"}),e.jsx(s,{k:"memory",v:"persist across sessions"})]}),e.jsx("p",{children:"The rest of this course takes each of those apart. The next lesson steps through the loop itself so you can watch one full reasoning cycle run."}),e.jsx(o,{question:"Who actually performs a side effect (e.g. writing a file) in an agent harness?",options:["The LLM, directly.","The harness, in response to a tool call the model emitted.","The operating system autonomously.","The model provider’s servers."],correct:1,explanation:"The model only emits a structured tool-call request; the harness decides whether to permit it and executes it. The model has no direct access to your environment."})]})}export{a as default};
