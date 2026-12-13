import { useState } from 'react';
import { BUFFER, type BufferEntry } from './data';
import { PrPanel } from './PrPanel';
import { HistoryChart } from './HistoryChart';
import {
  Logo,
  IconShield,
  IconArrowRight,
  IconCheck,
  IconFlask,
  IconGauge,
  IconLayers,
  IconLock,
} from './icons';

const OUTCOME_LABEL: Record<BufferEntry['outcome'], string> = {
  regression: 'Regression',
  tie: 'Tie — not strict',
  budget: 'Over budget',
};

const CSS = `
:root { color-scheme: dark; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background: #0B1220; color: #E7EEF7; font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased; }
h1, h2, h3 { margin: 0; line-height: 1.2; }
p { margin: 0; }
a { color: inherit; }
button { font-family: inherit; }
code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace; background: #0C1526; border: 1px solid #1D2A44; border-radius: 6px; padding: 1px 6px; font-size: 12.5px; color: #9FB6E8; }
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }

.site-head { position: sticky; top: 0; z-index: 30; background: rgba(11, 18, 32, 0.9); backdrop-filter: blur(10px); border-bottom: 1px solid #16223C; }
.head-inner { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; min-height: 64px; padding-top: 8px; padding-bottom: 8px; }
.brand { display: flex; align-items: center; gap: 10px; margin-right: auto; }
.brand-name { font-weight: 700; font-size: 17px; letter-spacing: 0.2px; }
.brand-tag { font-size: 13px; color: #A9B7C9; line-height: 1.3; }
.head-nav { display: flex; gap: 18px; }
.head-nav a { color: #C6D2E2; text-decoration: none; font-size: 14.5px; font-weight: 500; }
.head-nav a:hover { color: #fff; }
@media (max-width: 760px) { .head-nav { display: none; } }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: none; cursor: pointer; font-weight: 600; font-size: 16px; border-radius: 12px; padding: 13px 22px; text-decoration: none; transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease; }
.btn-primary { background: #5B8CFF; color: #071021; }
.btn-primary:hover { background: #7AA7FF; }
.btn-primary:disabled { background: #2A3A5C; color: #8FA0B8; cursor: not-allowed; }
.btn-secondary { background: transparent; color: #DCE6F5; border: 1px solid #33456B; }
.btn-secondary:hover { border-color: #5B8CFF; color: #fff; }
.btn-merge { background: #4ADE80; color: #07230F; }
.btn-merge:hover { background: #6EE7A0; }
.btn-sm { padding: 8px 14px; font-size: 14px; border-radius: 10px; }

.hero { padding: 72px 0 60px; border-bottom: 1px solid #16223C; background: radial-gradient(900px 420px at 75% -12%, rgba(91, 140, 255, 0.16), transparent 60%), radial-gradient(700px 320px at 8% 4%, rgba(74, 222, 128, 0.06), transparent 60%); }
.eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 600; color: #9FB6E8; background: rgba(91, 140, 255, 0.12); border: 1px solid rgba(91, 140, 255, 0.35); padding: 6px 12px; border-radius: 999px; letter-spacing: 0.3px; }
.hero h1 { font-size: clamp(42px, 7vw, 64px); letter-spacing: -1.5px; margin: 22px 0 14px; color: #F4F8FD; }
.lead { font-size: clamp(17px, 2.4vw, 21px); color: #C9D6E8; max-width: 46rem; margin-bottom: 30px; }
.lead strong { color: #fff; }
.hero-cta { display: flex; gap: 14px; flex-wrap: wrap; }
.stats { display: flex; gap: 16px; flex-wrap: wrap; list-style: none; padding: 0; margin: 44px 0 0; }
.stats li { flex: 1 1 220px; background: #101A2E; border: 1px solid #1D2A44; border-radius: 14px; padding: 16px 18px; }
.stats strong { display: block; font-size: 24px; color: #fff; margin-bottom: 4px; }
.stats span { font-size: 14.5px; color: #A9B7C9; }

.section { padding: 64px 0; }
.section h2 { font-size: clamp(24px, 3.4vw, 32px); letter-spacing: -0.5px; }
.section-sub { color: #A9B7C9; font-size: 16.5px; max-width: 46rem; margin: 10px 0 32px; }
.sec-head { display: flex; align-items: center; gap: 10px; }
.sec-ic { color: #5B8CFF; display: inline-flex; }

.pr-chips { display: flex; gap: 10px; flex-wrap: wrap; }
.chip { display: inline-flex; align-items: center; gap: 7px; padding: 8px 14px; border-radius: 999px; background: #101A2E; color: #C6D2E2; border: 1px solid #1D2A44; cursor: pointer; font-size: 14px; font-weight: 500; }
.chip:hover { border-color: #3A4E78; color: #fff; }
.chip-on { background: rgba(91, 140, 255, 0.16); border-color: #5B8CFF; color: #fff; }

.demo-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: start; margin-top: 18px; }
@media (max-width: 920px) { .demo-grid { grid-template-columns: minmax(0, 1fr); } }
.card { background: #101A2E; border: 1px solid #1D2A44; border-radius: 16px; padding: 20px; }

.pr-title { display: flex; gap: 8px; align-items: flex-start; font-weight: 600; font-size: 16px; color: #fff; line-height: 1.4; }
.pr-title svg { flex: none; margin-top: 2px; color: #5B8CFF; }
.pr-meta { color: #A9B7C9; font-size: 13.5px; margin: 8px 0 16px; }
.pr-meta b { color: #DCE6F5; font-weight: 600; }
.file-head { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; background: #0C1526; border: 1px solid #1D2A44; border-bottom: none; border-radius: 10px 10px 0 0; padding: 8px 12px; color: #9FB6E8; }
.diff { margin: 0; background: #0C1526; border: 1px solid #1D2A44; border-radius: 0 0 10px 10px; padding: 10px 0; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace; font-size: 13px; line-height: 1.65; overflow-x: auto; }
.dl { display: flex; padding: 0 12px; white-space: pre-wrap; word-break: break-word; }
.dl-sign { flex: none; width: 18px; user-select: none; }
.dl-ctx { color: #8FA0B8; }
.dl-add { background: rgba(74, 222, 128, 0.1); color: #C9F2D7; }
.dl-add .dl-sign { color: #4ADE80; }
.dl-del { background: rgba(248, 113, 113, 0.1); color: #F3C9C9; }
.dl-del .dl-sign { color: #F87171; }

.lr { margin-top: 18px; }
.lr-head { display: flex; justify-content: space-between; gap: 12px; font-size: 13.5px; color: #A9B7C9; margin-bottom: 7px; flex-wrap: wrap; }
.lr-head b { color: #E7EEF7; font-variant-numeric: tabular-nums; }
.lr-head b.lr-over { color: #F87171; }
.lr-bar { height: 8px; border-radius: 999px; background: #1D2A44; overflow: hidden; }
.lr-bar > div { height: 100%; border-radius: 999px; }
.lr-note { font-size: 14px; color: #F3A5A5; margin-top: 8px; }

.run-head { display: flex; align-items: center; gap: 9px; font-weight: 600; font-size: 16.5px; color: #fff; }
.run-head svg { color: #5B8CFF; }
.run-sub { font-size: 13.5px; color: #7E90AC; margin: 4px 0 16px; }
.score-row { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
.score { flex: 1 1 150px; background: #0C1526; border: 1px solid #1D2A44; border-radius: 12px; padding: 12px 16px; }
.score .lbl { font-size: 13px; color: #A9B7C9; }
.score .val { font-size: 30px; font-weight: 700; color: #fff; font-variant-numeric: tabular-nums; line-height: 1.25; }
.score .sub { font-size: 13px; }
.delta-ok { color: #4ADE80; }
.delta-bad { color: #F87171; }
.delta-tie { color: #FBBF24; }
.running-lbl { font-size: 24px; color: #9FB6E8; }

.task-cols { display: grid; grid-template-columns: minmax(0, 1fr) 26px 26px; gap: 8px; font-size: 11.5px; color: #7E90AC; padding: 0 12px 6px; text-transform: uppercase; letter-spacing: 0.6px; }
.tasks { list-style: none; margin: 0 0 16px; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.task { display: grid; grid-template-columns: minmax(0, 1fr) 26px 26px; gap: 8px; align-items: center; background: #0C1526; border: 1px solid #16223C; border-radius: 10px; padding: 8px 12px; }
.task-name { font-size: 15px; color: #DCE6F5; line-height: 1.35; }
.task-ver { display: block; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; color: #7E90AC; margin-top: 2px; }
.st { display: inline-flex; width: 22px; height: 22px; border-radius: 6px; align-items: center; justify-content: center; }
.st-ok { color: #4ADE80; background: rgba(74, 222, 128, 0.12); }
.st-bad { color: #F87171; background: rgba(248, 113, 113, 0.12); }
.st-pend { background: #16223C; }
.pend-dot { width: 6px; height: 6px; border-radius: 50%; background: #5E708C; }

.verdict { display: flex; gap: 10px; align-items: flex-start; border-radius: 12px; padding: 12px 14px; font-size: 15px; border: 1px solid; line-height: 1.5; }
.verdict svg { flex: none; margin-top: 2px; }
.verdict strong { color: #fff; }
.verdict-ok { background: rgba(74, 222, 128, 0.1); border-color: rgba(74, 222, 128, 0.4); color: #B9F0CE; }
.verdict-ok svg { color: #4ADE80; }
.verdict-bad { background: rgba(248, 113, 113, 0.1); border-color: rgba(248, 113, 113, 0.4); color: #F3C9C9; }
.verdict-bad svg { color: #F87171; }
.verdict-wait { background: #0C1526; border-color: #1D2A44; color: #A9B7C9; }
.verdict-wait strong { color: #DCE6F5; }
.run-actions { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 14px; }
.spin { width: 15px; height: 15px; border-radius: 50%; border: 2px solid #33456B; border-top-color: #5B8CFF; animation: rot 0.8s linear infinite; flex: none; }
@keyframes rot { to { transform: rotate(360deg); } }

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
.step-num { font-family: ui-monospace, Menlo, Consolas, monospace; color: #33456B; font-size: 13px; }
.step-icon { display: inline-flex; color: #5B8CFF; margin: 10px 0 0; }
.step h3 { font-size: 17px; margin: 10px 0 8px; }
.step p { font-size: 15px; color: #B7C4D8; }

.chart-card { background: #101A2E; border: 1px solid #1D2A44; border-radius: 16px; padding: 20px; margin: 0; }
.legend { display: flex; gap: 18px; flex-wrap: wrap; margin-top: 14px; font-size: 14.5px; color: #C6D2E2; }
.lg { display: inline-flex; align-items: center; gap: 8px; }
.lg-line { width: 22px; border-top: 3px solid; border-radius: 2px; }
.lg-gate { border-color: #4ADE80; }
.lg-drift { border-color: #F87171; border-top-style: dashed; }
.chart-cap { font-size: 14.5px; color: #A9B7C9; margin-top: 10px; }

.buffer-list { display: grid; gap: 10px; }
.buf { display: flex; gap: 14px; align-items: flex-start; flex-wrap: wrap; background: #101A2E; border: 1px solid #1D2A44; border-radius: 14px; padding: 14px 16px; }
.buf-main { flex: 1 1 260px; }
.buf-title { font-weight: 600; color: #fff; font-size: 15.5px; }
.buf-file { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12.5px; color: #7E90AC; margin-top: 2px; }
.buf-detail { font-size: 15px; color: #A9B7C9; margin-top: 6px; }
.tag { font-size: 12.5px; font-weight: 600; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
.tag-regression { color: #F3A5A5; background: rgba(248, 113, 113, 0.12); border: 1px solid rgba(248, 113, 113, 0.35); }
.tag-tie { color: #FBD48A; background: rgba(251, 191, 36, 0.1); border: 1px solid rgba(251, 191, 36, 0.3); }
.tag-budget { color: #A9BFF6; background: rgba(91, 140, 255, 0.12); border: 1px solid rgba(91, 140, 255, 0.35); }
.buf-when { font-size: 13px; color: #7E90AC; white-space: nowrap; }

.cta-band { border-top: 1px solid #16223C; background: radial-gradient(600px 280px at 50% 0%, rgba(91, 140, 255, 0.14), transparent 60%); padding: 76px 0; text-align: center; }
.cta-band h2 { font-size: clamp(26px, 4vw, 34px); letter-spacing: -0.5px; }
.cta-sub { color: #A9B7C9; font-size: 16.5px; max-width: 40rem; margin: 12px auto 28px; }

footer { border-top: 1px solid #16223C; padding: 26px 0; color: #7E90AC; font-size: 14px; }
.foot-inner { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; }

@media (max-width: 520px) {
  .wrap { padding: 0 16px; }
  .card { padding: 16px; }
  .section { padding: 52px 0; }
}
`;

function InstallButton({ big = true }: { big?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type='button'
      className={big ? 'btn btn-primary' : 'btn btn-primary btn-sm'}
      data-cta='install'
      onClick={() => setDone(true)}
    >
      {done ? (
        <>Requested — approve on GitHub <IconCheck size={16} /></>
      ) : (
        <>Install SkillGate <IconArrowRight size={16} /></>
      )}
    </button>
  );
}

function Header() {
  return (
    <header className='site-head'>
      <div className='wrap head-inner'>
        <div className='brand'>
          <Logo size={30} />
          <div>
            <div className='brand-name'>SkillGate</div>
            <div className='brand-tag'>Regression-blocking CI for agent skills</div>
          </div>
        </div>
        <nav className='head-nav' aria-label='Sections'>
          <a href='#demo'>Gate demo</a>
          <a href='#how'>How it works</a>
          <a href='#history'>History</a>
          <a href='#buffer'>Buffer</a>
        </nav>
        <InstallButton big={false} />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className='hero'>
      <div className='wrap'>
        <span className='eyebrow'>
          <IconShield size={14} /> GitHub App · AGENTS.md · CLAUDE.md · SKILL.md · .cursor/rules
        </span>
        <h1>SkillGate</h1>
        <p className='lead'>
          No edit to your agent's skill files merges unless it <strong>strictly improves</strong> the
          agent's score on a held-out set of your repo's own recurring tasks — silent skill
          regressions become blocking CI failures.
        </p>
        <div className='hero-cta'>
          <InstallButton />
          <a className='btn btn-secondary' href='#demo'>See the gate run</a>
        </div>
        <ul className='stats'>
          <li>
            <strong>52 / 52</strong>
            <span>model × benchmark × harness cells where accept-only-if-better beat or tied every competitor</span>
          </li>
          <li>
            <strong>87 tasks</strong>
            <span>deterministic-verifier harness design for scoring skill edits against real work</span>
          </li>
          <li>
            <strong>0</strong>
            <span>silent skill regressions merged once the gate is on</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: <IconFlask size={20} />,
      title: 'Choose the held-out set',
      body: 'Point SkillGate at tasks your repo already recurs on — triage a flaky test, cut a release, migrate an API. Deterministic verifiers (exit codes, exact matches, schemas) score outcomes, not vibes.',
    },
    {
      icon: <IconGauge size={20} />,
      title: 'Every skill PR gets scored',
      body: 'The edited skill runs the full held-out set in CI, exactly like a model eval. Edits stay bounded add/delete/replace diffs — the same shape as the PR itself.',
    },
    {
      icon: <IconLock size={20} />,
      title: 'Gate, budget, buffer',
      body: 'Merge only on strict improvement. A per-PR textual learning-rate budget caps how large an edit can be. Rejected edits land in a reviewable buffer.',
    },
  ];
  return (
    <section id='how' className='section'>
      <div className='wrap'>
        <h2>How the gate works</h2>
        <p className='section-sub'>
          Score a skill edit the way you score a training run: on held-out tasks, under deterministic
          verifiers, with an acceptance rule that only lets improvements through.
        </p>
        <div className='cards'>
          {steps.map((s, i) => (
            <article className='card step' key={s.title}>
              <span className='step-num'>{String(i + 1).padStart(2, '0')}</span>
              <span className='step-icon'>{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HistorySection() {
  return (
    <section id='history' className='section'>
      <div className='wrap'>
        <h2>Skill history becomes a monotone curve</h2>
        <p className='section-sub'>
          The same repository and the same stream of skill edits, with and without an acceptance
          rule. Unregulated self-revision drifts; accept-only-if-strictly-better compounds.
        </p>
        <HistoryChart />
      </div>
    </section>
  );
}

function BufferSection() {
  return (
    <section id='buffer' className='section' style={{ paddingTop: 0 }}>
      <div className='wrap'>
        <div className='sec-head'>
          <span className='sec-ic'><IconLayers size={20} /></span>
          <h2>The rejected-edit buffer</h2>
        </div>
        <p className='section-sub'>
          Nothing that was tried is lost. Blocked edits are kept with their scores, so reviewers can
          see what failed — and future optimization runs start from the full history instead of
          repeating it.
        </p>
        <div className='buffer-list'>
          {BUFFER.map((b) => (
            <div className='buf' key={b.pr}>
              <div className='buf-main'>
                <div className='buf-title'>#{b.pr} · {b.title}</div>
                <div className='buf-file'>{b.file}</div>
                <div className='buf-detail'>{b.detail}</div>
              </div>
              <span className={'tag tag-' + b.outcome}>{OUTCOME_LABEL[b.outcome]}</span>
              <span className='buf-when'>{b.when}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section id='cta' className='cta-band'>
      <div className='wrap'>
        <h2>Stop drift. Start compounding.</h2>
        <p className='cta-sub'>
          Install SkillGate on the repos that hold your agent's skills, and turn a drifting skill
          file into a monotone improvement curve.
        </p>
        <div className='hero-cta' style={{ justifyContent: 'center' }}>
          <InstallButton />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className='wrap foot-inner'>
        <span>SkillGate — regression-blocking CI for agent skill edits.</span>
        <span>Prototype demo with mock data · deterministic verifiers · held-out validation · monotone history</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <style>{CSS}</style>
      <Header />
      <Hero />
      <main>
        <PrPanel />
        <HowItWorks />
        <HistorySection />
        <BufferSection />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
