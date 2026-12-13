import { useEffect, useState } from 'react';
import { LR_BUDGET, PRS, type Pr } from './data';
import {
  IconCheck,
  IconFlask,
  IconLock,
  IconPlay,
  IconPullRequest,
  IconReset,
  IconX,
} from './icons';

type Phase = 'idle' | 'running' | 'done';

function Status({ state }: { state: 'ok' | 'bad' | 'pend' }) {
  const label = state === 'ok' ? 'pass' : state === 'bad' ? 'fail' : 'pending';
  return (
    <span
      className={state === 'ok' ? 'st st-ok' : state === 'bad' ? 'st st-bad' : 'st st-pend'}
      role='img'
      aria-label={label}
    >
      {state === 'ok' ? (
        <IconCheck size={13} />
      ) : state === 'bad' ? (
        <IconX size={13} />
      ) : (
        <span className='pend-dot' />
      )}
    </span>
  );
}

export function PrPanel() {
  const [prId, setPrId] = useState(PRS[0].id);
  const pr: Pr = PRS.find((p) => p.id === prId) ?? PRS[0];
  const [phase, setPhase] = useState<Phase>('idle');
  const [resolved, setResolved] = useState(0);
  const [merged, setMerged] = useState(false);

  useEffect(() => {
    if (phase !== 'running') return;
    if (resolved >= pr.tasks.length) {
      setPhase('done');
      return;
    }
    const t = window.setTimeout(() => setResolved((r) => r + 1), 340);
    return () => window.clearTimeout(t);
  }, [phase, resolved, pr]);

  useEffect(() => {
    setPhase('idle');
    setResolved(0);
    setMerged(false);
  }, [prId]);

  const n = pr.tasks.length;
  const basePass = pr.tasks.filter((t) => t.base).length;
  const editPass = pr.tasks.filter((t) => t.edit).length;
  const pct = (k: number) => Math.round((k / n) * 1000) / 10;
  const basePct = pct(basePass);
  const editPct = pct(editPass);
  const delta = Math.round((editPct - basePct) * 10) / 10;
  const deltaStr = (delta > 0 ? '+' : '') + String(delta).replace('-', '−');
  const lrOver = pr.lr > LR_BUDGET;
  const passed = !lrOver && editPct > basePct;
  const revealed = (i: number) => phase === 'done' || i < resolved;

  const start = () => {
    setResolved(0);
    setMerged(false);
    setPhase('running');
  };
  const reset = () => {
    setPhase('idle');
    setResolved(0);
    setMerged(false);
  };

  return (
    <section id='demo' className='section'>
      <div className='wrap'>
        <h2>The gate, live</h2>
        <p className='section-sub'>
          Pick a pull request that touches a skill file. SkillGate runs the edited skill on the
          repo's held-out task set under deterministic verifiers, and only a strict improvement can
          merge. Try all three: one edit helps, one quietly regresses, one blows the learning-rate
          budget.
        </p>

        <div className='pr-chips' role='group' aria-label='Choose a pull request'>
          {PRS.map((p) => (
            <button
              key={p.id}
              type='button'
              className={p.id === prId ? 'chip chip-on' : 'chip'}
              aria-pressed={p.id === prId}
              onClick={() => setPrId(p.id)}
            >
              <IconPullRequest size={13} /> #{p.number} · {p.short}
            </button>
          ))}
        </div>

        <div className='demo-grid'>
          <div className='card'>
            <div className='pr-title'>
              <IconPullRequest size={16} />
              <span>{pr.title}</span>
            </div>
            <p className='pr-meta'>
              {pr.repo} #{pr.number} · opened by <b>{pr.author}</b> · branch{' '}
              <code>{pr.branch}</code>
            </p>

            <div className='file-head'>{pr.file}</div>
            <div className='diff' role='region' aria-label={'Proposed diff to ' + pr.file}>
              {pr.diff.map((l, i) => (
                <div key={i} className={'dl dl-' + l.kind}>
                  <span className='dl-sign'>
                    {l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ' '}
                  </span>
                  <span>{l.text}</span>
                </div>
              ))}
            </div>

            <div className='lr'>
              <div className='lr-head'>
                <span>Textual learning-rate budget</span>
                <b className={lrOver ? 'lr-over' : ''}>
                  {pr.lr} / {LR_BUDGET} tokens changed
                </b>
              </div>
              <div className='lr-bar'>
                <div
                  style={{
                    width: Math.min(100, (pr.lr / LR_BUDGET) * 100) + '%',
                    background: lrOver ? '#F87171' : '#5B8CFF',
                  }}
                />
              </div>
              {lrOver && (
                <p className='lr-note'>
                  This edit is {(pr.lr / LR_BUDGET).toFixed(1)}× the budget — the gate blocks it
                  before spending a single validation run.
                </p>
              )}
            </div>
          </div>

          <div className='card'>
            <div className='run-head'>
              <IconFlask size={18} /> Held-out validation
            </div>
            <p className='run-sub'>
              {n} recurring repo tasks · deterministic verifiers · fixed seeds
            </p>

            <div className='score-row'>
              <div className='score'>
                <div className='lbl'>main @ HEAD</div>
                <div className='val'>{basePct}%</div>
                <div className='sub' style={{ color: '#A9B7C9' }}>
                  {basePass}/{n} tasks passing
                </div>
              </div>
              <div className='score'>
                <div className='lbl'>this PR's skill</div>
                <div className='val'>
                  {lrOver
                    ? '—'
                    : phase === 'done'
                      ? editPct + '%'
                      : phase === 'running'
                        ? <span className='running-lbl'>{resolved}/{n}</span>
                        : '—'}
                </div>
                <div className='sub'>
                  {lrOver ? (
                    <span className='delta-bad'>blocked pre-run</span>
                  ) : phase === 'done' ? (
                    <span className={delta > 0 ? 'delta-ok' : delta < 0 ? 'delta-bad' : 'delta-tie'}>
                      {deltaStr} pts vs main · {editPass}/{n} tasks
                    </span>
                  ) : phase === 'running' ? (
                    <span style={{ color: '#9FB6E8' }}>running under verifiers…</span>
                  ) : (
                    <span style={{ color: '#7E90AC' }}>not run yet</span>
                  )}
                </div>
              </div>
            </div>

            <div className='task-cols'>
              <span>held-out task · verifier</span>
              <span>main</span>
              <span>PR</span>
            </div>
            <ul className='tasks'>
              {pr.tasks.map((t, i) => (
                <li className='task' key={t.name}>
                  <div>
                    <span className='task-name'>{t.name}</span>
                    <span className='task-ver'>{t.verifier}</span>
                  </div>
                  <Status state={t.base ? 'ok' : 'bad'} />
                  <Status state={revealed(i) ? (t.edit ? 'ok' : 'bad') : 'pend'} />
                </li>
              ))}
            </ul>

            <div aria-live='polite'>
              {lrOver ? (
                <div className='verdict verdict-bad'>
                  <IconLock size={18} />
                  <span>
                    <strong>Merge blocked before spend.</strong> The edit exceeds the textual
                    learning-rate budget ({pr.lr} vs {LR_BUDGET} tokens). Split it into bounded
                    add/delete/replace steps and resubmit.
                  </span>
                </div>
              ) : phase === 'idle' ? (
                <div className='verdict verdict-wait'>
                  <IconFlask size={18} />
                  <span>
                    Held-out validation has not run — the merge gate is <strong>pending</strong>.
                  </span>
                </div>
              ) : phase === 'running' ? (
                <div className='verdict verdict-wait'>
                  <span className='spin' />
                  <span>
                    Running the edited skill on {n} held-out tasks under deterministic verifiers…
                  </span>
                </div>
              ) : passed ? (
                <div className='verdict verdict-ok'>
                  <IconCheck size={18} />
                  <span>
                    <strong>Checks passed — merge allowed.</strong> Strict improvement on the
                    held-out set: {basePct}% → {editPct}% ({deltaStr} pts).
                  </span>
                </div>
              ) : (
                <div className='verdict verdict-bad'>
                  <IconX size={18} />
                  <span>
                    <strong>Merge blocked — skill regression.</strong> Held-out score moved {basePct}%{' '}
                    → {editPct}% ({deltaStr} pts). The edit was copied to the rejected-edit buffer.
                  </span>
                </div>
              )}
            </div>

            <div className='run-actions'>
              {lrOver ? (
                <button className='btn btn-primary' type='button' disabled>
                  <IconLock size={15} /> Run blocked — over budget
                </button>
              ) : (
                <button
                  className='btn btn-primary'
                  type='button'
                  onClick={start}
                  disabled={phase === 'running'}
                >
                  <IconPlay size={15} />{' '}
                  {phase === 'done' ? 'Re-run validation' : 'Run held-out validation'}
                </button>
              )}
              {phase === 'done' && !merged && (
                <button className='btn btn-secondary' type='button' onClick={reset}>
                  <IconReset size={15} /> Reset
                </button>
              )}
              {phase === 'done' && passed && !merged && (
                <button className='btn btn-merge' type='button' onClick={() => setMerged(true)}>
                  <IconCheck size={15} /> Merge pull request
                </button>
              )}
              {merged && (
                <div className='verdict verdict-ok'>
                  <IconCheck size={18} />
                  <span>
                    <strong>Merged.</strong> The skill file's history stays monotone: {basePct}% →{' '}
                    {editPct}%.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
