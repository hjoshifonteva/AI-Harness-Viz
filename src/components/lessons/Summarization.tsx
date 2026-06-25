import { StepPlayer } from '../StepPlayer'
import { Quiz } from '../Quiz'
import { Code } from '../ui'

// before: many verbose turns. after: folded into one summary block.
const BEFORE = [
  'user: build the auth endpoint',
  'asst: reading router.ts…',
  'tool: 412 lines of router.ts',
  'asst: reading user.ts…',
  'tool: 233 lines of user.ts',
  'asst: adding middleware…',
  'tool: Edit applied',
  'asst: running tests…',
  'tool: 88 lines of test output (2 fail)',
  'asst: fixing the 2 failures…',
]

const AFTER = [
  'summary: Built /auth POST endpoint. Added auth middleware in router.ts + user.ts. Tests: 2 failures fixed (token expiry, missing 401). All passing.',
  'user: now add rate limiting',  // recent turn preserved verbatim
]

function fold(i: number) {
  const compacting = i >= BEFORE.length - 2
  if (!compacting) {
    return (
      <div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>
          BEFORE · {BEFORE.slice(0, i + 1).length} entries · {(BEFORE.slice(0, i + 1).length * 220).toLocaleString()} tokens (approx)
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {BEFORE.slice(0, i + 1).map((t, j) => (
            <div key={j} className="scalar" style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{t}</div>
          ))}
        </div>
      </div>
    )
  }
  // show summary replacing older turns
  const recentKept = AFTER[1]
  return (
    <div>
      <div style={{ fontSize: 12, color: 'var(--success)', marginBottom: 10, fontFamily: "'JetBrains Mono', monospace" }}>
        AFTER compaction · {AFTER.length + 0} entries · ~480 tokens
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ padding: '10px 12px', border: '1px solid var(--accent)', background: 'var(--accent-soft)', borderRadius: 7, color: 'var(--text)' }}>
          <div style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 700, marginBottom: 4 }}>⟳ SUMMARY (folds {BEFORE.length} older turns)</div>
          <div className="scalar" style={{ fontSize: 13 }}>{AFTER[0]}</div>
        </div>
        <div className="scalar" style={{ fontSize: 13, color: 'var(--text)' }}>{recentKept}</div>
      </div>
    </div>
  )
}

const LABELS = [
  ...BEFORE.map((_, i) => `accumulate · ${i + 1}`),
  'compact → summarize',
  'recent turn preserved',
]

export default function Summarization() {
  return (
    <>
      <p>
        When the window fills, the harness doesn't reboot — it <strong>compacts</strong>. It runs a
        dedicated summarization pass over the older portion of the conversation and replaces those
        messages with a single summary message, preserving the <em>most recent</em> turns
        verbatim. The model's reasoning continues as if it remembers, but the token bill drops
        sharply.
      </p>
      <Code>{`# pseudo: compaction pass triggered near the limit
if tokens(context) > threshold:
    old, recent = split(context, keep_last_n=6)
    summary = model.summarize(old)          # small dedicated call
    context = [summary_message] + recent    # recent kept verbatim`}</Code>

      <StepPlayer
        badge="compaction"
        steps={LABELS.map((l, i) => ({ label: l, render: () => fold(i < BEFORE.length ? i : BEFORE.length - 1 + (i - BEFORE.length + 1)) }))}
        interval={700}
        footer={<div style={{ color: 'var(--text-dim)', fontSize: 13 }}>Older turns compress into one summary; recent turns stay untouched.</div>}
      />

      <div className="callout">
        <div className="label">tradeoff</div>
        Summarization is lossy. Specifics — exact file content, exact error strings — may blur.
        A harness keeps the newest window untouched so the active reasoning still has crisp detail.
        If you re-need dropped detail, re-fetch it with a tool call.
      </div>

      <Quiz
        question="During compaction, what happens to the most recent turns?"
        options={['They are dropped.', 'They are summarized.', 'They are kept verbatim.', 'They are encrypted.']}
        correct={2}
        explanation="Only the older portion is folded into a summary; the last handful of turns travel intact so the model keeps crisp, current detail."
      />
    </>
  )
}