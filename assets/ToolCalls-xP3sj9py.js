import{j as e}from"./index-BgN4SF2G.js";import{S as s}from"./StepPlayer-nva0ez-t.js";import{C as t,Q as l}from"./ui-oUjorq-j.js";const a=[{label:"request → model",render:()=>e.jsxs("div",{className:"scalar",style:{fontSize:13},children:[e.jsx("div",{style:{color:"var(--text-dim)"},children:"// harness builds one API call"}),`model.call({
  messages: [...],
  tools: [{ name: "Bash", schema: {...} },
          { name: "Read", schema: {...} }]
})`]})},{label:"model returns structured call",render:()=>e.jsxs("div",{className:"scalar",style:{fontSize:13},children:[e.jsx("div",{style:{color:"var(--success)"},children:"// response — not prose, a tool_call object"}),`{
  "text": "Running the tests.",
  "tool_calls": [
    { "id": "call_9", "name": "Bash",
      "input": { "command": "npm test" } }
  ]
}`]})},{label:"harness parses + dispatches",render:()=>e.jsx("div",{className:"scalar",style:{fontSize:13},children:e.jsx("div",{style:{color:"var(--accent)"},children:`harness.dispatch(call_9)
  └─ looks up Bash in tool registry
  └─ validates input against schema
  └─ (permission gate — see next lesson)
  └─ executes...`})})},{label:"result returned as tool msg",render:()=>e.jsxs("div",{className:"scalar",style:{fontSize:13},children:[e.jsx("div",{style:{color:"var(--warn)"},children:"// result appended, not returned to user"}),`messages.append({
  role: "tool",
  tool_call_id: "call_9",
  content: "3 passed, 0 failed (1.4s)"
})
// → next model turn sees this result`]})},{label:"loop continues",render:()=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,fontSize:14},children:[e.jsx("span",{style:{color:"var(--success)"},children:"✓"}),e.jsx("span",{children:"tool result is now context — model decides next step, or stops."})]})}];function i(){return e.jsxs(e.Fragment,{children:[e.jsxs("p",{children:[`A tool call is the model's structured request to the harness: "run this named function with these arguments." The harness parses the JSON, matches the name to a registered tool, validates inputs against that tool's schema, runs it, and stuffs the output back into context as a `,e.jsx("code",{children:"tool"}),"-role message. The model never runs the function itself."]}),e.jsx(t,{children:`// tool schema the model sees — a strict JSON contract
{
  name: "Read",
  description: "Read a file from disk.",
  input_schema: {
    type: "object",
    properties: { path: { type: "string" } },
    required: ["path"],
  }
}`}),e.jsx(s,{badge:"tool_use",steps:a,footer:e.jsx("div",{style:{color:"var(--text-dim)",fontSize:13},children:"Structured in, structured out — prose is just one possible output channel."})}),e.jsxs("div",{className:"callout",children:[e.jsx("div",{className:"label",children:"why structured, not free text"}),"If the model wrote ",e.jsx("code",{children:"“please run npm test”"})," as prose, the harness would have to parse intent. By forcing an explicit ",e.jsx("code",{children:"tool_calls"})," array with a schema, the contract is unambiguous and the harness can plan/parallelize/permit deterministically."]}),e.jsx(l,{question:"What role does the tool’s result take when re-added to context?",options:["user","assistant","tool","system"],correct:2,explanation:"Tool outputs are appended as role:'tool' messages, paired with the tool_call_id, so the model links result back to the request."})]})}export{i as default};
