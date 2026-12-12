import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { bufferSeed, candidates, historyDrift, historyMonotone } from './data';
import type { BufferEntry, CandidateEdit, TaskOutcome } from './data';

const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#0B1220;color:#E7EEF8;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
.container{max-width:1100px;margin:0 auto;padding-left:20px;padding-right:20px}
.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace}
a{color:inherit;text-decoration:none}
button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid #8B72F0;outline-offset:2px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;border:none;border-radius:12px;padding:13px 20px;font-size:15.5px;font-weight:650;letter-spacing:.01em;transition:transform .16s ease,filter .16s ease,background .16s ease}
.btn:hover{transform:translateY(-1px);filter:brightness(1.08)}
.btn:disabled{opacity:.45;cursor:not-allowed;transform:none;filter:none}
.card{background:#121B2E;border:1px solid #24334D;border-radius:16px}
.nav{display:flex;gap:22px;font-size:15px;color:#C7D3E6}
.nav a:hover{color:#FFFFFF}
@media(max-width:620px){.nav{display:none}}
.two-col{display:grid;grid-template-columns:1.12fr .88fr;gap:20px;align-items:stretch}
@media(max-width:920px){.two-col{grid-template-columns:1fr}}
.three-col{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media(max-width:780px){.three-col{grid-template-columns:1fr}}
.pr-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:24px 0 18px}
@media(max-width:780px){.pr-tabs{grid-template-columns:1fr}}
.tab{text-align:left;background:#0F1727;border:1px solid #24334D;border-radius:14px;padding:12px 14px;transition:border-color .15s ease,background .15s ease}
.tab:hover{border-color:#3A4E77}
.tab[data-active='true']{background:#16233C;border-color:#6C4FE8}
.buffer-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
th{text-align:left;font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:#A5B4CB;font-weight:650;padding:11px 16px;border-bottom:1px solid #24334D;white-space:nowrap}
td{padding:10px 16px;border-bottom:1px solid #1B2740;font-size:15px;vertical-align:middle}
tbody tr:last-child td{border-bottom:none}
`;

const btnPrimary: CSSProperties = { background: '#6C4FE8', color: '#FFFFFF' };
const btnGhost: CSSProperties = { background: 'transparent', color: '#E7EEF8', border: '1px solid #3A4E77' };

const chip = (bg: string, fg: string): CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '4px 10px',
  borderRadius: 999,
  background: bg,
  color: fg,
  fontSize: 13,
  fontWeight: 600,
  whiteSpace: 'nowrap',
});

const fmtDelta = (d: number) => (d > 0 ? '+' : '') + d.toFixed(1);

/* ---------- inline SVG icons ---------- */

type IconProps = { size?: number; color?: string };

function SvgCheck({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M3 8.6l3.3 3.3L13.2 4.6' stroke={color} strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function SvgCross({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6' stroke={color} strokeWidth='2.1' strokeLinecap='round' />
    </svg>
  );
}

function SvgAlert({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M8 2.2L14.6 13.4H1.4L8 2.2z' stroke={color} strokeWidth='1.7' strokeLinejoin='round' />
      <path d='M8 6.6v3' stroke={color} strokeWidth='1.7' strokeLinecap='round' />
      <circle cx='8' cy='11.7' r='1' fill={color} />
    </svg>
  );
}

function SvgPlay({ size = 12, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M4.5 3.2v9.6L12.4 8 4.5 3.2z' fill={color} />
    </svg>
  );
}

function SvgArrowUpRight({ size = 15, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M4.5 11.5L11.5 4.5M5.5 4.5h6v6' stroke={color} strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function SvgBranch({ size = 14, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <circle cx='4.5' cy='4' r='1.8' stroke={color} strokeWidth='1.6' />
      <circle cx='4.5' cy='12' r='1.8' stroke={color} strokeWidth='1.6' />
      <circle cx='11.5' cy='5.5' r='1.8' stroke={color} strokeWidth='1.6' />
      <path d='M4.5 6v4M11.5 7.3c0 2.2-2 2.6-4.4 2.9' stroke={color} strokeWidth='1.6' strokeLinecap='round' />
    </svg>
  );
}

function SvgLock({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <rect x='3.4' y='7' width='9.2' height='7' rx='1.6' stroke={color} strokeWidth='1.6' />
      <path d='M5.6 7V5.4a2.4 2.4 0 014.8 0V7' stroke={color} strokeWidth='1.6' strokeLinecap='round' />
    </svg>
  );
}

function SvgBeaker({ size = 18, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M6 2h4M6.8 2v4.2L3.4 12a1.8 1.8 0 001.6 2.6h6a1.8 1.8 0 001.6-2.6L9.2 6.2V2' stroke={color} strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function SvgInbox({ size = 16, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' fill='none' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M2 9.5V12a1.5 1.5 0 001.5 1.5h9A1.5 1.5 0 0014 12V9.5M2 9.5L3.8 3.6A1.5 1.5 0 015.2 2.5h5.6a1.5 1.5 0 011.4 1.1L14 9.5M2 9.5h3.5l1 1.6h3l1-1.6H14' stroke={color} strokeWidth='1.4' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true' style={{ flexShrink: 0 }}>
      <path d='M16 2.4l11.2 4.1v8.9c0 7.4-4.8 12.7-11.2 14.6C9.6 28.1 4.8 22.8 4.8 15.4V6.5L16 2.4z' fill='#6C4FE8' />
      <path d='M10.6 16.2l3.9 3.9 7.3-7.7' stroke='#FFFFFF' strokeWidth='2.7' fill='none' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

/* ---------- shared pieces ---------- */

function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div style={{ maxWidth: 740 }}>
      <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#8B72F0' }}>{eyebrow}</div>
      <h2 style={{ fontSize: 'clamp(24px,3.4vw,32px)', fontWeight: 750, letterSpacing: '-0.015em', margin: '10px 0', lineHeight: 1.15 }}>{title}</h2>
      <p style={{ fontSize: 16.5, color: '#A5B4CB', margin: 0, lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function Header({ onInstall }: { onInstall: () => void }) {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(11,18,32,.86)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #1B2740' }}>
      <div className='container' style={{ display: 'flex', alignItems: 'center', gap: 16, height: 66 }}>
        <a href='#top' aria-label='SkillGate home' style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
          <Logo size={30} />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2, minWidth: 0 }}>
            <span style={{ fontWeight: 750, fontSize: 17, letterSpacing: '.01em' }}>SkillGate</span>
            <span style={{ fontSize: 12, color: '#A5B4CB', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Regression-blocking CI for agent skills</span>
          </span>
        </a>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 18 }}>
          <nav className='nav' aria-label='Sections'>
            <a href='#demo'>Demo</a>
            <a href='#curve'>Why</a>
            <a href='#buffer'>Buffer</a>
            <a href='#how'>How it works</a>
          </nav>
          <button className='btn' style={{ ...btnPrimary, padding: '9px 16px', fontSize: 14.5 }} onClick={onInstall}>Install</button>
        </div>
      </div>
    </header>
  );
}

const heroStats = [
  { v: '52/52', l: 'benchmark cells won with this acceptance rule' },
  { v: '87', l: 'held-out tasks per repo, deterministic verifiers' },
  { v: '0', l: 'silent skill regressions shipped' },
];

function Hero({ onInstall }: { onInstall: () => void }) {
  return (
    <section id='top' style={{ position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden='true' style={{ position: 'absolute', inset: 0, background: 'radial-gradient(880px 400px at 50% -60px, rgba(108,79,232,.30), rgba(108,79,232,0) 70%)' }} />
      <div className='container' style={{ position: 'relative', paddingTop: 76, paddingBottom: 60, textAlign: 'center', maxWidth: 920 }}>
        <span style={{ ...chip('rgba(139,114,240,.16)', '#C7B8FF'), fontSize: 13.5, padding: '6px 14px' }}>
          <SvgBranch size={13} color='#C7B8FF' /> GitHub App merge gate for agent skill files
        </span>
        <h1 style={{ fontSize: 'clamp(31px,5.2vw,52px)', fontWeight: 800, letterSpacing: '-0.022em', lineHeight: 1.08, margin: '20px auto 16px', maxWidth: 820 }}>
          Skill regressions become blocking CI failures.
        </h1>
        <p style={{ fontSize: 'clamp(16px,2vw,18.5px)', color: '#B9C6DC', maxWidth: 720, margin: '0 auto 28px', lineHeight: 1.6 }}>
          SkillGate scores every proposed edit to AGENTS.md, CLAUDE.md and SKILL.md packages on your repo&rsquo;s own held-out tasks — and lets the merge through only if the score strictly improves.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <button data-cta='' className='btn' style={btnPrimary} onClick={onInstall}>
            Install SkillGate on GitHub <SvgArrowUpRight size={15} color='currentColor' />
          </button>
          <a href='#demo' className='btn' style={btnGhost}>
            <SvgPlay size={12} color='currentColor' /> Run the demo gate
          </a>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 34 }}>
          {heroStats.map((s) => (
            <div key={s.v} style={{ display: 'flex', alignItems: 'baseline', gap: 8, border: '1px solid #24334D', background: '#0F1727', borderRadius: 12, padding: '10px 14px' }}>
              <span style={{ fontWeight: 750, fontSize: 17, color: '#C7B8FF' }}>{s.v}</span>
              <span style={{ fontSize: 13.5, color: '#A5B4CB' }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- demo: diff + console ---------- */

function DiffCard({ edit }: { edit: CandidateEdit }) {
  return (
    <div className='card' style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid #1B2740' }}>
        <SvgBranch size={14} color='#8FA3C0' />
        <span className='mono' style={{ fontSize: 14, fontWeight: 600 }}>acme/agents-core/{edit.file}</span>
        <span className='mono' style={{ fontSize: 12.5, color: '#8FA3C0', padding: '2px 8px', border: '1px solid #24334D', borderRadius: 6 }}>pr/{edit.branch}</span>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 10, fontSize: 13, fontWeight: 650 }}>
          <span style={{ color: '#6EE7B7' }}>+{edit.added}</span>
          <span style={{ color: '#FCA5A5' }}>−{edit.deleted}</span>
        </span>
      </div>
      <div style={{ overflowX: 'auto', flex: 1, padding: '10px 0', minHeight: 220 }}>
        {edit.diff.map((l, i) => {
          const bg = l.kind === 'add' ? 'rgba(52,211,153,.10)' : l.kind === 'del' ? 'rgba(248,113,113,.10)' : 'transparent';
          const fg = l.kind === 'add' ? '#A9F0D6' : l.kind === 'del' ? '#FBC5C5' : '#9DAFC9';
          const mark = l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ' ';
          const markColor = l.kind === 'add' ? '#34D399' : l.kind === 'del' ? '#F87171' : '#5C6F8E';
          return (
            <div key={i} style={{ display: 'flex', background: bg, padding: '1.5px 12px', minWidth: 'max-content' }}>
              <span className='mono' style={{ width: 22, flexShrink: 0, color: markColor, fontSize: 13.5 }}>{mark}</span>
              <span className='mono' style={{ whiteSpace: 'pre', fontSize: 13.5, color: fg, lineHeight: 1.65 }}>{l.text || ' '}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LogBox({ logs }: { logs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [logs]);
  return (
    <div ref={ref} aria-live='polite' style={{ background: '#0A101E', border: '1px solid #1B2740', borderRadius: 12, padding: 12, minHeight: 190, maxHeight: 230, overflowY: 'auto', flex: 1 }}>
      {logs.length === 0 && <div className='mono' style={{ fontSize: 13.5, color: '#5C6F8E' }}>$ waiting…</div>}
      {logs.map((l, i) => (
        <div key={i} className='mono' style={{ fontSize: 13.5, lineHeight: 1.7, whiteSpace: 'pre-wrap', color: l.startsWith('✓') ? '#6EE7B7' : l.startsWith('✗') ? '#FCA5A5' : '#9DAFC9' }}>
          {l}
        </div>
      ))}
    </div>
  );
}

function ConsoleCard({
  edit,
  phase,
  logs,
  progress,
  onRun,
}: {
  edit: CandidateEdit;
  phase: 'idle' | 'running' | 'done';
  logs: string[];
  progress: number;
  onRun: () => void;
}) {
  const status = phase === 'idle' ? 'queued' : phase === 'running' ? 'running' : edit.verdict === 'pass' ? 'passed' : 'failed';
  const statusStyle =
    phase !== 'done'
      ? chip('rgba(165,180,203,.14)', '#C7D3E6')
      : edit.verdict === 'pass'
        ? chip('rgba(52,211,153,.16)', '#6EE7B7')
        : edit.verdict === 'regress'
          ? chip('rgba(248,113,113,.16)', '#FCA5A5')
          : chip('rgba(251,191,36,.16)', '#FCD34D');
  return (
    <div className='card' style={{ padding: 0, display: 'flex', flexDirection: 'column' }} aria-busy={phase === 'running'}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid #1B2740' }}>
        <Logo size={16} />
        <span style={{ fontWeight: 600, fontSize: 14.5, flex: 1 }}>SkillGate · gate: held-out validation</span>
        <span style={statusStyle}>{status}</span>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
        {phase === 'idle' && (
          <>
            <p style={{ margin: 0, fontSize: 15, color: '#C7D3E6', lineHeight: 1.6 }}>
              The candidate skill is replayed on <strong style={{ color: '#E7EEF8' }}>87 held-out tasks</strong> from this repo&rsquo;s history under deterministic verifiers. The merge is allowed only if the score strictly improves — within the edit budget.
            </p>
            <div style={{ fontSize: 14, color: '#8FA3C0' }}>
              baseline on main <strong className='mono' style={{ color: '#E7EEF8' }}>{edit.baseline.toFixed(1)}</strong> · budget{' '}
              <strong className='mono' style={{ color: '#E7EEF8' }}>{edit.budget} chars</strong>
            </div>
            <button className='btn' style={{ ...btnPrimary, alignSelf: 'flex-start' }} onClick={onRun}>
              <SvgPlay size={12} color='currentColor' /> Run validation gate
            </button>
          </>
        )}
        {phase === 'running' && (
          <>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#A5B4CB', marginBottom: 6 }}>
                <span>running verifiers on held-out set</span>
                <span className='mono'>{progress}%</span>
              </div>
              <div style={{ height: 8, borderRadius: 999, background: '#1B2740', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,#6C4FE8,#8B72F0)', borderRadius: 999, transition: 'width .4s ease' }} />
              </div>
            </div>
            <LogBox logs={logs} />
          </>
        )}
        {phase === 'done' && (
          <>
            <LogBox logs={logs} />
            <button className='btn' style={{ ...btnPrimary, alignSelf: 'flex-start' }} onClick={onRun}>
              <SvgPlay size={12} color='currentColor' /> Run again
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- demo: results ---------- */

function StatusPill({ ok }: { ok: boolean | null }) {
  if (ok === null) return <span style={{ color: '#7E8FA9', fontSize: 14 }}>—</span>;
  const c = ok ? '#34D399' : '#F87171';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 600, color: ok ? '#6EE7B7' : '#FCA5A5' }}>
      {ok ? <SvgCheck size={12} color={c} /> : <SvgCross size={12} color={c} />}
      {ok ? 'pass' : 'fail'}
    </span>
  );
}

function DeltaCell({ t }: { t: TaskOutcome }) {
  if (t.after === null) return <span style={{ color: '#7E8FA9', fontSize: 13.5 }}>skipped</span>;
  if (t.before === t.after) return <span style={{ color: '#7E8FA9', fontSize: 13.5 }}>no change</span>;
  if (!t.before && t.after) return <span style={chip('rgba(52,211,153,.16)', '#6EE7B7')}>+ gained</span>;
  return <span style={chip('rgba(248,113,113,.16)', '#FCA5A5')}>− lost</span>;
}

function TaskTable({ edit }: { edit: CandidateEdit }) {
  return (
    <div className='card' style={{ marginTop: 16, padding: 0, overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
        <thead>
          <tr>
            <th>held-out task</th>
            <th>verifier</th>
            <th>skill @ main</th>
            <th>skill @ pr</th>
            <th>outcome</th>
          </tr>
        </thead>
        <tbody>
          {edit.tasks.map((t) => {
            const flipped = t.after !== null && t.before !== t.after;
            const good = flipped && !t.before && t.after;
            return (
              <tr key={t.id} style={{ background: flipped ? (good ? 'rgba(52,211,153,.05)' : 'rgba(248,113,113,.05)') : 'transparent' }}>
                <td className='mono' style={{ fontSize: 14 }}>{t.id}</td>
                <td>
                  <span className='mono' style={{ fontSize: 12.5, color: '#A5B4CB', border: '1px solid #24334D', borderRadius: 6, padding: '2px 8px' }}>
                    {t.verifier}
                  </span>
                </td>
                <td>
                  <StatusPill ok={t.before} />
                </td>
                <td>
                  <StatusPill ok={t.after} />
                </td>
                <td>
                  <DeltaCell t={t} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ScoreCard({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: 'green' | 'red' | 'muted' }) {
  const color = tone === 'green' ? '#6EE7B7' : tone === 'red' ? '#FCA5A5' : tone === 'muted' ? '#7E8FA9' : '#E7EEF8';
  return (
    <div className='card' style={{ padding: 18 }}>
      <div style={{ fontSize: 12.5, letterSpacing: '.07em', textTransform: 'uppercase', color: '#A5B4CB', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 36, fontWeight: 750, marginTop: 6, color, lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 14.5, color: '#A5B4CB', marginTop: 4 }}>{sub}</div>
    </div>
  );
}

function BudgetCard({ edit }: { edit: CandidateEdit }) {
  const total = edit.added + edit.deleted;
  const ratio = total / edit.budget;
  const over = ratio > 1;
  return (
    <div className='card' style={{ padding: 18 }}>
      <div style={{ fontSize: 12.5, letterSpacing: '.07em', textTransform: 'uppercase', color: '#A5B4CB', fontWeight: 600 }}>Textual learning-rate</div>
      <div style={{ fontSize: 30, fontWeight: 750, marginTop: 6, color: over ? '#FCD34D' : '#E7EEF8' }}>
        {over ? `${ratio.toFixed(1)}× cap` : `${Math.round(ratio * 100)}% of cap`}
      </div>
      <div style={{ height: 8, borderRadius: 999, background: '#1B2740', overflow: 'hidden', margin: '10px 0 8px' }}>
        <div style={{ height: '100%', width: `${Math.min(ratio, 1) * 100}%`, background: over ? '#F59E0B' : '#6C4FE8', borderRadius: 999 }} />
      </div>
      <div className='mono' style={{ fontSize: 14, color: '#A5B4CB' }}>
        {total} / {edit.budget} chars edited
      </div>
    </div>
  );
}

function Banner({
  color,
  bg,
  border,
  icon,
  title,
  sub,
}: {
  color: string;
  bg: string;
  border: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '16px 18px', borderRadius: 14, border: `1px solid ${border}`, background: bg }}>
      <span style={{ marginTop: 2 }}>{icon}</span>
      <div>
        <div style={{ fontWeight: 700, fontSize: 17, color }}>{title}</div>
        <div style={{ fontSize: 15, color: '#D6E2F2', marginTop: 3, lineHeight: 1.55 }}>{sub}</div>
      </div>
    </div>
  );
}

function VerdictBanner({ edit }: { edit: CandidateEdit }) {
  const delta = edit.candidate != null ? edit.candidate - edit.baseline : null;
  const total = edit.added + edit.deleted;
  if (edit.verdict === 'pass') {
    return (
      <Banner
        color='#6EE7B7'
        bg='rgba(52,211,153,.10)'
        border='rgba(52,211,153,.5)'
        icon={<SvgCheck size={22} color='#34D399' />}
        title='Merge allowed — held-out score strictly improved'
        sub={`${edit.baseline.toFixed(1)} → ${edit.candidate!.toFixed(1)} (${fmtDelta(delta!)}). One verifier flipped green, none flipped red. The skill file&rsquo;s history stays monotone.`}
      />
    );
  }
  if (edit.verdict === 'regress') {
    return (
      <Banner
        color='#FCA5A5'
        bg='rgba(248,113,113,.10)'
        border='rgba(248,113,113,.5)'
        icon={<SvgCross size={22} color='#F87171' />}
        title='Merge blocked — held-out regression'
        sub={`${edit.baseline.toFixed(1)} → ${edit.candidate!.toFixed(1)} (${fmtDelta(delta!)}). Two deterministic verifiers flipped red. The edit is logged to the rejected-edit buffer.`}
      />
    );
  }
  return (
    <Banner
      color='#FCD34D'
      bg='rgba(251,191,36,.10)'
      border='rgba(251,191,36,.5)'
      icon={<SvgAlert size={22} color='#FBBF24' />}
      title='Merge blocked — edit exceeds the textual learning-rate budget'
      sub={`${total} chars changed vs a ${edit.budget}-char cap (${(total / edit.budget).toFixed(1)}×). Whole-file rewrites are where self-revision degrades, so the gate aborts before spending any task runs.`}
    />
  );
}

function Results({ edit }: { edit: CandidateEdit }) {
  const delta = edit.candidate != null ? edit.candidate - edit.baseline : null;
  return (
    <div style={{ marginTop: 18 }}>
      <VerdictBanner edit={edit} />
      <div className='three-col' style={{ marginTop: 16 }}>
        <ScoreCard label='Baseline · main' value={edit.baseline.toFixed(1)} sub='87 held-out tasks · deterministic verifiers' />
        <ScoreCard
          label={`Candidate · pr-${edit.pr}`}
          value={edit.candidate != null ? edit.candidate.toFixed(1) : '—'}
          sub={edit.candidate != null ? `same 87 tasks · ${fmtDelta(delta!)} vs main` : 'aborted before task spend'}
          tone={edit.candidate == null ? 'muted' : delta! > 0 ? 'green' : 'red'}
        />
        <BudgetCard edit={edit} />
      </div>
      <TaskTable edit={edit} />
      {edit.verdict !== 'pass' && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, fontSize: 14.5, color: '#A5B4CB' }}>
          <SvgInbox size={16} color='#FCD34D' />
          <span>
            Logged to the <a href='#buffer' style={{ color: '#C7B8FF', fontWeight: 600 }}>rejected-edit buffer</a> — visible to reviewers and future optimization runs.
          </span>
        </div>
      )}
    </div>
  );
}

function GateDemo({ onBlock }: { onBlock: (e: CandidateEdit) => void }) {
  const [sel, setSel] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const timers = useRef<number[]>([]);
  const blocked = useRef<Set<number>>(new Set());
  const edit = candidates[sel];

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  function select(i: number) {
    if (i === sel) return;
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    setSel(i);
    setPhase('idle');
    setLogs([]);
    setProgress(0);
  }

  function run() {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    const e = candidates[sel];
    setPhase('running');
    setLogs([]);
    setProgress(4);
    const total = e.added + e.deleted;
    const steps: { d: number; line: string; p: number }[] = [
      { d: 260, line: `› fetch ${e.file} @ pr/${e.branch}  (+${e.added} −${e.deleted})`, p: 10 },
      { d: 900, line: '› build held-out task set — 87 tasks from .skillgate/val/tasks.yml', p: 24 },
      { d: 1500, line: `› baseline  ${e.file}@main → score ${e.baseline.toFixed(1)}  (deterministic verifiers)`, p: 46 },
    ];
    if (e.verdict === 'budget') {
      steps.push(
        { d: 2150, line: `› edit size ${total} chars vs textual learning-rate cap ${e.budget}`, p: 72 },
        { d: 2650, line: '› abort: candidate exceeds the per-PR edit budget — no task spend', p: 90 },
        { d: 3100, line: '✗ gate failed — merge blocked (over budget)', p: 100 },
      );
    } else {
      const cand = e.candidate as number;
      steps.push(
        { d: 2200, line: `› candidate ${e.file}@pr-${e.pr} → score ${cand.toFixed(1)}`, p: 72 },
        { d: 2750, line: `› delta ${fmtDelta(cand - e.baseline)} across the same 87 held-out tasks`, p: 90 },
        { d: 3200, line: e.verdict === 'pass' ? '✓ gate passed — merge allowed' : '✗ gate failed — merge blocked (regression)', p: 100 },
      );
    }
    steps.forEach((s) => {
      timers.current.push(
        window.setTimeout(() => {
          setLogs((l) => [...l, s.line]);
          setProgress(s.p);
        }, s.d),
      );
    });
    timers.current.push(
      window.setTimeout(() => {
        setPhase('done');
        if (e.verdict !== 'pass' && !blocked.current.has(e.pr)) {
          blocked.current.add(e.pr);
          onBlock(e);
        }
      }, 3450),
    );
  }

  return (
    <section id='demo' className='container' style={{ paddingTop: 76 }}>
      <SectionHead
        eyebrow='Live demo'
        title='Run the gate on a proposed skill edit'
        desc='Three real-looking PRs to one repo&rsquo;s AGENTS.md. Pick one and run the held-out validation: one edit improves the score, one regresses it, and one blows the edit budget.'
      />
      <div className='pr-tabs' aria-label='Proposed skill edits'>
        {candidates.map((c, i) => (
          <button key={c.pr} className='tab' aria-pressed={i === sel} data-active={i === sel} onClick={() => select(i)}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span className='mono' style={{ fontSize: 13, color: '#8FA3C0' }}>PR #{c.pr}</span>
              <span style={c.authorKind === 'agent' ? chip('rgba(139,114,240,.16)', '#C7B8FF') : chip('rgba(96,165,250,.16)', '#BFDBFE')}>
                {c.authorKind}
              </span>
            </div>
            <div style={{ fontWeight: 650, fontSize: 15, lineHeight: 1.35, marginTop: 6 }}>{c.title}</div>
            <div className='mono' style={{ fontSize: 12.5, color: '#8FA3C0', marginTop: 6 }}>
              +{c.added} −{c.deleted} chars · {c.file}
            </div>
          </button>
        ))}
      </div>
      <div className='two-col'>
        <DiffCard edit={edit} />
        <ConsoleCard edit={edit} phase={phase} logs={logs} progress={progress} onRun={run} />
      </div>
      {phase === 'done' && <Results edit={edit} />}
    </section>
  );
}

/* ---------- curve ---------- */

function CurveChart() {
  const w = 680;
  const h = 250;
  const pl = 42;
  const pr = 118;
  const pt = 16;
  const pb = 30;
  const yMin = 50;
  const yMax = 80;
  const n = historyMonotone.length;
  const X = (i: number) => pl + (i * (w - pl - pr)) / (n - 1);
  const Y = (v: number) => pt + (1 - (v - yMin) / (yMax - yMin)) * (h - pt - pb);
  const path = (a: number[]) => a.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  const area = `${path(historyMonotone)} L${X(n - 1).toFixed(1)} ${Y(yMin).toFixed(1)} L${X(0).toFixed(1)} ${Y(yMin).toFixed(1)} Z`;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role='img'
      aria-label='Held-out score over 12 merged edits. With SkillGate the score rises monotonically from 62.0 to 76.8. With unprotected self-revision it drifts down from 62.0 to 52.1.'
    >
      {[50, 60, 70, 80].map((v) => (
        <g key={v}>
          <line x1={pl} x2={w - pr} y1={Y(v)} y2={Y(v)} stroke='#1E2B47' strokeWidth='1' />
          <text x={pl - 8} y={Y(v) + 4} textAnchor='end' fontSize='11.5' fill='#8FA3C0'>
            {v}
          </text>
        </g>
      ))}
      {[0, 5, 11].map((i) => (
        <text key={i} x={X(i)} y={h - 10} textAnchor='middle' fontSize='11.5' fill='#8FA3C0'>
          merge {i + 1}
        </text>
      ))}
      <path d={area} fill='rgba(108,79,232,.13)' />
      <path d={path(historyDrift)} fill='none' stroke='#7E8FA9' strokeWidth='2' strokeDasharray='5 5' strokeLinecap='round' />
      <path d={path(historyMonotone)} fill='none' stroke='#34D399' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' />
      <circle cx={X(n - 1)} cy={Y(historyDrift[n - 1])} r='3.4' fill='#7E8FA9' />
      <circle cx={X(n - 1)} cy={Y(historyMonotone[n - 1])} r='4' fill='#34D399' />
      <text x={X(n - 1) + 9} y={Y(historyMonotone[n - 1]) + 4} fontSize='12.5' fontWeight='700' fill='#6EE7B7'>
        76.8 gate on
      </text>
      <text x={X(n - 1) + 9} y={Y(historyDrift[n - 1]) + 4} fontSize='12.5' fontWeight='700' fill='#A5B4CB'>
        52.1 drift
      </text>
    </svg>
  );
}

const curveStats = [
  { v: '52 / 52', t: 'benchmark cells where strict-improvement acceptance won or tied every competitor — including loosely controlled self-revision' },
  { v: '87 tasks', t: 'held-out harness per repo, replayed under deterministic verifiers — unit tests, build pass, e2e scripts, schema checks' },
  { v: 'monotone', t: 'the only direction your skill score can move — regressions block instead of shipping silently' },
];

function CurveSection() {
  return (
    <section id='curve' className='container' style={{ paddingTop: 88 }}>
      <SectionHead
        eyebrow='Why it matters'
        title='A monotone history instead of a drift curve'
        desc='Unprotected self-revision wanders: some edits help, many silently hurt, and the average skill degrades. Enforcing strict held-out improvement turns the same stream of edits into a curve that only goes up.'
      />
      <div className='card' style={{ marginTop: 24, padding: '18px 18px 12px' }}>
        <CurveChart />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 8, fontSize: 14.5, color: '#C7D3E6' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span aria-hidden='true' style={{ width: 22, height: 3, borderRadius: 2, background: '#34D399' }} /> with SkillGate — gate on
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span aria-hidden='true' style={{ width: 22, height: 3, borderRadius: 2, background: 'repeating-linear-gradient(90deg,#7E8FA9 0 5px,transparent 5px 10px)' }} /> unprotected self-revision
          </span>
          <span style={{ marginLeft: 'auto', color: '#8FA3C0', fontSize: 13.5 }}>held-out score · 12 merged edits</span>
        </div>
      </div>
      <div className='three-col' style={{ marginTop: 18 }}>
        {curveStats.map((s) => (
          <div key={s.v} className='card' style={{ padding: 18 }}>
            <div style={{ fontSize: 24, fontWeight: 750, color: '#C7B8FF' }}>{s.v}</div>
            <div style={{ fontSize: 15, color: '#A5B4CB', marginTop: 6, lineHeight: 1.55 }}>{s.t}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- buffer ---------- */

function BufferSection({ entries }: { entries: BufferEntry[] }) {
  const regressions = entries.filter((e) => e.delta != null).length;
  const overBudget = entries.length - regressions;
  return (
    <section id='buffer' className='container' style={{ paddingTop: 88 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <SectionHead
          eyebrow='Rejected-edit buffer'
          title='Blocked edits are data, not noise'
          desc='Every rejected candidate is stored with its score and its reason. Reviewers see what was tried; future optimization runs mine the near-misses instead of retrying the failures.'
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span style={chip('rgba(139,114,240,.16)', '#C7B8FF')}>{entries.length} buffered</span>
          <span style={chip('rgba(248,113,113,.16)', '#FCA5A5')}>{regressions} regressions</span>
          <span style={chip('rgba(251,191,36,.16)', '#FCD34D')}>{overBudget} over budget</span>
        </div>
      </div>
      <div className='buffer-grid' style={{ marginTop: 24 }}>
        {entries.map((e) => (
          <div key={e.pr} className='card' style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className='mono' style={{ fontSize: 13, color: '#8FA3C0' }}>PR #{e.pr}</span>
              {e.delta != null ? (
                <span style={chip('rgba(248,113,113,.16)', '#FCA5A5')}>−{Math.abs(e.delta).toFixed(1)} held-out</span>
              ) : (
                <span style={chip('rgba(251,191,36,.16)', '#FCD34D')}>over budget</span>
              )}
            </div>
            <div style={{ fontWeight: 600, fontSize: 15.5, lineHeight: 1.35 }}>{e.title}</div>
            <div style={{ fontSize: 13.5, color: '#A5B4CB', lineHeight: 1.5 }}>
              {e.note} · by {e.kind} ({e.author}) · {e.when}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- how it works ---------- */

const howSteps = [
  {
    icon: <SvgLock size={18} color='#C7B8FF' />,
    title: 'Install the GitHub App',
    body: 'Point it at the repos that hold skill files. SkillGate watches AGENTS.md, CLAUDE.md, SKILL.md packages, .cursor/rules and .claude/skills — nothing else.',
  },
  {
    icon: <SvgBeaker size={18} color='#C7B8FF' />,
    title: 'It builds your held-out set',
    body: "Recurring tasks sampled from the repo's own history, scored by deterministic verifiers: unit tests, build pass, e2e scripts, schema checks. The candidate never sees the val set before scoring.",
  },
  {
    icon: <Logo size={18} />,
    title: 'The gate enforces the rule',
    body: 'Merge only on strict held-out improvement, within the per-PR textual learning-rate budget. Everything else blocks and lands in the rejected-edit buffer.',
  },
];

const watched = ['AGENTS.md', 'CLAUDE.md', 'SKILL.md packages', '.cursor/rules', '.claude/skills'];

function HowSection() {
  return (
    <section id='how' className='container' style={{ paddingTop: 88 }}>
      <SectionHead
        eyebrow='How it works'
        title='Three moving parts, zero vibes'
        desc='SkillGate is a normal CI check with an unusual scoring function: your repo&rsquo;s own recurring tasks, replayed under verifiers that return the same answer every time.'
      />
      <div className='three-col' style={{ marginTop: 24 }}>
        {howSteps.map((s, i) => (
          <div key={s.title} className='card' style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 38, height: 38, borderRadius: 11, background: 'rgba(139,114,240,.16)' }}>{s.icon}</span>
              <span className='mono' style={{ color: '#8FA3C0', fontSize: 13 }}>step {i + 1}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{s.title}</div>
            <div style={{ fontSize: 15, color: '#A5B4CB', lineHeight: 1.6 }}>{s.body}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20, alignItems: 'center' }}>
        <span style={{ fontSize: 14, color: '#8FA3C0', marginRight: 4 }}>watched skill files:</span>
        {watched.map((f) => (
          <span key={f} className='mono' style={{ fontSize: 13, color: '#C7D3E6', border: '1px solid #24334D', background: '#0F1727', borderRadius: 8, padding: '4px 10px' }}>
            {f}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- final CTA + footer ---------- */

function FinalCta({ onInstall }: { onInstall: () => void }) {
  return (
    <section className='container' style={{ paddingTop: 88, paddingBottom: 24 }}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          textAlign: 'center',
          borderRadius: 22,
          border: '1px solid #2A3A5C',
          background: 'linear-gradient(140deg, #182342 0%, #101A30 55%, #17102E 100%)',
          padding: 'clamp(30px, 5vw, 58px)',
        }}
      >
        <div aria-hidden='true' style={{ position: 'absolute', inset: 0, background: 'radial-gradient(520px 240px at 50% 0%, rgba(108,79,232,.25), rgba(108,79,232,0) 70%)' }} />
        <div style={{ position: 'relative' }}>
          <h2 style={{ fontSize: 'clamp(24px,3.6vw,34px)', fontWeight: 800, letterSpacing: '-0.015em', margin: '0 0 12px', lineHeight: 1.15 }}>Make your skill history compound</h2>
          <p style={{ fontSize: 17, color: '#B9C6DC', maxWidth: 620, margin: '0 auto 26px', lineHeight: 1.6 }}>
            Every merged edit strictly improves the held-out score — or it does not merge. Install SkillGate on the repos where your agents read their instructions.
          </p>
          <button data-cta='' className='btn' style={btnPrimary} onClick={onInstall}>
            Install SkillGate on GitHub <SvgArrowUpRight size={15} color='currentColor' />
          </button>
          <div style={{ marginTop: 16, fontSize: 13.5, color: '#8FA3C0' }}>Free for public repos · self-hosted runners for private ones · no source-code access</div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #1B2740', marginTop: 48, padding: '26px 0 40px' }}>
      <div className='container' style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between', color: '#8FA3C0', fontSize: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <Logo size={20} />
          <span>SkillGate — regression-blocking CI for agent skill edits</span>
        </div>
        <span>Interactive prototype · scores, tasks and PRs shown are illustrative</span>
      </div>
    </footer>
  );
}

/* ---------- install modal ---------- */

const REPOS = [
  { id: 'acme/agents-core', files: 'AGENTS.md · 3 SKILL.md packages', def: true },
  { id: 'acme/docs-agent', files: 'CLAUDE.md · .cursor/rules', def: true },
  { id: 'acme/support-bot', files: '.claude/skills · 12 skills', def: false },
];

function InstallModal({ onClose }: { onClose: () => void }) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => Object.fromEntries(REPOS.map((r) => [r.id, r.def])));
  const [installed, setInstalled] = useState(false);
  const count = REPOS.filter((r) => checked[r.id]).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(4,8,16,.66)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
    >
      <div role='dialog' aria-modal='true' aria-labelledby='install-title' className='card' style={{ width: '100%', maxWidth: 460, padding: 0, boxShadow: '0 24px 70px rgba(0,0,0,.5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid #1B2740' }}>
          <Logo size={26} />
          <div style={{ flex: 1 }}>
            <div id='install-title' style={{ fontWeight: 700, fontSize: 16.5 }}>
              Install SkillGate
            </div>
            <div style={{ fontSize: 13.5, color: '#A5B4CB' }}>GitHub App · requests checks:write</div>
          </div>
          <button aria-label='Close' onClick={onClose} style={{ ...btnGhost, borderRadius: 10, padding: '7px 9px', display: 'inline-flex' }}>
            <SvgCross size={13} color='#A5B4CB' />
          </button>
        </div>
        {installed ? (
          <div style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 16, borderRadius: 12, border: '1px solid rgba(52,211,153,.5)', background: 'rgba(52,211,153,.1)' }}>
              <SvgCheck size={20} color='#34D399' />
              <div>
                <div style={{ fontWeight: 700, color: '#6EE7B7' }}>Gate enabled on {count} repositor{count === 1 ? 'y' : 'ies'}</div>
                <div style={{ fontSize: 15, color: '#D6E2F2', marginTop: 2, lineHeight: 1.55 }}>
                  The next PR that touches a skill file will run the held-out validation set and report a blocking check.
                </div>
              </div>
            </div>
            <button className='btn' style={{ ...btnPrimary, width: '100%', marginTop: 16 }} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <div style={{ padding: 20 }}>
            <label style={{ fontSize: 15, fontWeight: 600, display: 'block', marginBottom: 10 }}>Select repositories with agent skill files</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {REPOS.map((r) => (
                <label
                  key={r.id}
                  style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 14px', border: '1px solid #24334D', borderRadius: 12, background: '#0F1727', cursor: 'pointer' }}
                >
                  <input
                    type='checkbox'
                    checked={!!checked[r.id]}
                    onChange={() => setChecked((c) => ({ ...c, [r.id]: !c[r.id] }))}
                    style={{ marginTop: 3, accentColor: '#6C4FE8', width: 16, height: 16 }}
                  />
                  <span>
                    <span className='mono' style={{ fontSize: 14.5, fontWeight: 600 }}>
                      {r.id}
                    </span>
                    <span style={{ display: 'block', fontSize: 13.5, color: '#A5B4CB', marginTop: 2 }}>{r.files}</span>
                  </span>
                </label>
              ))}
            </div>
            <p style={{ fontSize: 13.5, color: '#8FA3C0', margin: '14px 0 0' }}>SkillGate reads skill files and task manifests only — no source code access required.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <button className='btn' style={btnGhost} onClick={onClose}>
                Cancel
              </button>
              <button data-cta='' className='btn' style={{ ...btnPrimary, flex: 1 }} disabled={count === 0} onClick={() => setInstalled(true)}>
                Install on {count} repo{count === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- app ---------- */

export default function App() {
  const [installOpen, setInstallOpen] = useState(false);
  const [buffer, setBuffer] = useState<BufferEntry[]>(bufferSeed);

  const addToBuffer = (e: CandidateEdit) => {
    setBuffer((b) => [
      {
        pr: e.pr,
        title: e.title,
        author: e.author,
        kind: e.authorKind,
        delta: e.candidate != null ? Math.round((e.candidate - e.baseline) * 10) / 10 : null,
        note: e.verdict === 'budget' ? `edit ${e.added + e.deleted} chars vs ${e.budget} cap` : 'held-out regression',
        when: 'just now',
      },
      ...b,
    ]);
  };

  return (
    <>
      <style>{css}</style>
      <Header onInstall={() => setInstallOpen(true)} />
      <main>
        <Hero onInstall={() => setInstallOpen(true)} />
        <GateDemo onBlock={addToBuffer} />
        <CurveSection />
        <BufferSection entries={buffer} />
        <HowSection />
        <FinalCta onInstall={() => setInstallOpen(true)} />
      </main>
      <Footer />
      {installOpen && <InstallModal onClose={() => setInstallOpen(false)} />}
    </>
  );
}
