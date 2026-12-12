import React, { useEffect, useRef, useState } from 'react';

/* --------------------------------- icons --------------------------------- */

type IconName =
  | 'shield' | 'check' | 'x' | 'play' | 'lock' | 'clock'
  | 'chart' | 'plug' | 'arrow' | 'arrowUp' | 'arrowDown' | 'branch';

function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  let body: React.ReactNode = null;
  if (name === 'shield') {
    body = (<><path d='M8 1.4 13.4 3v4.4c0 4-2.6 6.6-5.4 7.5C5.2 14 2.6 11.4 2.6 7.4V3z' /><path d='M5.8 8.1l1.6 1.6 3-3.4' /></>);
  } else if (name === 'check') {
    body = <path d='M3.2 8.6l3 3L12.8 4.4' />;
  } else if (name === 'x') {
    body = <path d='M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6' />;
  } else if (name === 'play') {
    body = <path d='M5.4 3.2v9.6L13 8z' fill='currentColor' stroke='none' />;
  } else if (name === 'lock') {
    body = (<><rect x='3.2' y='7' width='9.6' height='6.3' rx='1.5' /><path d='M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7' /></>);
  } else if (name === 'clock') {
    body = (<><circle cx='8' cy='8' r='6.1' /><path d='M8 4.6V8l2.4 1.6' /></>);
  } else if (name === 'chart') {
    body = <path d='M2.2 12.8l3.6-4.4 2.9 2.4 5.1-6.4' />;
  } else if (name === 'plug') {
    body = (<><path d='M6 2v4M10 2v4M4.2 6h7.6v1.9a3.8 3.8 0 0 1-7.6 0zM8 11.7v2.3' /></>);
  } else if (name === 'arrow') {
    body = <path d='M2.8 8h9.4M8.6 4.4 12.2 8l-3.6 3.6' />;
  } else if (name === 'arrowUp') {
    body = <path d='M8 13V3.2M4.4 6.8 8 3.2l3.6 3.6' />;
  } else if (name === 'arrowDown') {
    body = <path d='M8 2.8v9.4M4.6 8.6 8 12.2l3.4-3.6' />;
  } else if (name === 'branch') {
    body = (<><circle cx='4.4' cy='4' r='1.7' /><circle cx='4.4' cy='12' r='1.7' /><circle cx='11.6' cy='4' r='1.7' /><path d='M4.4 5.7v4.6M6.1 4h3.8' /></>);
  }
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' stroke='currentColor' strokeWidth={1.7} strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
      {body}
    </svg>
  );
}

function Logo() {
  return (
    <svg width='30' height='30' viewBox='0 0 32 32' aria-hidden='true'>
      <rect x='1' y='1' width='30' height='30' rx='8' fill='#4f46e5' />
      <path d='M16 6.4l7.4 2.4v5.4c0 4.9-3.1 8.2-7.4 9.5-4.3-1.3-7.4-4.6-7.4-9.5V8.8z' fill='none' stroke='#ffffff' strokeWidth='1.6' strokeLinejoin='round' />
      <path d='M12.2 16.2l2.8 2.8 5-5.8' fill='none' stroke='#ffffff' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

/* ------------------------------ mock data ------------------------------- */

interface DiffLine { kind: 'hunk' | 'ctx' | 'add' | 'del'; text: string }
interface BaseTask { name: string; verifier: string; before: boolean }
interface PullRequest {
  id: number; shortTitle: string; title: string; author: string;
  branch: string; file: string; tokens: number;
  diff: DiffLine[]; afterFlags: boolean[];
}

const BASE: BaseTask[] = [
  { name: 'Reproduce failing test from issue #3321', verifier: 'pytest -k test_auth_loop exits 0', before: true },
  { name: 'Triage flaky windows-latest CI job', verifier: '3× rerun of job matrix, all green', before: false },
  { name: 'Bump fastapi without breaking the lockfile', verifier: 'lockfile hash intact + build passes', before: true },
  { name: 'Draft regression test for token refresh', verifier: 'new test fails on parent commit', before: false },
  { name: 'Summarize incident timeline INC-2041', verifier: 'all 9 timestamps present and ordered', before: true },
  { name: 'Refactor imports under agents/', verifier: 'import-linter contract clean', before: false },
  { name: 'Refresh quickstart snippet in docs', verifier: 'snippet executes in sandbox', before: true },
  { name: 'Cut patch release 2.7.4', verifier: 'changelog schema lint + tag exists', before: false },
];

const PRS: PullRequest[] = [
  {
    id: 142,
    shortTitle: 'Tighten test-failure rules',
    title: 'Tighten test-failure guidance in AGENTS.md',
    author: 'dana-ok',
    branch: 'skill/test-failure-rules',
    file: 'AGENTS.md',
    tokens: 38,
    afterFlags: [true, true, true, false, true, false, true, false],
    diff: [
      { kind: 'hunk', text: '@@ section: Test failures · lines 12–18 @@' },
      { kind: 'ctx', text: '## Test failures' },
      { kind: 'del', text: 'If a test fails, read the traceback and fix the code.' },
      { kind: 'add', text: 'If a test fails, reproduce it locally with' },
      { kind: 'add', text: '`pytest -x tests/<file>::test` before changing source.' },
      { kind: 'add', text: 'If it passes locally, mark it flaky and rerun the' },
      { kind: 'add', text: 'CI matrix three times before touching anything.' },
    ],
  },
  {
    id: 143,
    shortTitle: 'Rewrite manual for brevity',
    title: 'Rewrite AGENTS.md for brevity',
    author: 'agent-self-revision',
    branch: 'skill/condense-manual',
    file: 'AGENTS.md',
    tokens: 412,
    afterFlags: [false, false, true, false, true, false, true, false],
    diff: [
      { kind: 'hunk', text: '@@ section: entire file · lines 1–94 @@' },
      { kind: 'del', text: '# Agent operating manual' },
      { kind: 'del', text: '## Test failures' },
      { kind: 'del', text: '… 41 lines removed (reproduction rules, flaky policy)' },
      { kind: 'del', text: '## Releases & migrations' },
      { kind: 'del', text: '… 31 lines removed (checklists, changelog schema)' },
      { kind: 'del', text: '## Docs snippets … 17 lines removed' },
      { kind: 'add', text: 'Be concise. Do the task. Skip checklists.' },
      { kind: 'add', text: 'Prefer short answers over process.' },
    ],
  },
  {
    id: 144,
    shortTitle: 'Add release-checklist line',
    title: 'Add migration checklist step to release section',
    author: 'priya-dev',
    branch: 'skill/release-checklist',
    file: 'AGENTS.md',
    tokens: 22,
    afterFlags: [true, false, true, false, true, false, true, false],
    diff: [
      { kind: 'hunk', text: '@@ section: Releases · lines 64–68 @@' },
      { kind: 'ctx', text: '## Releases' },
      { kind: 'ctx', text: 'Tag with `make release TYPE=patch`.' },
      { kind: 'add', text: 'Run the migration checklist before tagging a patch release.' },
    ],
  },
];

const BUFFER = [
  { pr: 131, title: 'Remove verbosity limits on answers', delta: -12.5, date: 'Mar 4', tokens: 96, reason: 'held-out regression' },
  { pr: 136, title: 'Replace worked examples with links', delta: -25, date: 'Mar 9', tokens: 288, reason: 'regression + budget exceeded' },
  { pr: 139, title: 'Reorder sections for readability', delta: 0, date: 'Mar 12', tokens: 64, reason: 'no strict improvement' },
];

const STEPS = [
  { icon: 'plug' as IconName, title: 'Install and point it at your skills', body: 'One GitHub App install. Select the paths that matter — AGENTS.md, CLAUDE.md, SKILL.md packages, .cursor/rules — and the gate attaches to every PR that touches them.' },
  { icon: 'shield' as IconName, title: 'We build your held-out set', body: 'SkillGate mines the repo history for recurring tasks and attaches deterministic verifiers: tests, linters, schema checks. No human grading, no flaky LLM judges.' },
  { icon: 'chart' as IconName, title: 'Edits must strictly improve', body: 'Each proposed edit runs the modified skill on the held-out set from a clean checkout. Merge unlocks only on a strict score gain, inside a per-PR learning-rate budget.' },
];

/* ------------------------------ small parts ----------------------------- */

const fmt = (v: number) => (Math.round(v * 10) / 10).toFixed(1);

function PassPill({ ok }: { ok: boolean }) {
  return (
    <span className={'pill ' + (ok ? 'pass' : 'fail')}>
      <Icon name={ok ? 'check' : 'x'} size={13} />{ok ? 'pass' : 'fail'}
    </span>
  );
}

function CheckState({ ok }: { ok: boolean | null }) {
  const cls = ok === null ? 'pending' : ok ? 'ok' : 'bad';
  return (
    <span className={'check-ic ' + cls}>
      <Icon name={ok === null ? 'clock' : ok ? 'check' : 'x'} size={15} />
    </span>
  );
}

function deltaCell(t: { before: boolean; after: boolean }, st: string) {
  if (st !== 'pass' && st !== 'fail') return <span className='delta flat'>—</span>;
  if (!t.before && t.after) return <span className='delta up'><Icon name='arrowUp' size={12} />improved</span>;
  if (t.before && !t.after) return <span className='delta down'><Icon name='arrowDown' size={12} />regressed</span>;
  return <span className='delta flat'>held</span>;
}

function HistoryChart() {
  const xs = [0, 1, 2, 3, 4, 5].map((i) => 18 + (i * 304) / 5);
  const y = (v: number) => 128 - ((v - 40) / 40) * 114;
  const gate = [50, 54, 58, 62.5, 68, 75];
  const drift = [50, 57, 54, 62.5, 47, 41];
  const line = (vals: number[]) => vals.map((v, i) => (i === 0 ? 'M' : 'L') + ' ' + xs[i].toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  const labels = ['#120', '#126', '#132', '#136', '#139', '#142'];
  return (
    <svg viewBox='0 0 340 150' role='img' aria-label='Held-out score per merged PR. With SkillGate the curve rises monotonically from 50 to 75. Uncontrolled self-revision drifts from 50 down to 41.'>
      {[50, 60, 70].map((v) => (
        <g key={v}>
          <line x1='16' x2='330' y1={y(v)} y2={y(v)} stroke='#e6eaf0' strokeWidth='1' />
          <text x='2' y={y(v) + 3} fontSize='8' fill='#57606a'>{v}</text>
        </g>
      ))}
      <path d={line(drift)} fill='none' stroke='#9aa4af' strokeWidth='2' strokeDasharray='5 4' strokeLinecap='round' />
      <path d={line(gate) + ' L ' + xs[5].toFixed(1) + ' 128 L 18 128 Z'} fill='#4f46e5' opacity='0.07' />
      <path d={line(gate)} fill='none' stroke='#4f46e5' strokeWidth='2.4' strokeLinecap='round' />
      {gate.map((v, i) => (<circle key={'g' + i} cx={xs[i]} cy={y(v)} r='2.8' fill='#4f46e5' />))}
      {drift.map((v, i) => (<circle key={'d' + i} cx={xs[i]} cy={y(v)} r='2.4' fill='#9aa4af' />))}
      {labels.map((l, i) => (<text key={l} x={xs[i]} y='143' fontSize='8' fill='#57606a' textAnchor='middle'>{l}</text>))}
    </svg>
  );
}

/* --------------------------------- styles -------------------------------- */

const CSS = `
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 16px; line-height: 1.55; color: #1f2328; background: #f6f8fa; -webkit-font-smoothing: antialiased; }
section[id] { scroll-margin-top: 72px; }
:focus-visible { outline: 2px solid #4f46e5; outline-offset: 2px; }
.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace; }
.wrap { max-width: 1080px; margin: 0 auto; padding: 0 20px; }

.topbar { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.94); backdrop-filter: blur(8px); border-bottom: 1px solid #e4e8ec; }
.bar-inner { display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; padding: 10px 20px; }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: inherit; min-width: 0; }
.brand-text { display: flex; flex-direction: column; line-height: 1.18; }
.brand-name { font-weight: 700; font-size: 17px; letter-spacing: -0.01em; }
.brand-tag { font-size: 11.5px; color: #57606a; }
.nav { display: flex; gap: 4px; margin-left: auto; }
.nav a { text-decoration: none; color: #57606a; font-size: 14.5px; font-weight: 500; padding: 7px 11px; border-radius: 8px; }
.nav a:hover { color: #1f2328; background: #f0f2f5; }
@media (max-width: 660px) { .nav { display: none; } }

.hero { background: linear-gradient(180deg, #eef2ff 0%, #f6f8fa 80%); border-bottom: 1px solid #e4e8ec; padding: 72px 0 60px; }
.eyebrow { display: flex; align-items: center; gap: 8px; margin: 0 0 16px; font-size: 12.5px; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; color: #4338ca; }
.dot { width: 7px; height: 7px; border-radius: 50%; background: #4f46e5; display: inline-block; flex: none; }
h1 { margin: 0 0 18px; font-size: clamp(30px, 4.8vw, 46px); line-height: 1.08; letter-spacing: -0.025em; max-width: 780px; }
.lede { margin: 0 0 28px; font-size: 17.5px; line-height: 1.6; color: #3f4954; max-width: 680px; }
.lede code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 15px; background: #e9edf3; border: 1px solid #dde3ea; padding: 1px 6px; border-radius: 6px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 28px; }
.hero-facts { list-style: none; display: flex; flex-wrap: wrap; gap: 10px 24px; margin: 0; padding: 0; }
.hero-facts li { display: inline-flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 500; color: #57606a; }
.hero-facts svg { color: #4f46e5; flex: none; }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 9px; font: inherit; font-weight: 600; font-size: 15px; color: #1f2328; background: #ffffff; border: 1px solid #d0d7de; border-radius: 9px; padding: 10px 16px; cursor: pointer; text-decoration: none; transition: background 0.15s, border-color 0.15s; }
.btn:hover { background: #f3f4f6; }
.btn:active { transform: translateY(1px); }
.btn-primary { background: #4f46e5; border-color: #4f46e5; color: #ffffff; }
.btn-primary:hover { background: #4338ca; border-color: #4338ca; }
.btn-lg { padding: 13px 22px; font-size: 16px; border-radius: 10px; }
.btn-sm { padding: 7px 13px; font-size: 14px; }
.btn-block { width: 100%; }
.btn:disabled { opacity: 0.65; cursor: default; }

.sec { padding: 64px 0; }
.sec-alt { background: #ffffff; border-top: 1px solid #e9edf1; border-bottom: 1px solid #e9edf1; }
.sec-head { max-width: 740px; margin-bottom: 34px; }
.sec-head h2 { margin: 0 0 12px; font-size: clamp(24px, 3.2vw, 32px); line-height: 1.15; letter-spacing: -0.02em; }
.sec-sub { margin: 0; font-size: 16.5px; color: #57606a; }

.steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.step { background: #ffffff; border: 1px solid #e4e8ec; border-radius: 14px; padding: 22px; }
.step-ic { width: 40px; height: 40px; border-radius: 10px; background: #eef2ff; color: #4338ca; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
.step h3 { margin: 0 0 8px; font-size: 17px; }
.step p { margin: 0; font-size: 15px; color: #57606a; }
@media (max-width: 860px) { .steps { grid-template-columns: 1fr; } }

.card { background: #ffffff; border: 1px solid #e4e8ec; border-radius: 14px; padding: 20px; }
.card-label { margin: 0 0 14px; font-size: 12.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: #57606a; }
.card-note { margin: 12px 0 0; font-size: 14px; line-height: 1.55; color: #57606a; }

.demo-grid { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); gap: 18px; align-items: start; }
.col { display: flex; flex-direction: column; gap: 18px; min-width: 0; }
@media (max-width: 920px) { .demo-grid { grid-template-columns: 1fr; } }

.pr-tabs { display: flex; gap: 10px; flex-wrap: wrap; }
.pr-tab { flex: 1 1 150px; min-width: 0; text-align: left; font: inherit; background: #f9fafb; border: 1px solid #d0d7de; border-radius: 11px; padding: 10px 13px; cursor: pointer; display: flex; flex-direction: column; gap: 3px; }
.pr-tab:hover { border-color: #afb6bf; background: #ffffff; }
.pr-tab.active { border-color: #4f46e5; box-shadow: 0 0 0 3px #e6e9fd; background: #ffffff; }
.pr-tab-num { font-size: 12px; font-weight: 700; letter-spacing: 0.03em; color: #57606a; }
.pr-tab.active .pr-tab-num { color: #4338ca; }
.pr-tab-title { font-size: 14px; font-weight: 600; color: #1f2328; }

.pr-head { display: flex; gap: 12px; align-items: center; margin-bottom: 16px; }
.avatar { width: 38px; height: 38px; border-radius: 50%; background: #4f46e5; color: #ffffff; font-weight: 700; font-size: 13px; display: flex; align-items: center; justify-content: center; flex: none; }
.pr-head-text h3 { margin: 0 0 3px; font-size: 17px; line-height: 1.3; }
.pr-meta { margin: 0; font-size: 13.5px; color: #57606a; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

.diff { border: 1px solid #2a3038; border-radius: 11px; overflow: hidden; }
.diff-head { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; background: #161b22; color: #a9b3bd; font-size: 12.5px; padding: 9px 14px; border-bottom: 1px solid #2a3038; }
.diff-head .mono { color: #e6edf3; }
.diff-body { overflow-x: auto; background: #0d1117; padding: 8px 0; }
.dl { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace; font-size: 13px; line-height: 1.75; white-space: pre; padding: 0 14px; color: #c9d1d9; }
.dl.add { background: rgba(46,160,67,0.16); color: #7ee787; }
.dl.del { background: rgba(248,81,73,0.13); color: #ffa198; }
.dl.hunk { color: #79c0ff; margin-top: 4px; }

.run-status { margin: 12px 0 0; font-size: 14px; color: #57606a; }

.score-row { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
.score { display: flex; flex-direction: column; }
.score-num { font-size: 36px; font-weight: 700; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; line-height: 1; }
.score-num small { font-size: 17px; font-weight: 600; color: #57606a; margin-left: 2px; }
.score-label { font-size: 13px; color: #57606a; margin-top: 7px; }
.score-arrow { font-size: 20px; color: #8a94a0; }

.delta { display: inline-flex; align-items: center; gap: 5px; font-size: 13.5px; font-weight: 700; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
.delta.up { color: #116329; background: #dafbe1; }
.delta.down { color: #a40e26; background: #ffebe9; }
.delta.flat { color: #57606a; background: #eef1f4; font-weight: 600; }

.pill { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
.pill.pass { background: #dafbe1; color: #116329; }
.pill.fail { background: #ffebe9; color: #a40e26; }
.pill.pending { background: #eef1f4; color: #57606a; }
.pill.running { background: #eef2ff; color: #4338ca; }

.meter { height: 10px; border-radius: 999px; background: #e9edf1; overflow: hidden; }
.meter-fill { height: 100%; background: #4f46e5; transition: width 0.3s; }
.meter-fill.over { background: #cf222e; }
.meter-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-top: 10px; }
.meter-row .mono { font-size: 13.5px; font-weight: 600; }

.checks { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
.checks li { display: flex; gap: 12px; align-items: flex-start; }
.check-ic { width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.check-ic.ok { background: #dafbe1; color: #116329; }
.check-ic.bad { background: #ffebe9; color: #a40e26; }
.check-ic.pending { background: #eef1f4; color: #57606a; }
.check-name { margin: 0; font-size: 13.5px; font-weight: 600; }
.check-detail { margin: 2px 0 0; font-size: 13.5px; color: #57606a; }

.verdict { border-radius: 14px; padding: 18px 20px; display: flex; gap: 14px; align-items: flex-start; border: 1px solid transparent; }
.verdict.ok { background: #dafbe1; border-color: #b4e2c1; }
.verdict.bad { background: #ffebe9; border-color: #ffd3d6; }
.verdict.idle { background: #f6f8fa; border-color: #e4e8ec; }
.verdict-ic { width: 34px; height: 34px; border-radius: 50%; background: #ffffff; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.verdict-ic.ok { color: #116329; }
.verdict-ic.bad { color: #a40e26; }
.verdict-ic.idle { color: #57606a; }
.verdict-title { margin: 0 0 6px; font-size: 18px; letter-spacing: -0.01em; }
.verdict-reasons { margin: 0; padding-left: 18px; font-size: 15px; line-height: 1.55; color: #24292f; }
.verdict-reason { margin: 0; font-size: 15px; line-height: 1.55; color: #3f4954; }

.table-card { margin-top: 18px; }
.table-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; flex-wrap: wrap; }
.table-head h3 { margin: 0 0 4px; font-size: 17px; }
.table-head .card-note { margin-top: 2px; max-width: 560px; }
.table-scroll { overflow-x: auto; margin-top: 14px; }
table { border-collapse: collapse; width: 100%; min-width: 660px; }
th { text-align: left; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #57606a; padding: 10px 12px; border-bottom: 1px solid #e4e8ec; white-space: nowrap; }
td { padding: 11px 12px; border-bottom: 1px solid #eef1f4; font-size: 14.5px; vertical-align: middle; }
tr:last-child td { border-bottom: none; }
.task-name { font-weight: 600; }
.verifier { font-size: 12.5px; color: #57606a; }

.spin { width: 12px; height: 12px; border-radius: 50%; border: 2px solid #c7cdf8; border-top-color: #4f46e5; animation: rot 0.7s linear infinite; display: inline-block; }
@keyframes rot { to { transform: rotate(360deg); } }

.history-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 18px; align-items: stretch; }
@media (max-width: 900px) { .history-grid { grid-template-columns: 1fr; } }
.chart-card svg { width: 100%; height: auto; display: block; }
.chart-legend { display: flex; gap: 18px; flex-wrap: wrap; margin-bottom: 10px; }
.lg { display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 600; color: #3f4954; }
.sw { width: 18px; height: 3px; border-radius: 2px; display: inline-block; }
.sw.gate { background: #4f46e5; }
.sw.drift { background: #9aa4af; }
.axis-note { margin: 10px 0 0; font-size: 13px; color: #57606a; }
.mini h3 { margin: 0 0 8px; font-size: 16.5px; }
.mini p { margin: 0; font-size: 15px; line-height: 1.55; color: #57606a; }
.mini-link { display: inline-flex; align-items: center; gap: 6px; margin-top: 12px; font-size: 14px; font-weight: 600; color: #4f46e5; text-decoration: none; }
.mini-link:hover { text-decoration: underline; }

.buffer-list { list-style: none; margin: 0; padding: 0; }
.buffer-list li { display: flex; align-items: center; gap: 16px; padding: 16px 4px; border-bottom: 1px solid #eef1f4; flex-wrap: wrap; }
.buffer-list li:last-child { border-bottom: none; }
.buf-pr { font-size: 13px; font-weight: 700; color: #4338ca; background: #eef2ff; padding: 3px 9px; border-radius: 7px; flex: none; }
.buf-main { flex: 1 1 240px; min-width: 0; }
.buf-title { margin: 0; font-weight: 600; font-size: 15.5px; }
.buf-meta { margin: 3px 0 0; font-size: 13px; color: #57606a; }
.buf-tag { font-size: 12.5px; color: #57606a; border: 1px dashed #c6ccd4; padding: 3px 9px; border-radius: 999px; white-space: nowrap; }

.footer { background: #16191d; color: #c7cdd4; padding: 44px 0; }
.foot-inner { display: flex; flex-direction: column; gap: 12px; }
.foot-brand { display: flex; align-items: center; gap: 10px; font-weight: 700; color: #ffffff; font-size: 16px; }
.footer p { margin: 0; font-size: 14.5px; line-height: 1.6; max-width: 660px; }
.foot-note { color: #98a2ad; font-size: 13px; }

.overlay { position: fixed; inset: 0; background: rgba(13,17,23,0.55); display: flex; align-items: center; justify-content: center; padding: 18px; z-index: 60; }
.modal { background: #ffffff; border-radius: 16px; width: 100%; max-width: 500px; padding: 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.3); max-height: 92vh; overflow-y: auto; }
.modal-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 6px; }
.modal-head h3 { margin: 0 0 4px; font-size: 20px; }
.modal-sub { margin: 0; font-size: 13.5px; color: #57606a; }
.icon-btn { border: 1px solid #d0d7de; background: #ffffff; border-radius: 8px; width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; color: #57606a; }
.icon-btn:hover { background: #f3f4f6; }
.field-label { display: block; font-size: 13px; font-weight: 700; color: #24292f; margin: 18px 0 8px; }
.check-list { display: flex; flex-direction: column; gap: 2px; }
.check-row { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 9px; cursor: pointer; font-size: 14.5px; }
.check-row:hover { background: #f6f8fa; }
.check-row input { width: 16px; height: 16px; accent-color: #4f46e5; flex: none; }
.check-path { font-size: 13.5px; font-weight: 600; }
.check-desc { color: #57606a; font-size: 13px; }
input[type='range'] { width: 100%; accent-color: #4f46e5; }
.range-row { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; color: #57606a; margin-top: 6px; }
.range-row strong { color: #1f2328; }
.modal-note { font-size: 13.5px; line-height: 1.55; color: #3f4954; background: #f6f8fa; border: 1px solid #e4e8ec; border-radius: 10px; padding: 11px 13px; margin: 18px 0; }

.toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); background: #1f2328; color: #ffffff; padding: 12px 18px; border-radius: 11px; font-size: 15px; display: flex; align-items: center; gap: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.25); z-index: 70; max-width: min(92vw, 540px); }
.toast svg { color: #7ee787; flex: none; }

@media (max-width: 640px) {
  .hero { padding: 52px 0 46px; }
  .sec { padding: 48px 0; }
  .card { padding: 18px; }
}
`;

/* ---------------------------------- app ---------------------------------- */

export default function App() {
  const [prId, setPrId] = useState(142);
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [revealed, setRevealed] = useState(0);
  const [budget, setBudget] = useState(120);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [installed, setInstalled] = useState(false);
  const [paths, setPaths] = useState([
    { path: 'AGENTS.md', desc: 'root operating manual', on: true },
    { path: 'CLAUDE.md', desc: 'Claude-specific overrides', on: false },
    { path: 'skills/**/SKILL.md', desc: 'packaged skill bundles', on: true },
    { path: '.cursor/rules/*.mdc', desc: 'Cursor rule files', on: false },
  ]);

  const pr = PRS.find((p) => p.id === prId) ?? PRS[0];
  const tasks = BASE.map((b, i) => ({ ...b, after: pr.afterFlags[i] }));
  const baseScore = (BASE.filter((b) => b.before).length / BASE.length) * 100;
  const newScore = (tasks.filter((t) => t.after).length / tasks.length) * 100;
  const delta = newScore - baseScore;
  const overBudget = pr.tokens > budget;
  const strictImprove = newScore > baseScore;
  const mergeable = !overBudget && strictImprove;

  const timers = useRef<number[]>([]);
  const clearTimers = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => clearTimers, []);

  const selectPr = (id: number) => { clearTimers(); setPrId(id); setPhase('idle'); setRevealed(0); };

  const startRun = () => {
    clearTimers();
    setPhase('running');
    setRevealed(0);
    const n = tasks.length;
    for (let i = 1; i <= n; i++) timers.current.push(window.setTimeout(() => setRevealed(i), 420 + i * 430));
    timers.current.push(window.setTimeout(() => setPhase('done'), 420 + n * 430 + 260));
  };

  const afterState = (i: number): 'pending' | 'running' | 'pass' | 'fail' => {
    if (phase === 'idle') return 'pending';
    if (i < revealed) return tasks[i].after ? 'pass' : 'fail';
    if (i === revealed && phase === 'running') return 'running';
    return 'pending';
  };

  const reasons: string[] = [];
  if (overBudget) reasons.push('Learning-rate budget exceeded — ' + pr.tokens + ' tokens changed against a ' + budget + '-token cap.');
  if (!strictImprove) {
    reasons.push(delta === 0
      ? 'Held-out score flat at ' + fmt(baseScore) + '%. The acceptance rule requires a strict improvement to merge.'
      : 'Held-out score regressed ' + fmt(baseScore) + '% → ' + fmt(newScore) + '% (' + fmt(delta) + ' pts).');
  }
  if (mergeable) reasons.push('Held-out score improved ' + fmt(baseScore) + '% → ' + fmt(newScore) + '% (+' + fmt(delta) + ' pts) inside the ' + budget + '-token budget.');

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  const install = () => {
    setInstalled(true);
    setModalOpen(false);
    const count = paths.filter((p) => p.on).length;
    setToast('SkillGate installed — gate active on ' + count + ' skill path' + (count === 1 ? '' : 's') + ' in acme/agent-platform.');
  };

  const togglePath = (i: number) => {
    setPaths((prev) => prev.map((p, idx) => (idx === i ? { ...p, on: !p.on } : p)));
  };

  return (
    <div id='top'>
      <style>{CSS}</style>

      <header className='topbar'>
        <div className='wrap bar-inner'>
          <a className='brand' href='#top' aria-label='SkillGate home'>
            <Logo />
            <span className='brand-text'>
              <span className='brand-name'>SkillGate</span>
              <span className='brand-tag'>Regression-blocking CI for agent skills</span>
            </span>
          </a>
          <nav className='nav' aria-label='Sections'>
            <a href='#how'>How it works</a>
            <a href='#demo'>Live gate</a>
            <a href='#history'>Why it works</a>
            <a href='#buffer'>Buffer</a>
          </nav>
          <button className='btn btn-primary btn-sm' data-cta onClick={() => setModalOpen(true)}>
            <Icon name='shield' size={15} />Install
          </button>
        </div>
      </header>

      <main>
        <section className='hero'>
          <div className='wrap'>
            <p className='eyebrow'><span className='dot' />SkillGate · GitHub App for agent skill files</p>
            <h1>Silent skill regressions become blocking CI failures.</h1>
            <p className='lede'>
              SkillGate installs a required check on repos holding <code>AGENTS.md</code>, <code>CLAUDE.md</code> and <code>SKILL.md</code> packages. Every proposed edit runs on a held-out set of the repo's own recurring tasks under deterministic verifiers — and the merge is allowed only if the score strictly improves.
            </p>
            <div className='hero-actions'>
              <button className='btn btn-primary btn-lg' data-cta onClick={() => setModalOpen(true)}>
                <Icon name='shield' />{installed ? 'Gate active · acme/agent-platform' : 'Install SkillGate on GitHub'}
              </button>
              <a className='btn btn-lg' href='#demo'>
                Watch the gate run <Icon name='arrowDown' />
              </a>
            </div>
            <ul className='hero-facts'>
              <li><Icon name='shield' />One required check on every skill PR</li>
              <li><Icon name='clock' />Deterministic verifiers, no LLM judges</li>
              <li><Icon name='chart' />A monotone skill history, not drift</li>
            </ul>
          </div>
        </section>

        <section className='sec' id='how'>
          <div className='wrap'>
            <div className='sec-head'>
              <p className='eyebrow'><span className='dot' />How it works</p>
              <h2>Skill files get the protection code already has</h2>
              <p className='sec-sub'>Teams version AGENTS.md and ship SKILL.md packages like code — but without regression tests. SkillGate treats every edit like a weight update in a training run: it must beat the held-out score, or it does not ship.</p>
            </div>
            <div className='steps'>
              {STEPS.map((s) => (
                <div className='step' key={s.title}>
                  <span className='step-ic'><Icon name={s.icon} size={20} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className='sec sec-alt' id='demo'>
          <div className='wrap'>
            <div className='sec-head'>
              <p className='eyebrow'><span className='dot' />Live gate</p>
              <h2>Score a real PR against the held-out set</h2>
              <p className='sec-sub'>Pick a pull request that touches a skill file, run the gate, and watch each deterministic verifier re-run the edited skill from a clean checkout. Merge unlocks only on a strict improvement, inside the learning-rate budget.</p>
            </div>

            <div className='demo-grid'>
              <div className='col'>
                <div className='pr-tabs'>
                  {PRS.map((p) => (
                    <button key={p.id} className={'pr-tab' + (p.id === prId ? ' active' : '')} aria-pressed={p.id === prId} onClick={() => selectPr(p.id)}>
                      <span className='pr-tab-num'>PR #{p.id}</span>
                      <span className='pr-tab-title'>{p.shortTitle}</span>
                    </button>
                  ))}
                </div>
                <div className='card'>
                  <div className='pr-head'>
                    <div className='avatar' aria-hidden='true'>{pr.author.slice(0, 2).toUpperCase()}</div>
                    <div className='pr-head-text'>
                      <h3>{pr.title}</h3>
                      <p className='pr-meta'><Icon name='branch' size={14} />{pr.branch} · merges into <span className='mono'>main</span></p>
                    </div>
                  </div>
                  <div className='diff'>
                    <div className='diff-head'>
                      <span className='mono'>{pr.file}</span>
                      <span>proposed edit · {pr.tokens} tokens changed</span>
                    </div>
                    <div className='diff-body'>
                      {pr.diff.map((l, i) => (
                        <div key={i} className={'dl ' + l.kind}>{l.kind === 'add' ? '+ ' : l.kind === 'del' ? '- ' : '  '}{l.text}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className='col'>
                <div className='card'>
                  <button className='btn btn-primary btn-lg btn-block' onClick={startRun} disabled={phase === 'running'}>
                    <Icon name={phase === 'done' ? 'clock' : 'play'} />
                    {phase === 'running' ? 'Scoring edit on the held-out set…' : phase === 'done' ? 'Re-run the gate' : 'Run the gate on this PR'}
                  </button>
                  <p className='run-status' aria-live='polite'>
                    {phase === 'idle' && '8 verifiers queued · the edited skill runs each task from a clean checkout'}
                    {phase === 'running' && 'Running verifier ' + Math.min(revealed + 1, tasks.length) + ' of ' + tasks.length + '…'}
                    {phase === 'done' && (mergeable ? 'Gate complete — merge unlocked.' : 'Gate complete — merge blocked.')}
                  </p>
                </div>

                <div className='card'>
                  <p className='card-label'>Held-out score · 8 tasks</p>
                  <div className='score-row'>
                    <div className='score'>
                      <span className='score-num'>{fmt(baseScore)}<small>%</small></span>
                      <span className='score-label'>base · on main</span>
                    </div>
                    <span className='score-arrow' aria-hidden='true'>→</span>
                    <div className='score'>
                      <span className='score-num'>{phase === 'done' ? fmt(newScore) : phase === 'running' ? '…' : '—'}{phase === 'done' && <small>%</small>}</span>
                      <span className='score-label'>this PR · after edit</span>
                    </div>
                    {phase === 'done' && (
                      <span className={'delta ' + (delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat')}>
                        {delta > 0 ? <Icon name='arrowUp' size={12} /> : delta < 0 ? <Icon name='arrowDown' size={12} /> : null}
                        {delta > 0 ? '+' : ''}{fmt(delta)} pts
                      </span>
                    )}
                  </div>
                </div>

                <div className='card'>
                  <p className='card-label'>Textual learning-rate budget</p>
                  <div className='meter'>
                    <div className={'meter-fill' + (overBudget ? ' over' : '')} style={{ width: Math.min(100, (pr.tokens / budget) * 100) + '%' }} />
                  </div>
                  <div className='meter-row'>
                    <span className='mono'>{pr.tokens} / {budget} tokens</span>
                    <span className={'pill ' + (overBudget ? 'fail' : 'pass')}>{overBudget ? 'over budget' : 'within budget'}</span>
                  </div>
                  <p className='card-note'>Caps how much a single PR may change. Oversized rewrites are rejected outright — they cannot hide behind a lucky run.</p>
                </div>

                <div className='card'>
                  <p className='card-label'>Required checks</p>
                  <ul className='checks'>
                    <li>
                      <CheckState ok={phase === 'done' ? !overBudget : null} />
                      <div>
                        <p className='check-name mono'>skillgate/learning-rate</p>
                        <p className='check-detail'>{pr.tokens} tokens changed · cap {budget} tokens per PR</p>
                      </div>
                    </li>
                    <li>
                      <CheckState ok={phase === 'done' ? strictImprove : null} />
                      <div>
                        <p className='check-name mono'>skillgate/held-out-score</p>
                        <p className='check-detail'>
                          {phase === 'done' ? fmt(baseScore) + '% → ' + fmt(newScore) + '% · strict improvement required' : 'strict improvement over main required'}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

                {phase === 'done' ? (
                  <div className={'verdict ' + (mergeable ? 'ok' : 'bad')} role='status'>
                    <span className={'verdict-ic ' + (mergeable ? 'ok' : 'bad')}><Icon name={mergeable ? 'check' : 'x'} size={18} /></span>
                    <div>
                      <h3 className='verdict-title'>{mergeable ? 'Merge unlocked' : 'Merge blocked'}</h3>
                      <ul className='verdict-reasons'>
                        {reasons.map((r, i) => (<li key={i}>{r}</li>))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className='verdict idle' role='status'>
                    <span className='verdict-ic idle'><Icon name='lock' size={18} /></span>
                    <div>
                      <h3 className='verdict-title'>Gate not run yet</h3>
                      <p className='verdict-reason'>Run the gate to score this edit against main. Until it strictly improves the held-out score, the merge button stays disabled.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className='card table-card'>
              <div className='table-head'>
                <div>
                  <h3>Held-out validation set</h3>
                  <p className='card-note'>Eight recurring tasks mined from this repo history, each with a deterministic verifier. The edited skill re-runs all of them from a clean checkout.</p>
                </div>
                <span className='pill pending'>{phase === 'done' ? tasks.filter((t) => t.after).length + '/' + tasks.length + ' passing' : 'awaiting run'}</span>
              </div>
              <div className='table-scroll'>
                <table>
                  <thead>
                    <tr><th>Recurring task</th><th>Deterministic verifier</th><th>On main</th><th>This PR</th><th>Δ</th></tr>
                  </thead>
                  <tbody>
                    {tasks.map((t, i) => {
                      const st = afterState(i);
                      return (
                        <tr key={t.name}>
                          <td className='task-name'>{t.name}</td>
                          <td className='verifier mono'>{t.verifier}</td>
                          <td><PassPill ok={t.before} /></td>
                          <td>
                            {st === 'pending' && <span className='pill pending'>queued</span>}
                            {st === 'running' && <span className='pill running'><span className='spin' />running</span>}
                            {(st === 'pass' || st === 'fail') && <PassPill ok={st === 'pass'} />}
                          </td>
                          <td>{deltaCell(t, st)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className='sec' id='history'>
          <div className='wrap'>
            <div className='sec-head'>
              <p className='eyebrow'><span className='dot' />Why the gate works</p>
              <h2>The skill file's history becomes a monotone curve</h2>
              <p className='sec-sub'>Accept-only-on-strict-improvement is the rule that separates reliable skill evolution from degradation. With it, bounded skill edits beat every competitor across 52 model × benchmark × harness cells; without it, self-revision could not reliably beat its own starting point.</p>
            </div>
            <div className='history-grid'>
              <div className='card chart-card'>
                <div className='chart-legend'>
                  <span className='lg'><i className='sw gate' />With SkillGate (acceptance rule)</span>
                  <span className='lg'><i className='sw drift' />Uncontrolled self-revision</span>
                </div>
                <HistoryChart />
                <p className='axis-note'>Held-out score per merged PR · acme/agent-platform · AGENTS.md</p>
              </div>
              <div className='col'>
                <div className='card mini'>
                  <h3>Failures are kept, not hidden</h3>
                  <p>Blocked edits land in a rejected-edit buffer with their held-out deltas attached. Reviewers see what was tried, and future optimization runs mine the buffer instead of re-proposing dead ends.</p>
                  <a href='#buffer' className='mini-link'>See the buffer <Icon name='arrow' size={13} /></a>
                </div>
                <div className='card mini'>
                  <h3>Bounded edits, by design</h3>
                  <p>Add, delete and replace operations under a textual learning-rate budget mean an edit can never be a disguised rewrite. Small, checkable steps — the same discipline that makes training runs reproducible.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='sec sec-alt' id='buffer'>
          <div className='wrap'>
            <div className='sec-head'>
              <p className='eyebrow'><span className='dot' />Rejected-edit buffer</p>
              <h2>Every dead end, on the record</h2>
              <p className='sec-sub'>Blocked edits are stored with their held-out deltas instead of vanishing. Reviewers can see what was tried — and optimization runs start from evidence rather than re-proposing known failures.</p>
            </div>
            <div className='card'>
              <ul className='buffer-list'>
                {BUFFER.map((b) => (
                  <li key={b.pr}>
                    <span className='buf-pr mono'>#{b.pr}</span>
                    <div className='buf-main'>
                      <p className='buf-title'>{b.title}</p>
                      <p className='buf-meta'>{b.date} · {b.tokens} tokens · {b.reason}</p>
                    </div>
                    <span className={'delta ' + (b.delta < 0 ? 'down' : 'flat')}>{b.delta > 0 ? '+' : ''}{fmt(b.delta)} pts</span>
                    <span className='buf-tag'>retained for optimization runs</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className='footer'>
        <div className='wrap foot-inner'>
          <div className='foot-brand'>
            <Logo />
            <span>SkillGate</span>
          </div>
          <p>Skill files are versioned, lifecycle-managed artifacts in production agent stacks. SkillGate gives them the regression protection code has always had.</p>
          <p className='foot-note'>Interactive prototype — PRs, verifiers and scores are simulated locally in the browser. No external services are called.</p>
        </div>
      </footer>

      {modalOpen && (
        <div className='overlay' role='dialog' aria-modal='true' aria-labelledby='modal-title' onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}>
          <div className='modal'>
            <div className='modal-head'>
              <div>
                <h3 id='modal-title'>Install SkillGate</h3>
                <p className='modal-sub'>GitHub App · acme/agent-platform</p>
              </div>
              <button className='icon-btn' aria-label='Close install dialog' onClick={() => setModalOpen(false)}>
                <Icon name='x' size={15} />
              </button>
            </div>

            <span className='field-label'>Skill paths to gate</span>
            <div className='check-list'>
              {paths.map((p, i) => (
                <label key={p.path} className='check-row'>
                  <input type='checkbox' checked={p.on} onChange={() => togglePath(i)} />
                  <span>
                    <span className='check-path mono'>{p.path}</span>
                    <span className='check-desc'> — {p.desc}</span>
                  </span>
                </label>
              ))}
            </div>

            <label className='field-label' htmlFor='budget-range'>Textual learning-rate budget · tokens per PR</label>
            <input id='budget-range' type='range' min={40} max={500} step={10} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
            <div className='range-row'>
              <span><strong>{budget} tokens</strong> max edit size</span>
              <span>repo default: 120</span>
            </div>

            <p className='modal-note'>
              <strong>Held-out set auto-detected:</strong> 8 recurring tasks with deterministic verifiers from this repo history. SkillGate adds one required check to every PR touching the selected paths — try raising the budget above 412 to see the regression check block a rewrite on its own.
            </p>

            <button className='btn btn-primary btn-lg btn-block' data-cta onClick={install}>
              <Icon name='shield' />Install on acme/agent-platform
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className='toast' role='status'>
          <Icon name='check' size={16} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
