import { useEffect, useState } from 'react';
import { PRS, pct } from './data';
import { Bot, Check, Cross, Logo, Person } from './icons';

type Phase = 'idle' | 'running' | 'done';

function ResIcon({ r }: { r: 'pass' | 'fail' }) {
  return r === 'pass' ? <Check size={15} /> : <Cross size={15} />;
}

export default function CheckDemo() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [shown, setShown] = useState(0);
  const [merged, setMerged] = useState(false);
  const pr = PRS[idx];

  useEffect(() => {
    if (phase !== 'running') return;
    if (shown >= pr.tasks.length) {
      setPhase('done');
      return;
    }
    const t = window.setTimeout(() => setShown((s) => s + 1), 180);
    return () => window.clearTimeout(t);
  }, [phase, shown, pr]);

  const select = (i: number) => {
    if (i === idx) return;
    setIdx(i);
    setPhase('idle');
    setShown(0);
    setMerged(false);
  };

  const run = () => {
    setPhase('running');
    setShown(0);
    setMerged(false);
  };

  const over = pr.tokens > pr.budget;
  const d = ((pr.candPass - pr.basePass) / pr.total) * 100;

  const pill =
    phase === 'idle'
      ? { cls: 'pill-queued', text: 'Queued' }
      : phase === 'running'
        ? { cls: 'pill-run', text: 'Running' }
        : merged
          ? { cls: 'pill-merged', text: 'Merged' }
          : pr.verdict === 'pass'
            ? { cls: 'pill-pass', text: 'Passed' }
            : { cls: 'pill-fail', text: 'Failed' };

  return (
    <section className="section" id="demo">
      <div className="container">
        <div className="sec-head">
          <p className="kicker">Live check</p>
          <h2>Score a skill edit before it merges</h2>
          <p>
            Pick a pull request that edits an agent skill. SkillGate runs the edited skill on the
            repo's held-out task set under deterministic verifiers, then gates the merge on the
            result.
          </p>
        </div>

        <div className="demo-grid">
          <aside className="pr-list" aria-label="Pull requests editing skill files">
            {PRS.map((p, i) => (
              <button
                key={p.num}
                type="button"
                className={i === idx ? 'pr-item sel' : 'pr-item'}
                onClick={() => select(i)}
                aria-pressed={i === idx}
              >
                <span className="pr-item-top">
                  <span className="mono pr-num">#{p.num}</span>
                  <span className="pr-title">{p.title}</span>
                  <span
                    className={p.verdict === 'pass' ? 'dot dot-pass' : 'dot dot-fail'}
                    title={p.verdict === 'pass' ? 'Check passes' : 'Check blocks the merge'}
                  />
                </span>
                <span className="pr-item-meta">
                  <span className="who">
                    {p.kind === 'agent' ? <Bot /> : <Person />} {p.author}
                  </span>
                  <span className="mono file">{p.file}</span>
                </span>
              </button>
            ))}
            <p className="pr-note">
              All three PRs edit files your agents read on every run. Only edits that strictly
              improve the held-out score can merge.
            </p>
          </aside>

          <div className="panel">
            <div className="panel-head">
              <span className="panel-title">
                <Logo size={18} />
                SkillGate
                <span className="mono">/ held-out-validation</span>
              </span>
              <span className="head-right">
                <span className="tag-req">Required</span>
                <span className={`pill ${pill.cls}`}>{pill.text}</span>
              </span>
            </div>

            <div className="panel-meta">
              <span className="mono">{pr.branch}</span>
              <span className="dim">into</span>
              <span className="mono">main</span>
              <span className="dim">·</span>
              <span className="mono file">{pr.file}</span>
              <span className="dim">·</span>
              <span className="who">
                {pr.kind === 'agent' ? <Bot /> : <Person />} {pr.author}
              </span>
            </div>

            <div className="diff">
              <div className="diff-head">Proposed edit — bounded add / delete / replace</div>
              {pr.diff.map((l, i) => (
                <div key={i} className={`dl dl-${l.kind}`}>
                  <span className="dl-sign" aria-hidden="true">
                    {l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ' '}
                  </span>
                  <span className="dl-text">{l.text}</span>
                </div>
              ))}
            </div>

            <div className="meter-block">
              <div className="meter-labels">
                <span>Textual learning-rate budget</span>
                <span className={`mono ${over ? 'bad' : 'ok'}`}>
                  {pr.tokens} / {pr.budget} changed tokens
                </span>
              </div>
              <div className="meter">
                <div
                  className={over ? 'meter-fill over' : 'meter-fill'}
                  style={{ width: `${Math.min(100, (pr.tokens / pr.budget) * 100)}%` }}
                />
              </div>
              {over && (
                <p className="meter-warn">
                  Budget exceeded — a single PR can't rewrite the whole skill at once.
                </p>
              )}
            </div>

            <div className="run-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={run}
                disabled={phase === 'running'}
              >
                {phase === 'running'
                  ? `Scoring task ${Math.min(shown + 1, pr.tasks.length)} / ${pr.tasks.length}…`
                  : phase === 'done'
                    ? 'Re-run held-out validation'
                    : 'Run held-out validation'}
              </button>
              {phase === 'running' && (
                <div className="meter">
                  <div className="meter-fill" style={{ width: `${(shown / pr.tasks.length) * 100}%` }} />
                </div>
              )}
            </div>

            {phase === 'idle' ? (
              <div className="tasks-empty">
                <p>
                  <strong>Held-out set:</strong> 28 recurring tasks mined from this repo's own
                  history — triage, routing, labeling, rollback drafts — scored by deterministic,
                  fixed-seed verifiers. No model-as-judge.
                </p>
                <p className="dim">Run the check to score the edited skill against main.</p>
              </div>
            ) : (
              <div className="tasks-box">
                <div className="task-head">
                  <span>Task</span>
                  <span className="th-right">
                    <span>main</span>
                    <span>this PR</span>
                  </span>
                </div>
                {pr.tasks.slice(0, shown).map((t, i) => (
                  <div key={i} className="task-row">
                    <span className="task-name">
                      <span>{t.name}</span>
                      <span className="verifier">{t.verifier}</span>
                    </span>
                    <span className="task-res">
                      <span className={`res ${t.base === 'pass' ? 'r-pass' : 'r-fail'}`}>
                        <ResIcon r={t.base} />
                      </span>
                      <span
                        className={`res ${t.cand === 'pass' ? 'r-pass' : 'r-fail'}${
                          t.base !== t.cand ? (t.cand === 'pass' ? ' flip-good' : ' flip-bad') : ''
                        }`}
                      >
                        <ResIcon r={t.cand} />
                      </span>
                    </span>
                  </div>
                ))}
                {phase === 'running' && (
                  <div className="task-running">
                    <span className="spinner" /> scoring under deterministic verifiers…
                  </div>
                )}
                {phase === 'done' && (
                  <div className="tasks-foot">
                    Showing 8 of 28 held-out tasks · fixed seeds, reproducible scores
                  </div>
                )}
              </div>
            )}

            {phase === 'done' && (
              <>
                <div className="scores" aria-live="polite">
                  <div className="stat">
                    <span className="stat-label">main · current skill</span>
                    <span className="stat-num">{pct(pr.basePass, pr.total)}%</span>
                    <span className="stat-sub">
                      {pr.basePass}/{pr.total} tasks pass
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">this PR · edited skill</span>
                    <span className="stat-num">{pct(pr.candPass, pr.total)}%</span>
                    <span className="stat-sub">
                      {pr.candPass}/{pr.total} tasks pass
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Δ held-out</span>
                    <span className={`stat-num ${d > 0 ? 'good' : d < 0 ? 'bad' : ''}`}>
                      {d > 0 ? '+' : ''}
                      {d.toFixed(1)} pts
                    </span>
                    <span className="stat-sub">
                      {d > 0 ? 'strict improvement' : d < 0 ? 'regression' : 'no change'}
                    </span>
                  </div>
                </div>

                <div
                  className={pr.verdict === 'pass' ? 'verdict verdict-pass' : 'verdict verdict-fail'}
                  role="status"
                >
                  <div className="v-title">
                    {pr.verdict === 'pass' ? <Check size={18} /> : <Cross size={18} />}
                    {pr.verdict === 'pass'
                      ? merged
                        ? 'Merged — skill history stays monotone'
                        : 'Merge allowed — strict improvement on the held-out set'
                      : 'Merge blocked — skill regression detected'}
                  </div>
                  <ul className="v-reasons">
                    {pr.reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                  <div className="v-actions">
                    {pr.verdict === 'pass' ? (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setMerged(true)}
                        disabled={merged}
                      >
                        {merged ? 'Merged' : 'Merge pull request'}
                      </button>
                    ) : (
                      <button type="button" className="btn btn-blocked" disabled>
                        Merge blocked by required check
                      </button>
                    )}
                    {pr.verdict === 'fail' && (
                      <span className="v-note">Edit copied to the rejected-edit buffer ↓</span>
                    )}
                  </div>
                </div>
              </>
            )}

            <p className="without">
              <b>Without SkillGate:</b> {pr.without}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
