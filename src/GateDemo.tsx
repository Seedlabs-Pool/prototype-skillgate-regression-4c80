import { useEffect, useRef, useState } from 'react';
import { PRS, BUFFER_SEED } from './data';
import type { BufferEntry, PullRequest, TaskResult } from './data';
import { IconCheck, IconX, IconPlay, IconMerge, IconClock, IconFlask } from './icons';

type RunState = 'idle' | 'running' | 'done';

const passCount = (pr: PullRequest, key: 'base' | 'edit') => pr.tasks.filter(t => t[key] === 'pass').length;
const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n * 1000) / d) / 10);

function verdictOf(pr: PullRequest) {
  if (pr.tasks.length === 0 || pr.budgetUsed > pr.budgetMax) return { kind: 'budget' as const };
  const b = passCount(pr, 'base');
  const e = passCount(pr, 'edit');
  const total = pr.tasks.length;
  const fixed = pr.tasks.filter(t => t.base === 'fail' && t.edit === 'pass').length;
  const regressed = pr.tasks.filter(t => t.base === 'pass' && t.edit === 'fail').length;
  return { kind: e > b ? ('pass' as const) : ('regression' as const), b, e, total, fixed, regressed };
}

function ResPill({ label, r, show, live = false }: { label: string; r: TaskResult; show: boolean; live?: boolean }) {
  if (!show) {
    return <span className={live ? 'pill pill-wait pill-live' : 'pill pill-wait'}>{live ? '···' : '—'}</span>;
  }
  return (
    <span className={r === 'pass' ? 'pill pill-pass' : 'pill pill-fail'}>
      {r === 'pass' ? <IconCheck size={12} /> : <IconX size={12} />} {label}
    </span>
  );
}

export default function GateDemo() {
  const [prIdx, setPrIdx] = useState(0);
  const [run, setRun] = useState<Record<number, RunState>>({});
  const [prog, setProg] = useState<Record<number, number>>({});
  const [merged, setMerged] = useState<Record<number, boolean>>({});
  const [buffer, setBuffer] = useState<BufferEntry[]>(BUFFER_SEED);
  const [justAdded, setJustAdded] = useState<number | null>(null);
  const appended = useRef<Set<number>>(new Set());

  const pr = PRS[prIdx];
  const state: RunState = run[pr.id] ?? 'idle';
  const resolved = prog[pr.id] ?? 0;
  const v = verdictOf(pr);
  const over = pr.budgetUsed > pr.budgetMax;
  const showVerdict = v.kind === 'budget' || state === 'done';

  useEffect(() => {
    if (state !== 'running') return;
    if (resolved >= pr.tasks.length) {
      const t = setTimeout(() => setRun(s => ({ ...s, [pr.id]: 'done' })), 420);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setProg(m => ({ ...m, [pr.id]: (m[pr.id] ?? 0) + 1 })), 280 + Math.random() * 220);
    return () => clearTimeout(t);
  }, [state, resolved, pr]);

  useEffect(() => {
    if (state !== 'done' || v.kind !== 'regression') return;
    if (appended.current.has(pr.id)) return;
    appended.current.add(pr.id);
    const entry: BufferEntry = {
      pr: pr.id,
      title: pr.title,
      author: pr.author,
      when: 'just now',
      reason: 'Regression',
      detail: `${pct(v.b, v.total)}% → ${pct(v.e, v.total)}% · ${v.regressed} task${v.regressed === 1 ? '' : 's'} regressed`,
    };
    setBuffer(b => [entry, ...b]);
    setJustAdded(pr.id);
  }, [state, v, pr]);

  const startRun = () => {
    setRun(s => ({ ...s, [pr.id]: 'running' }));
    setProg(m => ({ ...m, [pr.id]: 0 }));
  };

  const tabChip = (p: PullRequest) => {
    if (merged[p.id]) return <span className='chip chip-pass'>merged</span>;
    const st = run[p.id] ?? 'idle';
    if (st === 'done') {
      const vd = verdictOf(p);
      return vd.kind === 'pass' ? <span className='chip chip-pass'>pass</span> : <span className='chip chip-fail'>blocked</span>;
    }
    if (verdictOf(p).kind === 'budget') return <span className='chip chip-warn'>blocked</span>;
    return null;
  };

  return (
    <div>
      <div className='tabs' role='tablist' aria-label='Example pull requests'>
        {PRS.map((p, i) => (
          <button
            key={p.id}
            type='button'
            role='tab'
            aria-selected={i === prIdx}
            className={i === prIdx ? 'tab tab-on' : 'tab'}
            onClick={() => setPrIdx(i)}
          >
            <span className='mono tab-id'>#{p.id}</span>
            <span>{p.tabLabel}</span>
            {tabChip(p)}
          </button>
        ))}
      </div>

      <div className='card pr-head'>
        <div className='pr-title-row'>
          <h3 className='pr-title'>{pr.title}</h3>
          <span className={pr.authorKind === 'agent' ? 'chip chip-agent' : 'chip chip-warn'}>
            {pr.authorKind === 'agent' ? 'agent edit' : 'human edit'}
          </span>
        </div>
        <div className='pr-meta mono'>{pr.repo} · {pr.file} · branch {pr.branch} · by {pr.author}</div>
      </div>

      <div className='pr-grid'>
        <div>
          <div className='card diff-card'>
            <div className='diff-head mono'>
              <span>{pr.file}</span>
              <span className='muted'>{pr.diffStat}</span>
            </div>
            <div className='diff'>
              {pr.diff.map((l, i) => (
                <div key={i} className={'dl dl-' + l.kind}>
                  <span className='dl-sign'>{l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ' '}</span>
                  <span>{l.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className='card budget'>
            <div className='budget-head'>
              <span>Textual learning-rate budget</span>
              <span className='mono' style={{ color: over ? '#FF9B9B' : '#C6D3E6' }}>
                {pr.budgetUsed.toLocaleString()} / {pr.budgetMax} tokens
              </span>
            </div>
            <div className='meter'>
              <div
                className='meter-fill'
                style={{
                  width: Math.min(100, (pr.budgetUsed / pr.budgetMax) * 100) + '%',
                  background: over ? '#FF7A7A' : 'linear-gradient(90deg,#6E8EF7,#9DB8FF)',
                }}
              />
            </div>
            <p className='budget-note'>
              {over
                ? 'Over budget — rejected before any validation compute is spent. Split into bounded add / delete / replace edits.'
                : 'Caps how much one edit may change the skill — small steps, like a low learning rate.'}
            </p>
          </div>
        </div>

        <div>
          <div className='card run-card'>
            <div className='run-head'>
              <div>
                <div className='run-title'>
                  <IconFlask size={15} /> Held-out validation{pr.tasks.length > 0 ? ' · ' + pr.tasks.length + ' tasks' : ''}
                </div>
                <div className='run-sub'>deterministic verifiers · same seed on every run</div>
              </div>
              {pr.tasks.length > 0 && state === 'idle' && (
                <button type='button' className='btn btn-primary btn-sm' onClick={startRun} data-cta='run-validation'>
                  <IconPlay size={13} /> Run validation
                </button>
              )}
              {state === 'running' && (
                <span className='chip chip-warn mono'>running {resolved}/{pr.tasks.length}</span>
              )}
              {state === 'done' && (
                <span className={v.kind === 'pass' ? 'chip chip-pass mono' : 'chip chip-fail mono'}>
                  {v.kind === 'pass' ? 'passed' : 'blocked'}
                </span>
              )}
              {pr.tasks.length === 0 && <span className='chip chip-warn mono'>budget check</span>}
            </div>
            {pr.tasks.length > 0 ? (
              <div className='tasks'>
                {pr.tasks.map((t, i) => {
                  const done = state === 'done' || i < resolved;
                  const live = state === 'running' && i === resolved;
                  return (
                    <div key={t.name} className={live ? 'task task-live' : 'task'}>
                      <div className='task-main'>
                        <div className='task-name'>{i + 1}. {t.name}</div>
                        <div className='task-ver mono'>{t.verifier}</div>
                      </div>
                      <div className='task-res'>
                        <ResPill label='base' r={t.base} show={true} />
                        <ResPill label='edit' r={t.edit} show={done} live={live} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className='tasks-empty'>
                No validation compute spent — this edit was rejected at the budget check, before a single task ran.
              </div>
            )}
          </div>

          {showVerdict && (
            <div
              className={'verdict ' + (v.kind === 'pass' ? 'v-pass' : v.kind === 'regression' ? 'v-fail' : 'v-warn')}
              role='status'
              aria-live='polite'
            >
              <span className='ic'>{v.kind === 'pass' ? <IconCheck size={20} /> : <IconX size={20} />}</span>
              {v.kind === 'pass' && (
                <div>
                  <strong>Merge allowed — strict improvement on the held-out set.</strong>
                  <div className='v-score mono'>
                    {v.b}/{v.total} → {v.e}/{v.total} tasks · {pct(v.b, v.total)}% → {pct(v.e, v.total)}% (Δ +
                    {(pct(v.e, v.total) - pct(v.b, v.total)).toFixed(1)} pts)
                  </div>
                  <div className='muted small'>
                    {v.fixed} task{v.fixed === 1 ? '' : 's'} fixed · {v.regressed} regressed · learning-rate {pr.budgetUsed}/{pr.budgetMax} tokens
                  </div>
                </div>
              )}
              {v.kind === 'regression' && (
                <div>
                  <strong>Merge blocked — the edit regresses the held-out score.</strong>
                  <div className='v-score mono'>
                    {v.b}/{v.total} → {v.e}/{v.total} tasks · {pct(v.b, v.total)}% → {pct(v.e, v.total)}% (Δ −
                    {Math.abs(pct(v.e, v.total) - pct(v.b, v.total)).toFixed(1)} pts)
                  </div>
                  <div className='muted small'>
                    {v.regressed} task{v.regressed === 1 ? '' : 's'} regressed under the verifiers · pushed to the rejected-edit buffer below.
                  </div>
                </div>
              )}
              {v.kind === 'budget' && (
                <div>
                  <strong>Merge blocked — textual learning-rate exceeded.</strong>
                  <div className='v-score mono'>
                    {pr.budgetUsed.toLocaleString()} edited tokens &gt; {pr.budgetMax}-token budget
                  </div>
                  <div className='muted small'>
                    Rejected before validation compute is spent. Split into bounded add / delete / replace edits and re-open the PR.
                  </div>
                </div>
              )}
            </div>
          )}

          {state === 'done' && v.kind === 'pass' && !merged[pr.id] && (
            <div className='merge-row'>
              <button
                type='button'
                className='btn btn-pass'
                onClick={() => setMerged(m => ({ ...m, [pr.id]: true }))}
                data-cta='merge-pr'
              >
                <IconMerge size={16} /> Merge pull request
              </button>
            </div>
          )}
          {merged[pr.id] && v.kind === 'pass' && (
            <div className='verdict v-merged' role='status'>
              <span className='ic'><IconCheck size={18} /></span>
              <div>
                <strong>Merged into main.</strong>{' '}
                <span className='muted'>The skill file's held-out score is now {pct(v.e, v.total)}% — the curve stays monotone.</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className='card buffer'>
        <div className='buf-head'>
          <span className='how-ic'><IconClock size={18} /></span>
          <div>
            <h3>Rejected-edit buffer</h3>
            <p>Every blocked edit stays reviewable — and future optimization runs can mine the buffer instead of retrying what already failed.</p>
          </div>
        </div>
        {buffer.map((e, i) => (
          <div key={e.pr + '-' + i} className={justAdded === e.pr && e.when === 'just now' ? 'buf-row buf-new' : 'buf-row'}>
            <span className='mono buf-pr'>#{e.pr}</span>
            <span className='buf-title'>{e.title}</span>
            <span className={e.reason === 'Regression' ? 'chip chip-fail' : 'chip chip-warn'}>{e.reason}</span>
            <span className='mono buf-detail'>{e.detail}</span>
            <span className='buf-meta'>{e.author} · {e.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
