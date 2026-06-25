# AI Harness Viz

An interactive tutorial that visualizes how an **AI agent harness** (think Claude Code)
actually works — the loop, the context window, tool calls, permissions, hooks, slash commands
& skills, subagents, persistent memory, and the Model Context Protocol.

Inspired by the visual, step-through teaching style of
[brrrviz.com](https://brrrviz.com/) (which teaches GPU programming) — rebuilt here for
agent-harness concepts with React + Vite + TypeScript.

## What's inside

Eight chapters, each a step-through or interactive lesson with a quiz at the end:

1. **The Agent Loop** — think → act → observe, and why the loop ends.
2. **Context & Memory** — the window fills up; compaction summarizes older turns.
3. **Tool Use** — structured tool calls, and the permission gate (allow / ask / deny).
4. **Hooks** — your code that fires at harness lifecycle checkpoints.
5. **Commands & Skills** — reusable prompt templates on a hotkey.
6. **Subagents** — isolated context windows for parallel work + context budgeting.
7. **Persistent Memory** — facts written to disk that survive a session restart.
8. **MCP** — plugging external tools/resources in via one standard protocol.

Everything is **simulated** — no real LLM calls, no credentials. Pure front-end.

## Stack

- React 18 + TypeScript
- Vite 5
- React Router (HashRouter — works on static hosts like GitHub Pages)
- Light / dark / system theme via `data-theme` + `localStorage`
- Inter + JetBrains Mono

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the build locally
```

## Deploy to GitHub Pages

The site is deployed from an orphan `gh-pages` branch containing only the built `dist/`.
`base: './'` in `vite.config.ts` + `HashRouter` make nested lesson routes work under the
`/AI-Harness-Viz/` subpath.

One-time (already configured in this repo):

```bash
npm install               # installs the gh-pages tool
npm run deploy            # builds + pushes dist/ to the gh-pages branch
```

Then in the GitHub repo: **Settings → Pages → Source = Deploy from a branch → `gh-pages` /
`/(root)`**. Live at <https://hjoshifonteva.github.io/AI-Harness-Viz>.

## Route structure

```
/                         landing
/:chapter/:lesson         a lesson (e.g. /agent-loop/the-loop)
```

Chapters and lessons are declared in [`src/curriculum.ts`](src/curriculum.ts); each lesson is a
React component under [`src/components/lessons/`](src/components/lessons).