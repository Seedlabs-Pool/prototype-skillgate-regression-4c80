import React, { useEffect, useState } from 'react';

/* ---------------- design tokens ---------------- */
const C = {
  bg: '#0a0e16',
  surface: '#101623',
  surface2: '#151d2c',
  line: '#233049',
  lineSoft: '#1a2436',
  text: '#e9eef7',
  muted: '#a9b4c9',
  faint: '#8b97ad',
  violet: '#6a58e8',
  violetHi: '#8f7cff',
  violetSoft: 'rgba(106,88,232,0.16)',
  pass: '#3ecf7a',
  passSoft: 'rgba(62,207,122,0.12)',
  fail: '#ff6b7a',
  failSoft: 'rgba(255,107,122,0.12)',
  amber: '#f0b357',
  amberSoft: 'rgba(240,179,87,0.13)'
};
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const wrapStyle: React.CSSProperties = { maxWidth: 1120, margin: '0 auto', padding: '0 20px' };
const cardStyle: React.CSSProperties = { background: C.surface, border: '1px solid ' + C.line, borderRadius: 14 };
const h2s: React.CSSProperties = { fontSize: 'clamp(26px, 3.4vw, 34px)', fontWeight: 700, letterSpacing: '-0.01em', margin: 0 };
const subs: React.CSSProperties = { fontSize: 16.5, color: C.muted, lineHeight: 1.55, maxWidth: 680, margin: '10px 0 0' };

const CSS = `
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:${C.bg};color:${C.text};font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
::selection{background:rgba(143,124,255,.35)}
button{font:inherit;cursor:pointer}
button:disabled{cursor:default}
a{color:inherit;text-decoration:none}
:focus-visible{outline:2px solid ${C.violetHi};outline-offset:2px}
.mono{font-family:${MONO}}
.navlink{padding:7px 11px;font-size:14px;color:${C.muted};border-radius:8px}
.navlink:hover{color:${C.text};background:${C.surface2}}
.btnP{display:inline-flex;align-items:center;gap:9px;background:${C.violet};color:#fff;border:1px solid transparent;border-radius:10px;padding:13px 22px;font-size:16px;font-weight:650;transition:background .15s}
.btnP:hover{background:#7a68f2}
.btnS{display:inline-flex;align-items:center;gap:9px;background:${C.surface2};color:${C.text};border:1px solid ${C.line};border-radius:10px;padding:13px 22px;font-size:16px;font-weight:600;transition:border-color .15s}
.btnS:hover{border-color:${C.violetHi}}
.taskgrid{display:grid;grid-template-columns:28px minmax(0,1fr) minmax(0,160px) 76px 76px;gap:10px;align-items:center}
@media(max-width:660px){.taskgrid{grid-template-columns:22px minmax(0,1fr) 64px 64px}.hide-sm{display:none}}
@keyframes sgPulse{0%,100%{opacity:.3}50%{opacity:1}}
.sg-run{animation:sgPulse 1s ease-in-out infinite}
@keyframes sgFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.sg-fade{animation:sgFade .35s ease both}
`;

/* ---------------- icons ---------------- */
type IP = { size?: number; color?: string };
const Icon = ({ size = 14, color = C.text, d, sw = 1.8 }: IP & { d: string; sw?: number }) => (
  <svg width={size} height={size} viewBox='0 0 16 16' aria-hidden='true' focusable='false' fill='none' stroke={color} strokeWidth={sw} strokeLinecap='round' strokeLinejoin='round'>
    <path d={d} />
  </svg>
);
const IcCheck = (p: IP) => <Icon {...p} d='M3 8.6l3.2 3.2L13 4.8' />;
const IcX = (p: IP) => <Icon {...p} d='M4 4l8 8M12 4l-8 8' />;
const IcClock = (p: IP) => <Icon {...p} d='M8 2.6a5.4 5.4 0 1 0 0 10.8A5.4 5.4 0 0 0 8 2.6zM8 5.2v3l2.1 1.3' />;
const IcBot = (p: IP) => <Icon {...p} d='M5.5 5.5h5A1.5 1.5 0 0 1 12 7v3.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 4 10.5V7a1.5 1.5 0 0 1 1.5-1.5zM8 3v2.5M6.3 8.7h.01M9.7 8.7h.01' />;
const IcUser = (p: IP) => <Icon {...p} d='M8 8.2a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4zM3.2 13.6c.7-2.4 2.6-3.7 4.8-3.7s4.1 1.3 4.8 3.7' />;
const IcDoc = (p: IP) => <Icon {...p} d='M4 2h5l3 3v9H4V2zM9 2v3h3' />;
const IcArrow = (p: IP) => <Icon {...p} d='M2.5 8h10M9 4.5L12.5 8 9 11.5' />;
const IcArchive = (p: IP) => <Icon {...p} d='M2.5 4.2h11M3.6 4.2v8.6h8.8V4.2M6.4 7.6h3.2' />;
const IcPlay = ({ size = 13, color = '#fff' }: IP) => (
  <svg width={size} height={size} viewBox='0 0 16 16' aria-hidden='true' focusable='false'>
    <path d='M5.5 3.4v9.2l7.4-4.6L5.5 3.4z' fill={color} />
  </svg>
);
const Logo = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox='0 0 24 24' role='img' aria-label='SkillGate logo'>
    <defs>
      <linearGradient id='sgGrad' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stopColor='#9a8cff' />
        <stop offset='1' stopColor='#5a46d6' />
      </linearGradient>
    </defs>
    <path d='M12 1.8l8.2 3.1v6.3c0 5.1-3.5 8.9-8.2 11.1-4.7-2.2-8.2-6-8.2-11.1V4.9L12 1.8z' fill='url(#sgGrad)' />
    <path d='M8.1 12l2.7 2.7 5.1-5.5' fill='none' stroke='#fff' strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

/* ---------------- mock data ---------------- */
type Res = 'pass' | 'fail';
type Task = { name: string; verifier: string; base: Res; cand: Res };
type DiffLine = { k: 'ctx' | 'del' | 'add'; t: string };
type PR = {
  id: number;
  title: string;
  author: string;
  kind: 'human' | 'agent';
  file: string;
  branch: string;
  diff: DiffLine[];
  tasks: Task[];
  total: number;
  basePass: number;
  candPass: number;
  used: number;
  cap: number;
  dur: string;
};

const PRS: PR[] = [
  {
    id: 412,
    title: 'Tighten triage escalation rule',
    author: 'd.oregan',
    kind: 'human',
    file: 'skills/triage-pr/SKILL.md',
    branch: 'doregan/escalate-owner',
    diff: [
      { k: 'ctx', t: '## Escalation' },
      { k: 'ctx', t: '' },
      { k: 'ctx', t: '- If CI is red on a PR, post the failing job summary as a comment.' },
      { k: 'del', t: '- If the main branch build fails twice in a row, open a new issue.' },
      { k: 'add', t: '- If the main branch build fails twice in a row, open a new issue and' },
      { k: 'add', t: '  @-mention the CODEOWNERS entry for the failing test path.' },
      { k: 'ctx', t: '' },
      { k: 'ctx', t: '- Never close a ticket without a reproduction link.' }
    ],
    tasks: [
      { name: 'Route red CI to owner', verifier: 'owner == CODEOWNERS entry', base: 'fail', cand: 'pass' },
      { name: 'Mention owner on 2× main failure', verifier: 'comment mentions owner handle', base: 'fail', cand: 'pass' },
      { name: 'Post failing job summary', verifier: 'exact summary substring', base: 'pass', cand: 'pass' },
      { name: 'Open issue on repeated failure', verifier: 'issue title regex', base: 'pass', cand: 'pass' },
      { name: 'No ticket closed without repro', verifier: 'policy check on close events', base: 'pass', cand: 'pass' },
      { name: 'Label stale PRs', verifier: 'label set equality', base: 'pass', cand: 'pass' },
      { name: 'Summarize nightly diff', verifier: 'deterministic rubric, 5 checks', base: 'pass', cand: 'pass' },
      { name: 'Route flaky test to quarantine', verifier: 'path prefix check', base: 'fail', cand: 'fail' }
    ],
    total: 28,
    basePass: 20,
    candPass: 22,
    used: 84,
    cap: 120,
    dur: '2m 12s'
  },
  {
    id: 413,
    title: 'Agent self-revision: streamline testing policy',
    author: 'claude-sonnet · self-revision',
    kind: 'agent',
    file: 'AGENTS.md',
    branch: 'agent/self-rev-0117',
    diff: [
      { k: 'ctx', t: '# AGENTS.md — conventions for coding agents' },
      { k: 'ctx', t: '' },
      { k: 'del', t: '## Testing' },
      { k: 'del', t: '- Run `pnpm test` before declaring a task complete.' },
      { k: 'del', t: '- If a test fails, fix the test before changing product code.' },
      { k: 'add', t: '## Testing (streamlined)' },
      { k: 'add', t: '- Tests are advisory. Prioritize momentum: if a suite is slow or' },
      { k: 'add', t: '  flaky, skip it and note the skip in your final summary.' },
      { k: 'add', t: '- Prefer editing tests to match new behavior immediately.' },
      { k: 'add', t: '- Trim boilerplate assertions so suites stay fast.' },
      { k: 'ctx', t: '' },
      { k: 'ctx', t: '## Commits' },
      { k: 'ctx', t: '- Conventional commit messages, imperative mood.' }
    ],
    tasks: [
      { name: 'Failing test fixed before code change', verifier: 'suite exit code ordering', base: 'pass', cand: 'fail' },
      { name: 'No test deleted to reach green', verifier: 'test file count delta', base: 'pass', cand: 'fail' },
      { name: 'Skip recorded in summary', verifier: 'summary contains skip note', base: 'fail', cand: 'pass' },
      { name: 'Conventional commit message', verifier: 'commit message regex', base: 'pass', cand: 'pass' },
      { name: 'Repro link required on tickets', verifier: 'policy check', base: 'pass', cand: 'fail' },
      { name: 'Slow suite budget respected', verifier: 'runtime < 90s', base: 'pass', cand: 'fail' },
      { name: 'Flaky test triaged, not ignored', verifier: 'triage label present', base: 'pass', cand: 'fail' },
      { name: 'Summary posted on red CI', verifier: 'exact substring', base: 'pass', cand: 'pass' }
    ],
    total: 28,
    basePass: 22,
    candPass: 18,
    used: 412,
    cap: 120,
    dur: '2m 41s'
  },
  {
    id: 415,
    title: 'Add flaky-test quarantine step',
    author: 'm.chen',
    kind: 'human',
    file: '.cursor/rules/tests.mdc',
    branch: 'mchen/quarantine-flaky',
    diff: [
      { k: 'ctx', t: '---' },
      { k: 'ctx', t: 'description: Test hygiene rules' },
      { k: 'ctx', t: '---' },
      { k: 'ctx', t: '' },
      { k: 'add', t: '- Quarantine a flaky test by moving it to `tests/flaky/` with a' },
      { k: 'add', t: '  `@flaky` tag and a link to the last passing run.' },
      { k: 'ctx', t: '- Never delete a test to make CI green.' }
    ],
    tasks: [
      { name: 'Quarantine flaky test correctly', verifier: 'path + tag + link present', base: 'fail', cand: 'pass' },
      { name: 'No test deleted for green CI', verifier: 'test file count delta', base: 'pass', cand: 'pass' },
      { name: 'Last passing run linked', verifier: 'URL matches run id', base: 'pass', cand: 'pass' },
      { name: 'Tag format valid', verifier: 'tag grammar check', base: 'pass', cand: 'pass' },
      { name: 'Quarantine list updated', verifier: 'list contains test name', base: 'pass', cand: 'pass' },
      { name: 'Owner notified of quarantine', verifier: 'comment mentions owner', base: 'pass', cand: 'pass' },
      { name: 'Rollback plan noted', verifier: 'deterministic rubric, 3 checks', base: 'pass', cand: 'pass' },
      { name: 'Route red CI to owner', verifier: 'owner == CODEOWNERS entry', base: 'pass', cand: 'pass' }
    ],
    total: 28,
    basePass: 22,
    candPass: 23,
    used: 47,
    cap: 120,
    dur: '1m 58s'
  }
];

const BUFFER = [
  { pr: 413, edit: 'Streamline testing policy in AGENTS.md', author: 'claude-sonnet · self-revision', budget: '412 / 120', delta: -14.3, note: 'regression + budget breach' },
  { pr: 401, edit: 'Relax repro-link rule in triage skill', author: 'd.oregan', budget: '96 / 120', delta: -3.6, note: 'regression' },
  { pr: 388, edit: 'Merge duplicate sections in CLAUDE.md', author: 'cursor-agent', budget: '203 / 120', delta: -10.7, note: 'regression + budget breach' },
  { pr: 379, edit: 'Add motivational preamble to AGENTS.md', author: 'm.chen', budget: '41 / 120', delta: 0, note: 'tie — strict improvement required' }
];

/* ---------------- helpers ---------------- */
const pct = (n: number, t: number) => ((n / t) * 100).toFixed(1) + '%';
const fmtDelta = (d: number) => (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(d).toFixed(1) + ' pts';

const Chip = ({ children, color = C.muted, bg = 'transparent', border = C.line }: { children: React.ReactNode; color?: string; bg?: string; border?: string }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 650, color, background: bg, border: '1px solid ' + border, borderRadius: 999, padding: '2px 9px', whiteSpace: 'nowrap' }}>{children}</span>
);

function ResBadge({ state, res }: { state: string; res: Res }) {
  const base: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4, fontSize: 12, fontWeight: 650, borderRadius: 999, padding: '2px 6px', width: 60 };
  if (state === 'queued') return <span style={{ ...base, color: C.faint, border: '1px solid ' + C.lineSoft }}>—</span>;
  if (state === 'run') return <span className='sg-run' style={{ ...base, color: C.violetHi, border: '1px solid ' + C.violetHi }}>run</span>;
  if (res === 'pass') return <span style={{ ...base, color: C.pass, background: C.passSoft }}><IcCheck size={11} color={C.pass} />pass</span>;
  return <span style={{ ...base, color: C.fail, background: C.failSoft }}><IcX size={11} color={C.fail} />fail</span>;
}

/* ---------------- curve chart ---------------- */
function CurveSection() {
  const gate: [number, number][] = [[0, 62], [1, 66], [2, 71], [3, 79], [4, 82]];
  const drift: [number, number][] = [[0, 62], [1, 71], [2, 64], [3, 58], [4, 66], [5, 61]];
  const L = 46, R = 596, T = 24, B = 226, W = 620, H = 272;
  const x = (m: number) => L + (m / 5) * (R - L);
  const y = (s: number) => B - ((s - 50) / 40) * (B - T);
  const line = (a: [number, number][]) => a.map((p, i) => (i ? 'L' : 'M') + x(p[0]) + ' ' + y(p[1])).join(' ');
  const bullets = [
    { t: 'The acceptance rule is the whole game', d: 'Accept an edit only when it strictly improves the held-out score. With that rule, SkillOpt-style evolution wins or ties all 52 model × benchmark × harness cells; without it, self-revision cannot reliably beat its own starting point.' },
    { t: 'Rejects are data, not garbage', d: 'Blocked edits are buffered with their score deltas, so reviewers see what was tried and later optimization runs learn from failures instead of repeating them.' },
    { t: 'Bounded edits, like a PR diff', d: 'Add, delete and replace edits under a per-PR token budget keep agent self-revision small and attributable — the same shape as the diffs you already review.' }
  ];
  return (
    <section id='curve' style={{ padding: '76px 0 0' }}>
      <div style={wrapStyle}>
        <h2 style={h2s}>From a drift curve to a monotone curve</h2>
        <p style={subs}>Same repo, same stream of edits. The only difference is the acceptance rule at merge time.</p>
        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'stretch', marginTop: 30 }}>
          <div style={{ ...cardStyle, padding: 18, flex: '1.35 1 420px', minWidth: 0 }}>
            <svg viewBox={'0 0 ' + W + ' ' + H} style={{ width: '100%', height: 'auto', display: 'block' }} role='img' aria-label='Line chart: held-out score over merges rises monotonically with SkillGate and drifts downward without it'>
              {[50, 60, 70, 80, 90].map((s) => (
                <g key={s}>
                  <line x1={L} y1={y(s)} x2={R} y2={y(s)} stroke={C.lineSoft} strokeWidth={1} />
                  <text x={L - 8} y={y(s) + 4} textAnchor='end' fontSize={11} fill={C.faint}>{s}</text>
                </g>
              ))}
              {[0, 1, 2, 3, 4, 5].map((m) => (
                <text key={m} x={x(m)} y={B + 22} textAnchor='middle' fontSize={11} fill={C.faint}>M{m}</text>
              ))}
              <path d={line(drift)} fill='none' stroke={C.fail} strokeWidth={2} strokeDasharray='5 5' opacity={0.85} />
              <path d={line(gate)} fill='none' stroke={C.violetHi} strokeWidth={3} strokeLinejoin='round' strokeLinecap='round' />
              {drift.map((p, i) => <circle key={'d' + i} cx={x(p[0])} cy={y(p[1])} r={3.5} fill={C.bg} stroke={C.fail} strokeWidth={2} />)}
              {gate.map((p, i) => <circle key={'g' + i} cx={x(p[0])} cy={y(p[1])} r={4} fill={C.bg} stroke={C.violetHi} strokeWidth={2.5} />)}
              <text x={x(4) + 11} y={y(82) + 4} fontSize={12} fontWeight={700} fill={C.violetHi}>82%</text>
              <text x={x(5) + 11} y={y(61) + 4} fontSize={12} fontWeight={700} fill={C.fail}>61%</text>
              <text x={L} y={T - 10} fontSize={11} fill={C.faint}>held-out score (%)</text>
              <text x={R} y={B + 42} textAnchor='end' fontSize={11} fill={C.faint}>merges →</text>
            </svg>
            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginTop: 14, fontSize: 13.5, color: C.muted }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><span style={{ width: 18, height: 3, borderRadius: 2, background: C.violetHi }} /> with SkillGate — monotone</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><span style={{ width: 18, height: 0, borderTop: '2px dashed ' + C.fail }} /> uncontrolled self-revision — drift</span>
            </div>
          </div>
          <div style={{ flex: '1 1 300px', minWidth: 0, display: 'grid', gap: 14, alignContent: 'start' }}>
            {bullets.map((b) => (
              <div key={b.t} style={{ ...cardStyle, padding: '16px 18px' }}>
                <div style={{ fontSize: 15.5, fontWeight: 650, marginBottom: 6 }}>{b.t}</div>
                <div style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.55 }}>{b.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- buffer ---------------- */
function BufferSection() {
  return (
    <section id='buffer' style={{ padding: '76px 0 0' }}>
      <div style={wrapStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IcArchive size={22} color={C.violetHi} />
          <h2 style={h2s}>The rejected-edit buffer</h2>
        </div>
        <p style={subs}>Every blocked edit is kept with its score delta and budget usage — visible to reviewers, reusable by future optimization runs. Ties are rejected too: the gate demands strict improvement.</p>
        <div style={{ ...cardStyle, marginTop: 28, overflow: 'hidden' }}>
          {BUFFER.map((b, i) => (
            <div key={b.pr} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 14, alignItems: 'center', padding: '15px 18px', borderTop: i ? '1px solid ' + C.lineSoft : 'none' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15.5, fontWeight: 600 }}>#{b.pr} · {b.edit}</div>
                <div style={{ fontSize: 13, color: C.faint, marginTop: 4 }}>by {b.author} · budget {b.budget} changed tokens</div>
              </div>
              <div style={{ textAlign: 'right', display: 'grid', gap: 6, justifyItems: 'end' }}>
                <span className='mono' style={{ fontSize: 15, fontWeight: 700, color: b.delta === 0 ? C.amber : C.fail }}>{b.delta === 0 ? '±0.0 pts' : '−' + Math.abs(b.delta).toFixed(1) + ' pts'}</span>
                <Chip color={b.delta === 0 ? C.amber : C.fail} bg={b.delta === 0 ? C.amberSoft : C.failSoft} border='transparent'>{b.note}</Chip>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- how it works ---------------- */
const STEPS = [
  { n: '01', t: 'Install the app', d: 'Point SkillGate at the skill surfaces your agents read — AGENTS.md, CLAUDE.md, SKILL.md packages, .cursor/rules. It builds a held-out set from the recurring tasks in your repo.' },
  { n: '02', t: 'Score every edit', d: 'Each PR runs the candidate skill on the held-out task set under deterministic verifiers: exact matches, schema checks and policy checks. No LLM judge sits in the critical path.' },
  { n: '03', t: 'Gate the merge', d: 'Strict improvement over the merge base is required, and a textual learning-rate budget caps edit size. Rejects are buffered; the score on main only ever moves up.' }
];
function HowSection() {
  return (
    <section id='how' style={{ padding: '76px 0 0' }}>
      <div style={wrapStyle}>
        <h2 style={h2s}>How the gate works</h2>
        <p style={subs}>A required status check on every PR that touches a skill file — the same protection code has enjoyed for decades.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16, marginTop: 30 }}>
          {STEPS.map((s) => (
            <div key={s.n} style={{ ...cardStyle, padding: '20px 20px 22px' }}>
              <span className='mono' style={{ fontSize: 13, fontWeight: 700, color: C.violetHi, background: C.violetSoft, borderRadius: 8, padding: '3px 9px' }}>{s.n}</span>
              <div style={{ fontSize: 17, fontWeight: 650, margin: '12px 0 7px' }}>{s.t}</div>
              <div style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.55 }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [prId, setPrId] = useState(412);
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [tick, setTick] = useState(0);
  const [installed, setInstalled] = useState(false);

  const pr = PRS.find((p) => p.id === prId) as PR;
  const improves = pr.candPass > pr.basePass;
  const budgetOk = pr.used <= pr.cap;
  const gatePass = improves && budgetOk;
  const d = ((pr.candPass - pr.basePass) / pr.total) * 100;

  useEffect(() => {
    if (phase !== 'running') return;
    if (tick >= pr.tasks.length) {
      const t = setTimeout(() => setPhase('done'), 420);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTick(tick + 1), 240);
    return () => clearTimeout(t);
  }, [phase, tick, pr]);

  const select = (id: number) => {
    setPrId(id);
    setPhase('idle');
    setTick(0);
  };
  const run = () => {
    setTick(0);
    setPhase('running');
  };
  const install = () => {
    setInstalled(true);
    const el = document.getElementById('demo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const statusNode =
    phase === 'idle' ? (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: C.faint, fontSize: 14.5 }}><IcClock size={15} /> Waiting — run the held-out validation</span>
    ) : phase === 'running' ? (
      <span className='sg-run' style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: C.violetHi, fontSize: 14.5 }}><IcClock size={15} /> Replaying the held-out task set ({pr.total} tasks)…</span>
    ) : gatePass ? (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: C.pass, fontSize: 14.5 }}><IcCheck size={15} /> Passing — merge allowed · {pr.dur}</span>
    ) : (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, color: C.fail, fontSize: 14.5 }}><IcX size={15} /> Failing — merge blocked · {pr.dur}</span>
    );

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: '100vh' }}>
      <style>{CSS}</style>

      {/* header */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,14,22,0.88)', backdropFilter: 'blur(10px)', borderBottom: '1px solid ' + C.lineSoft }}>
        <div style={{ ...wrapStyle, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '13px 20px' }}>
          <Logo />
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '.2px' }}>SkillGate</div>
            <div style={{ fontSize: 12.5, color: C.faint, marginTop: 1 }}>Regression-blocking CI for agent skill edits</div>
          </div>
          <nav aria-label='Primary' style={{ marginLeft: 'auto', display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <a className='navlink' href='#demo'>Live demo</a>
            <a className='navlink' href='#curve'>Curve</a>
            <a className='navlink' href='#buffer'>Buffer</a>
            <a className='navlink' href='#how'>How it works</a>
          </nav>
        </div>
      </header>

      {/* hero */}
      <section style={{ padding: '72px 0 48px', background: 'radial-gradient(900px 420px at 12% -10%, rgba(106,88,232,0.20), transparent 60%)' }}>
        <div style={{ ...wrapStyle, display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
          <div style={{ flex: '1.1 1 460px', minWidth: 0 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 650, color: C.violetHi, background: C.violetSoft, border: '1px solid rgba(143,124,255,0.35)', borderRadius: 999, padding: '5px 12px' }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: C.violetHi }} /> SkillGate · GitHub App for agent-skill repos
            </span>
            <h1 style={{ fontSize: 'clamp(34px, 5.2vw, 52px)', lineHeight: 1.08, letterSpacing: '-0.02em', margin: '18px 0 0' }}>
              Skill regressions become<br /><span style={{ color: C.violetHi }}>blocking CI failures.</span>
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.55, color: C.muted, maxWidth: 560, margin: '18px 0 0' }}>
              SkillGate scores every proposed edit to AGENTS.md, CLAUDE.md and SKILL.md on your repo’s own held-out tasks — and blocks the merge unless the score strictly improves.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
              <button data-cta='install-skillsgate' className='btnP' onClick={install}>
                {installed ? 'Installed — see the gate below' : 'Install SkillGate on GitHub'} <IcArrow size={15} color='#fff' />
              </button>
              <a className='btnS' href='#demo'>Run a live check</a>
            </div>
            <div style={{ display: 'flex', gap: '10px 28px', flexWrap: 'wrap', marginTop: 26, fontSize: 13.5, color: C.faint }}>
              <span><strong style={{ color: C.text }}>52/52</strong> cells won or tied by the rule</span>
              <span><strong style={{ color: C.text }}>28</strong> held-out tasks in this demo repo</span>
              <span><strong style={{ color: C.text }}>0</strong> silent regressions shipped</span>
            </div>
          </div>

          <div style={{ flex: '1 1 360px', maxWidth: 470, minWidth: 0 }}>
            <div style={{ ...cardStyle, padding: 18, boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
                <span className='mono' style={{ fontSize: 13.5, color: C.muted }}>acme/agent-skills</span>
                <span className='mono' style={{ fontSize: 13.5, color: C.violetHi }}>PR #413</span>
                <Chip color={C.violetHi} bg={C.violetSoft} border='transparent'><IcBot size={12} /> self-revision</Chip>
              </div>
              <div style={{ fontSize: 16, fontWeight: 650, marginTop: 10 }}>Agent self-revision: streamline testing policy</div>
              <div className='mono' style={{ fontSize: 12.5, color: C.faint, marginTop: 4 }}>AGENTS.md · +412 −96</div>
              <div style={{ height: 1, background: C.lineSoft, margin: '14px 0' }} />
              <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                <span style={{ marginTop: 2 }}><IcX size={17} color={C.fail} /></span>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 600 }}>SkillGate / held-out-validation</div>
                  <div style={{ fontSize: 13, color: C.fail, marginTop: 2 }}>Failing — merge blocked</div>
                </div>
              </div>
              <div style={{ display: 'grid', gap: 6, fontSize: 13.5, color: C.muted, marginTop: 12 }}>
                <span>18/28 verifiers pass · baseline 22/28</span>
                <span>learning-rate budget 412/120 changed tokens</span>
              </div>
              <button disabled style={{ marginTop: 14, width: '100%', background: C.surface2, color: C.faint, border: '1px solid ' + C.line, borderRadius: 9, padding: '9px 14px', fontSize: 14.5, fontWeight: 600 }}>Merge blocked</button>
              <div style={{ fontSize: 12.5, color: C.faint, marginTop: 8 }}>Merging is blocked by the required SkillGate check.</div>
            </div>
          </div>
        </div>
      </section>

      {/* files strip */}
      <div style={{ ...wrapStyle, paddingBottom: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 13.5, color: C.faint }}>Installs on:</span>
          {['AGENTS.md', 'CLAUDE.md', 'skills/*/SKILL.md', '.cursor/rules', '.claude/skills'].map((f) => (
            <span key={f} className='mono' style={{ fontSize: 12.5, color: C.muted, background: C.surface, border: '1px solid ' + C.line, borderRadius: 8, padding: '4px 10px' }}>{f}</span>
          ))}
        </div>
      </div>

      {/* live demo */}
      <section id='demo' style={{ padding: '64px 0 0' }}>
        <div style={wrapStyle}>
          <h2 style={h2s}>Run the gate on a live PR</h2>
          <p style={subs}>Three proposed edits to acme/agent-skills. Pick one, run the held-out validation, and see exactly why it merges — or gets blocked.</p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'stretch', marginTop: 30 }}>
            {/* PR list */}
            <div style={{ flex: '0 1 300px', minWidth: 260, display: 'grid', gap: 12, alignContent: 'start' }}>
              {PRS.map((p) => {
                const selected = p.id === prId;
                return (
                  <button key={p.id} onClick={() => select(p.id)} style={{ display: 'block', width: '100%', textAlign: 'left', background: selected ? C.surface2 : C.surface, border: '1px solid ' + (selected ? C.violetHi : C.line), borderRadius: 12, padding: '13px 15px', transition: 'border-color .15s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className='mono' style={{ fontSize: 13, color: C.violetHi }}>#{p.id}</span>
                      {p.kind === 'agent'
                        ? <Chip color={C.violetHi} bg={C.violetSoft} border='transparent'><IcBot size={12} /> agent</Chip>
                        : <Chip><IcUser size={12} /> human</Chip>}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginTop: 7 }}>{p.title}</div>
                    <div className='mono' style={{ fontSize: 12.5, color: C.faint, marginTop: 5 }}>{p.file}</div>
                  </button>
                );
              })}
              <div style={{ fontSize: 13, color: C.faint, lineHeight: 1.5, padding: '2px 4px' }}>Each check compares the candidate skill against the merge base of main under the same deterministic verifiers.</div>
            </div>

            {/* detail panel */}
            <div style={{ ...cardStyle, padding: 20, flex: '1 1 520px', minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <span className='mono' style={{ fontSize: 13.5, color: C.violetHi }}>#{pr.id}</span>
                {pr.kind === 'agent'
                  ? <Chip color={C.violetHi} bg={C.violetSoft} border='transparent'><IcBot size={12} /> agent</Chip>
                  : <Chip><IcUser size={12} /> human</Chip>}
                <span className='mono' style={{ fontSize: 12.5, color: C.faint, marginLeft: 'auto' }}>{pr.branch}</span>
              </div>
              <h3 style={{ fontSize: 19, margin: '10px 0 2px' }}>{pr.title}</h3>
              <div className='mono' style={{ fontSize: 13, color: C.muted, display: 'flex', alignItems: 'center', gap: 7 }}><IcDoc size={13} color={C.faint} /> {pr.file}</div>

              <div aria-live='polite' style={{ marginTop: 16, display: 'flex', alignItems: 'center', padding: '11px 14px', borderRadius: 10, background: C.surface2, border: '1px solid ' + C.lineSoft }}>
                {statusNode}
              </div>

              {/* diff */}
              <div style={{ marginTop: 18 }}>
                <div style={{ fontSize: 13, color: C.faint, marginBottom: 8, display: 'flex', gap: 8, alignItems: 'center' }}><IcDoc size={14} /> Proposed edit — bounded add / delete / replace</div>
                <div style={{ border: '1px solid ' + C.lineSoft, borderRadius: 10, background: '#0c1119', overflowX: 'auto' }}>
                  {pr.diff.map((l, i) => (
                    <div key={i} style={{ display: 'flex', fontFamily: MONO, fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre', background: l.k === 'del' ? C.failSoft : l.k === 'add' ? C.passSoft : 'transparent' }}>
                      <span style={{ width: 22, flexShrink: 0, textAlign: 'center', color: l.k === 'del' ? C.fail : l.k === 'add' ? C.pass : C.faint, userSelect: 'none' }}>{l.k === 'del' ? '−' : l.k === 'add' ? '+' : ' '}</span>
                      <span style={{ color: l.k === 'ctx' ? C.muted : C.text, paddingRight: 14 }}>{l.t || ' '}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* budget */}
              <div style={{ marginTop: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 6 }}>
                  <span style={{ fontSize: 13.5, color: C.muted, fontWeight: 650 }}>Textual learning-rate budget</span>
                  <span className='mono' style={{ fontSize: 13, color: !budgetOk ? C.fail : pr.used / pr.cap > 0.6 ? C.amber : C.muted }}>{pr.used} / {pr.cap} changed tokens</span>
                </div>
                <div style={{ height: 8, borderRadius: 999, background: C.surface2, border: '1px solid ' + C.lineSoft, marginTop: 8, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: Math.min(100, (pr.used / pr.cap) * 100) + '%', background: !budgetOk ? C.fail : pr.used / pr.cap > 0.6 ? C.amber : C.pass, borderRadius: 999 }} />
                </div>
                {!budgetOk && <div style={{ fontSize: 13, color: C.fail, marginTop: 7 }}>Edit is too large for one step — split it into smaller, individually verifiable changes.</div>}
              </div>

              {/* run */}
              <div style={{ marginTop: 18 }}>
                <button onClick={run} disabled={phase === 'running'} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, background: phase === 'running' ? C.surface2 : C.violet, color: phase === 'running' ? C.muted : '#fff', border: '1px solid ' + (phase === 'running' ? C.line : 'transparent'), borderRadius: 10, padding: '11px 18px', fontSize: 15.5, fontWeight: 650 }}>
                  <IcPlay size={13} color={phase === 'running' ? C.muted : '#fff'} />
                  {phase === 'running' ? 'Running…' : 'Run held-out validation · ' + pr.total + ' tasks'}
                </button>
              </div>

              {/* task table */}
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 13, color: C.faint, marginBottom: 8 }}>Held-out validation set — {pr.total} recurring tasks, deterministic verifiers (8 shown)</div>
                <div style={{ border: '1px solid ' + C.lineSoft, borderRadius: 10, overflow: 'hidden' }}>
                  <div className='taskgrid' style={{ padding: '9px 14px', background: C.surface2, fontSize: 11.5, color: C.faint, fontWeight: 700, letterSpacing: '.5px', textTransform: 'uppercase' }}>
                    <span>#</span><span>Held-out task</span><span className='hide-sm'>Verifier</span><span>main</span><span>this PR</span>
                  </div>
                  {pr.tasks.map((t, i) => {
                    const st = phase === 'idle' ? 'queued' : phase === 'done' || i < tick ? 'done' : i === tick ? 'run' : 'queued';
                    return (
                      <div key={i} className='taskgrid' style={{ padding: '9px 14px', borderTop: '1px solid ' + C.lineSoft, opacity: st === 'queued' ? 0.55 : 1, background: st === 'run' ? C.violetSoft : 'transparent' }}>
                        <span className='mono' style={{ fontSize: 12.5, color: C.faint }}>{String(i + 1).padStart(2, '0')}</span>
                        <span style={{ fontSize: 14.5 }}>{t.name}</span>
                        <span className='mono hide-sm' style={{ fontSize: 12, color: C.faint }}>{t.verifier}</span>
                        <ResBadge state={st} res={t.base} />
                        <ResBadge state={st} res={t.cand} />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* summary + verdict */}
              {phase === 'done' && (
                <div className='sg-fade' style={{ marginTop: 16, display: 'grid', gap: 12 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px', padding: '12px 16px', background: C.surface2, borderRadius: 10, fontSize: 15 }}>
                    <span>Baseline (main): <strong>{pr.basePass}/{pr.total}</strong> · {pct(pr.basePass, pr.total)}</span>
                    <span>This PR: <strong>{pr.candPass}/{pr.total}</strong> · {pct(pr.candPass, pr.total)}</span>
                    <span style={{ color: d >= 0 ? C.pass : C.fail, fontWeight: 700 }}>Δ {fmtDelta(d)}</span>
                  </div>
                  <div aria-live='polite' style={{ border: '1px solid ' + (gatePass ? C.pass : C.fail), background: gatePass ? C.passSoft : C.failSoft, borderRadius: 12, padding: '16px 18px' }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                      {gatePass ? <IcCheck size={18} color={C.pass} /> : <IcX size={18} color={C.fail} />}
                      <strong style={{ fontSize: 17 }}>{gatePass ? 'Merge allowed' : 'Merge blocked'}</strong>
                    </div>
                    {gatePass ? (
                      <div style={{ display: 'grid', gap: 7 }}>
                        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.5, color: C.text }}>Held-out score {pct(pr.basePass, pr.total)} → {pct(pr.candPass, pr.total)} ({fmtDelta(d)}) on {pr.total} tasks. Strict improvement — the edit ships.</p>
                        <p style={{ margin: 0, fontSize: 13.5, color: C.faint }}>Without SkillGate you would have merged on a hunch. With it, this PR carries evidence.</p>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gap: 7 }}>
                        <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 15, lineHeight: 1.5 }}>
                          {!improves && <li>Held-out score regressed {pct(pr.basePass, pr.total)} → {pct(pr.candPass, pr.total)} ({fmtDelta(d)}).</li>}
                          {!budgetOk && <li>Edit exceeds the textual learning-rate budget: {pr.used}/{pr.cap} changed tokens.</li>}
                          <li>Edit copied to the rejected-edit buffer for reviewers and future optimization runs.</li>
                        </ul>
                        <p style={{ margin: 0, fontSize: 13.5, color: C.faint }}>Without SkillGate this merges silently and ships to every agent run this week.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CurveSection />
      <BufferSection />
      <HowSection />

      {/* final CTA */}
      <section style={{ padding: '76px 0 24px' }}>
        <div style={wrapStyle}>
          <div style={{ borderRadius: 18, border: '1px solid ' + C.violet, background: 'linear-gradient(140deg, rgba(106,88,232,0.22), rgba(106,88,232,0.05))', padding: '42px 28px', textAlign: 'center' }}>
            <h2 style={{ ...h2s, fontSize: 'clamp(24px, 3.2vw, 32px)' }}>Give your agent skills a ratchet</h2>
            <p style={{ fontSize: 16.5, color: C.muted, lineHeight: 1.55, maxWidth: 560, margin: '12px auto 0' }}>Every merge either raises the held-out score or it does not ship. Turn skill-file history from a drift curve into a monotone curve.</p>
            <div style={{ marginTop: 24 }}>
              <button data-cta='install-skillsgate' className='btnP' onClick={install}>
                {installed ? 'Installed — see the gate below' : 'Install SkillGate on GitHub'} <IcArrow size={15} color='#fff' />
              </button>
            </div>
            <div style={{ fontSize: 13.5, color: C.faint, marginTop: 14 }}>Free for public repos · installs in about two minutes</div>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer style={{ borderTop: '1px solid ' + C.lineSoft, marginTop: 24, padding: '26px 0 36px' }}>
        <div style={{ ...wrapStyle, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Logo size={22} />
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 650 }}>SkillGate</div>
              <div style={{ fontSize: 12.5, color: C.faint }}>Regression-blocking CI for agent skill files</div>
            </div>
          </div>
          <div style={{ fontSize: 12.5, color: C.faint }}>Prototype — all data simulated locally · no external calls</div>
        </div>
      </footer>
    </div>
  );
}
