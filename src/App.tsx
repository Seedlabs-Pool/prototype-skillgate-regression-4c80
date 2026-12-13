import { useEffect, useState } from 'react';
import {
  BUFFER_SEED, PULL_REQUESTS, REPO, budgetUsedPct, improves, meanAfter, meanBefore,
  passes, withinBudget, type BufferEntry, type PullRequest,
} from './data';
import {
  IconArrowRight, IconBuffer, IconCheck, IconGauge, IconGit, IconMerge, IconPlay,
  IconShield, IconX, LogoMark,
} from './icons';

const fmt = (v: number) => v.toFixed(3);

const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:#f5f6fa;color:#3d4657;font-size:15.5px;line-height:1.55;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{color:#101828;margin:0;line-height:1.2}
.sg-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.sg-code{font-family:ui-monospace,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace}
.sg-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:600;font-size:15px;border-radius:10px;padding:11px 18px;cursor:pointer;border:1px solid transparent;transition:background .15s,border-color .15s,box-shadow .15s;text-decoration:none}
.sg-btn-primary{background:#4f46e5;color:#fff}
.sg-btn-primary:hover{background:#4338ca}
.sg-btn-ghost{background:#fff;color:#4338ca;border-color:#c7cbf9}
.sg-btn-ghost:hover{border-color:#4f46e5}
.sg-btn-danger{background:#b42318;color:#fff}
.sg-btn-danger:hover{background:#911c12}
.sg-btn:disabled{opacity:.45;cursor:not-allowed}
.sg-btn-sm{padding:8px 14px;font-size:14px}
.sg-chip{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:3px 9px;border-radius:999px;white-space:nowrap}
.sg-chip-gray{background:#eef0f4;color:#4a5364}
.sg-chip-green{background:#e7f5ee;color:#067647}
.sg-chip-red{background:#fdecea;color:#b42318}
.sg-chip-amber{background:#fdf0e0;color:#935300}
.sg-chip-indigo{background:#eef0fe;color:#4338ca}
.sg-chip-verif{background:#f1f2f7;color:#3d4657;font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:500}
.sg-header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.93);backdrop-filter:blur(8px);border-bottom:1px solid #e4e7ef}
.sg-header-in{display:flex;align-items:center;gap:18px;padding:10px 20px;max-width:1120px;margin:0 auto}
.sg-brand{display:flex;align-items:center;gap:10px;min-width:0}
.sg-brand-text{display:flex;flex-direction:column;gap:1px;min-width:0}
.sg-brand-name{font-weight:700;font-size:17px;color:#101828;letter-spacing:-.01em;line-height:1.15}
.sg-brand-tag{font-size:11.5px;color:#5b6474;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sg-header-right{margin-left:auto;display:flex;align-items:center;gap:16px}
.sg-nav{display:flex;gap:18px}
.sg-nav a{color:#3d4657;text-decoration:none;font-size:14.5px;font-weight:500}
.sg-nav a:hover{color:#4f46e5}
@media(max-width:880px){.sg-nav{display:none}}
@media(max-width:520px){.sg-header-right .sg-btn{display:none}.sg-brand{flex:1}}
.sg-hero{padding:64px 0 60px;background:linear-gradient(180deg,#eef0fe 0%,#f5f6fa 100%);border-bottom:1px solid #e4e7ef}
.sg-hero-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:44px;align-items:center}
@media(max-width:940px){.sg-hero-grid{grid-template-columns:1fr;gap:34px}}
.sg-eyebrow{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid #d9dcf8;color:#4338ca;font-size:12.5px;font-weight:600;padding:5px 12px;border-radius:999px}
.sg-h1{font-size:clamp(40px,6vw,56px);letter-spacing:-.03em;margin:16px 0 14px}
.sg-value{font-size:17.5px;color:#344054;max-width:580px;margin:0 0 24px}
.sg-hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px}
.sg-proof{font-size:13.5px;color:#5b6474;max-width:540px;margin:0;border-left:3px solid #c7cbf9;padding-left:12px}
.sg-checkcard{padding:18px;box-shadow:0 12px 32px rgba(16,24,40,.08)}
.sg-checkcard-head{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;color:#5b6474;flex-wrap:wrap}
.sg-checkcard-title{font-weight:600;color:#101828;margin:10px 0 14px;font-size:15px}
.sg-checks{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}
.sg-check{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #e4e7ef;border-radius:10px;font-size:14px;background:#fff}
.sg-check-fail{border-color:#f0b3ad;background:#fdecea}
.sg-check-ic{display:inline-flex;width:22px;height:22px;border-radius:999px;align-items:center;justify-content:center;flex:none;color:#fff}
.sg-check-ic-bad{background:#b42318}
.sg-check-ic-ok{background:#067647}
.sg-check-name{flex:1;min-width:0}
.sg-check-detail{margin:0 0 14px;padding:11px 14px;background:#0d1220;border-radius:10px;color:#c7d0e0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.9;overflow-x:auto}
.sg-k{color:#7f8ea9;display:inline-block;min-width:112px}
.sg-bad-t{color:#f4a9a5;font-weight:700}
.sg-checkfoot{font-size:12.5px;color:#5b6474}
.sg-section{padding:68px 0;scroll-margin-top:70px}
.sg-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:26px}
.sg-sec-eyebrow{color:#4f46e5;font-weight:700;font-size:12.5px;letter-spacing:.09em;text-transform:uppercase}
.sg-sec-title{font-size:clamp(25px,3.4vw,33px);letter-spacing:-.02em;margin:8px 0 10px}
.sg-sec-sub{color:#4a5364;max-width:660px;margin:0;font-size:16px}
.sg-how-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.sg-how{background:#fff;border:1px solid #e4e7ef;border-radius:14px;padding:20px}
.sg-how-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.sg-how-ic{width:38px;height:38px;border-radius:10px;background:#eef0fe;color:#4f46e5;display:flex;align-items:center;justify-content:center}
.sg-how-n{font-size:12px;font-weight:700;color:#b6bcc9;letter-spacing:.08em}
.sg-how h3{font-size:16.5px;margin-bottom:6px}
.sg-how p{margin:0;font-size:14.5px;color:#4a5364}
.sg-prlist{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin-bottom:18px}
.sg-prcard{text-align:left;font:inherit;background:#fff;border:2px solid #e4e7ef;border-radius:14px;padding:14px 16px;cursor:pointer;display:flex;flex-direction:column;gap:6px;transition:border-color .15s,box-shadow .15s;color:inherit}
.sg-prcard:hover{border-color:#b9befa}
.sg-prcard-sel{border-color:#4f46e5;box-shadow:0 6px 20px rgba(79,70,229,.13)}
.sg-prcard-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
.sg-prnum{font-weight:700;color:#4f46e5;font-size:13.5px}
.sg-prcard-title{font-weight:600;color:#101828;font-size:15px;line-height:1.35}
.sg-prcard-meta{font-size:12.5px;color:#5b6474;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sg-demo-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:18px;align-items:start}
@media(max-width:980px){.sg-demo-grid{grid-template-columns:1fr}}
.sg-demo-right{display:grid;gap:18px}
.sg-card{background:#fff;border:1px solid #e4e7ef;border-radius:14px}
.sg-panel{padding:18px}
.sg-panel-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap}
.sg-panel-head h3{font-size:16.5px}
.sg-diffcard{background:#0d1220;border:1px solid #1d2436;color:#c7d0e0;overflow:hidden;border-radius:14px}
.sg-diffhead{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 16px;background:#131a2c;border-bottom:1px solid #1d2436;flex-wrap:wrap}
.sg-filepath{color:#9db4d8;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.sg-diff{overflow-x:auto;padding:10px 0}
.sg-dl{display:flex;font-family:ui-monospace,'SF Mono',Menlo,Consolas,monospace;font-size:12.8px;line-height:1.75;white-space:pre}
.sg-dl-n{flex:none;width:30px;text-align:center;user-select:none}
.sg-dl-t{padding-right:18px}
.sg-dl-ctx{color:#93a1b8}
.sg-dl-add{background:rgba(46,160,67,.18);color:#9be3ad}
.sg-dl-del{background:rgba(248,81,73,.16);color:#f4a9a5}
.sg-dl-hunk{color:#7f8ea9;background:rgba(255,255,255,.05)}
.sg-difffoot{padding:10px 16px;border-top:1px solid #1d2436;font-size:12.5px;color:#93a1b8;background:#131a2c}
.sg-progress{height:8px;background:#e9ebf3;border-radius:999px;overflow:hidden;margin:14px 0 4px}
.sg-progress-bar{height:100%;background:#4f46e5;border-radius:999px;transition:width .35s ease}
.sg-scoregrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0}
.sg-stat{background:#f7f8fc;border:1px solid #e4e7ef;border-radius:10px;padding:10px 12px}
.sg-stat-l{font-size:11px;font-weight:700;color:#5b6474;text-transform:uppercase;letter-spacing:.06em}
.sg-stat-v{font-size:20px;font-weight:700;color:#101828;font-variant-numeric:tabular-nums;margin-top:2px}
.sg-stat-v-good{color:#067647}
.sg-stat-v-bad{color:#b42318}
.sg-tt-wrap{border:1px solid #e4e7ef;border-radius:10px;overflow:hidden;margin-top:4px}
.sg-tt{display:grid;grid-template-columns:minmax(0,1fr) auto 50px 50px 54px;gap:8px;align-items:center;padding:9px 12px;font-size:13.5px;border-top:1px solid #edeff5}
.sg-tt-head{background:#f7f8fc;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#5b6474;border-top:none}
.sg-tt-num{text-align:right;font-variant-numeric:tabular-nums}
.sg-tt-task{color:#344054;min-width:0}
.sg-up{color:#067647;font-weight:600}
.sg-down{color:#b42318;font-weight:600}
@media(max-width:480px){.sg-tt{grid-template-columns:minmax(0,1fr) 44px 44px 48px}.sg-tt-verifcol{display:none}}
.sg-panel-note{font-size:12.5px;color:#5b6474;margin:12px 0 0}
.sg-meter{position:relative;height:10px;background:#e9ebf3;border-radius:999px;margin:8px 0 6px}
.sg-meter-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:#067647;transition:width .3s}
.sg-meter-fill[data-over='true']{background:#b42318}
.sg-meter-cap{position:absolute;top:-4px;bottom:-4px;width:2px;background:#101828;left:50%}
.sg-meter-scale{display:flex;justify-content:space-between;font-size:11.5px;color:#5b6474}
.sg-meter-note{font-size:14px;color:#344054;margin:10px 0 0}
.sg-verdict{border-radius:12px;padding:16px;border:1px solid}
.sg-verdict-ok{background:#e7f5ee;border-color:#9ed4b5}
.sg-verdict-bad{background:#fdecea;border-color:#f0b3ad}
.sg-verdict-head{display:flex;align-items:center;gap:8px;font-size:16px;margin-bottom:6px;color:#101828}
.sg-verdict p{margin:0 0 14px;font-size:14.5px;color:#3d4657}
.sg-verdict-actions{display:flex;gap:10px;flex-wrap:wrap}
.sg-chartcard{background:#fff;border:1px solid #e4e7ef;border-radius:14px;padding:20px}
.sg-chart-top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:8px}
.sg-chart-title{font-size:16.5px;font-weight:700;color:#101828}
.sg-toggle{display:inline-flex;background:#eef0f4;border-radius:10px;padding:3px;gap:3px}
.sg-toggle button{font:inherit;font-size:13.5px;font-weight:600;border:none;background:transparent;color:#4a5364;padding:7px 14px;border-radius:8px;cursor:pointer}
.sg-toggle button[aria-pressed='true']{background:#fff;color:#4f46e5;box-shadow:0 1px 3px rgba(16,24,40,.12)}
.sg-chart-cap{font-size:14px;color:#4a5364;margin:12px 0 0}
.sg-buffer-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.sg-buf{background:#fff;border:1px solid #e4e7ef;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:8px}
.sg-buf-head{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}
.sg-buf-title{font-weight:600;color:#101828;font-size:15px;flex:1}
.sg-buf-meta{font-size:12.5px;color:#5b6474}
.sg-buf-note{font-size:13.5px;color:#4a5364;border-top:1px dashed #d8dce6;padding-top:8px;margin:0;margin-top:auto}
.sg-buffer-foot{font-size:14px;color:#4a5364;margin-top:18px;max-width:640px}
.sg-cta-card{background:#171e2e;border-radius:18px;padding:46px 28px;text-align:center;color:#c7d0e0}
.sg-cta-card h2{color:#fff;font-size:clamp(24px,3.2vw,32px);letter-spacing:-.02em;margin:0 0 10px}
.sg-cta-card p{margin:0 auto 22px;max-width:540px;font-size:16px}
.sg-cta-note{font-size:13px;color:#93a1b8;margin-top:16px;margin-bottom:0}
.sg-footer{border-top:1px solid #e4e7ef;padding:26px 0;color:#5b6474;font-size:13.5px}
.sg-footer-in{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center}
.sg-overlay{position:fixed;inset:0;background:rgba(16,24,40,.55);display:flex;align-items:center;justify-content:center;padding:20px;z-index:100}
.sg-modal{width:100%;max-width:470px;padding:24px;box-shadow:0 24px 64px rgba(16,24,40,.3);position:relative}
.sg-modal h3{font-size:20px;margin-bottom:6px}
.sg-modal-lead{margin:0 0 16px;color:#4a5364;font-size:14.5px}
.sg-repos{display:grid;gap:8px;margin-bottom:18px}
.sg-repo{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;padding:11px 12px;border:2px solid #e4e7ef;border-radius:10px;cursor:pointer}
.sg-repo input{width:16px;height:16px;accent-color:#4f46e5;margin:0}
.sg-repo-sel{border-color:#4f46e5;background:#f7f7fe}
.sg-repo-name{font-size:14.5px;color:#101828;align-self:center}
.sg-repo-files{grid-column:2;font-size:12px;color:#5b6474}
.sg-modal-actions{display:flex;justify-content:flex-end;gap:10px}
.sg-modal-close{position:absolute;top:12px;right:12px;background:none;border:none;cursor:pointer;color:#5b6474;padding:6px;border-radius:8px;display:flex}
.sg-modal-close:hover{background:#eef0f4;color:#101828}
.sg-done-ic{display:inline-flex;width:46px;height:46px;border-radius:999px;background:#e7f5ee;color:#067647;align-items:center;justify-content:center;margin-bottom:12px}
.sg-modal-done{text-align:center;padding:6px 0}
.sg-modal-done h3{margin-bottom:8px}
.sg-modal-done p{color:#4a5364;font-size:14.5px;margin:0 0 18px}
.sg-toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#101828;color:#fff;padding:11px 18px;border-radius:10px;font-size:14px;box-shadow:0 10px 30px rgba(16,24,40,.35);z-index:120;display:flex;gap:9px;align-items:center;max-width:calc(100vw - 32px)}
.sg-pulse{animation:sgpulse 1.1s ease-in-out infinite}
@keyframes sgpulse{0%,100%{opacity:1}50%{opacity:.45}}
`;

const REPOS = [
  { name: REPO, files: 'AGENTS.md · 3 SKILL.md packages · 2 .cursor/rules' },
  { name: 'acme/support-copilot', files: 'CLAUDE.md · 5 SKILL.md packages' },
  { name: 'acme/migration-bot', files: 'AGENTS.md · .cursor/rules' },
];

function Header({ onInstall }: { onInstall: () => void }) {
  return (
    <header className='sg-header'>
      <div className='sg-header-in'>
        <div className='sg-brand'>
          <LogoMark size={32} />
          <div className='sg-brand-text'>
            <span className='sg-brand-name'>SkillGate</span>
            <span className='sg-brand-tag'>Regression-blocking CI for agent skills</span>
          </div>
        </div>
        <div className='sg-header-right'>
          <nav className='sg-nav' aria-label='Sections'>
            <a href='#how'>How it works</a>
            <a href='#demo'>Live demo</a>
            <a href='#buffer'>Rejected buffer</a>
          </nav>
          <button className='sg-btn sg-btn-primary sg-btn-sm' onClick={onInstall}>
            <IconGit size={15} /> Install
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroCheckCard() {
  return (
    <div className='sg-card sg-checkcard' aria-label='Example pull request check'>
      <div className='sg-checkcard-head'>
        <span className='sg-code'>{REPO}</span>
        <span className='sg-chip sg-chip-gray'>PR #144 · required check</span>
      </div>
      <div className='sg-checkcard-title'>“Always run the full test suite before answering”</div>
      <ul className='sg-checks'>
        <li className='sg-check sg-check-fail'>
          <span className='sg-check-ic sg-check-ic-bad'><IconX size={13} /></span>
          <span className='sg-check-name'><strong>SkillGate</strong> / held-out validation</span>
          <span className='sg-chip sg-chip-red'>merge blocked</span>
        </li>
      </ul>
      <div className='sg-check-detail'>
        <div><span className='sg-k'>held-out score</span>0.718 → 0.677 <span className='sg-bad-t'>−4.2 pts</span></div>
        <div><span className='sg-k'>learning rate</span>2.4% used · 8% cap · ok</div>
        <div><span className='sg-k'>verdict</span>regression — merge blocked</div>
      </div>
      <ul className='sg-checks'>
        <li className='sg-check'>
          <span className='sg-check-ic sg-check-ic-ok'><IconCheck size={13} /></span>
          <span className='sg-check-name'>ci / build</span>
          <span className='sg-chip sg-chip-gray'>pass</span>
        </li>
        <li className='sg-check'>
          <span className='sg-check-ic sg-check-ic-ok'><IconCheck size={13} /></span>
          <span className='sg-check-name'>lint</span>
          <span className='sg-chip sg-chip-gray'>pass</span>
        </li>
      </ul>
      <div className='sg-checkfoot'>The tests pass. The skill got worse. Only SkillGate can tell the difference.</div>
    </div>
  );
}

function Hero({ onInstall }: { onInstall: () => void }) {
  return (
    <section className='sg-hero'>
      <div className='sg-wrap sg-hero-grid'>
        <div>
          <span className='sg-eyebrow'>GitHub App · required status check</span>
          <h1 className='sg-h1'>SkillGate</h1>
          <p className='sg-value'>
            Every edit to your agent’s skills — AGENTS.md, CLAUDE.md, SKILL.md packages,
            .cursor/rules — must strictly improve its score on a held-out set of your
            repo’s own tasks before it can merge.
          </p>
          <div className='sg-hero-cta'>
            <button className='sg-btn sg-btn-primary' data-cta onClick={onInstall}>
              <IconGit size={17} /> Install SkillGate
            </button>
            <a className='sg-btn sg-btn-ghost' href='#demo'>
              Run the live demo <IconArrowRight size={16} />
            </a>
          </div>
          <p className='sg-proof'>
            The accept-only-if-better rule was best or tied on all 52 (model, benchmark,
            harness) cells — while uncontrolled self-revision could not reliably improve
            over its own starting point.
          </p>
        </div>
        <HeroCheckCard />
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, sub, right }: { eyebrow: string; title: string; sub: string; right?: React.ReactNode }) {
  return (
    <div className='sg-sec-head'>
      <div>
        <div className='sg-sec-eyebrow'>{eyebrow}</div>
        <h2 className='sg-sec-title'>{title}</h2>
        <p className='sg-sec-sub'>{sub}</p>
      </div>
      {right}
    </div>
  );
}

function HowItWorks() {
  const steps = [
    { n: '01', icon: <IconShield size={19} />, t: 'Install the gate', d: 'A GitHub App adds one required status check to any repo holding agent skill files. Nothing to configure in your workflow YAML.' },
    { n: '02', icon: <IconPlay size={19} />, t: 'Score on held-out tasks', d: 'Each PR runs the edited skill on a held-out set of the repo’s own recurring tasks under deterministic verifiers — exact-match, unit-tests, json-schema, lint-clean, build-pass.' },
    { n: '03', icon: <IconGauge size={19} />, t: 'Cap the learning rate', d: 'A per-PR textual learning-rate budget (default 8% of the file) keeps edits bounded: add, delete, replace — never a silent rewrite.' },
    { n: '04', icon: <IconBuffer size={19} />, t: 'Keep the rejects', d: 'Failed edits land in a rejected-edit buffer with their scores, so reviewers and future optimization runs can see what was tried and why it lost.' },
  ];
  return (
    <section className='sg-section' id='how'>
      <div className='sg-wrap'>
        <SectionHead
          eyebrow='How it works'
          title='CI for the files your agent learns from'
          sub='Skill files are versioned, lifecycle-managed artifacts — teams already treat them like code. SkillGate gives them code’s regression protection.'
        />
        <div className='sg-how-grid'>
          {steps.map(s => (
            <article className='sg-how' key={s.n}>
              <div className='sg-how-top'>
                <span className='sg-how-ic'>{s.icon}</span>
                <span className='sg-how-n'>{s.n}</span>
              </div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScoreStat({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'bad' }) {
  const cls = tone === 'good' ? ' sg-stat-v-good' : tone === 'bad' ? ' sg-stat-v-bad' : '';
  return (
    <div className='sg-stat'>
      <div className='sg-stat-l'>{label}</div>
      <div className={'sg-stat-v' + cls}>{value}</div>
    </div>
  );
}

function TaskTable({ pr, revealed }: { pr: PullRequest; revealed: number }) {
  return (
    <div className='sg-tt-wrap'>
      <div className='sg-tt sg-tt-head'>
        <span>Held-out task</span>
        <span className='sg-tt-verifcol'>Verifier</span>
        <span className='sg-tt-num'>Before</span>
        <span className='sg-tt-num'>After</span>
        <span className='sg-tt-num'>Δ</span>
      </div>
      {pr.tasks.map(t => {
        const i = pr.tasks.indexOf(t);
        const shown = i < revealed;
        const d = (t.after - t.before) * 100;
        return (
          <div className='sg-tt' key={t.task} style={{ opacity: shown ? 1 : 0.5 }}>
            <span className='sg-tt-task'>{t.task}</span>
            <span className='sg-tt-verifcol'><span className='sg-chip sg-chip-verif'>{t.verifier}</span></span>
            <span className='sg-tt-num sg-code'>{fmt(t.before)}</span>
            <span className='sg-tt-num sg-code'>{shown ? fmt(t.after) : '···'}</span>
            <span className={'sg-tt-num sg-code ' + (shown ? (d >= 0 ? 'sg-up' : 'sg-down') : '')}>
              {shown ? (d >= 0 ? '+' : '') + d.toFixed(1) : '—'}
            </span>
          </div>
        );
      })}
    </div>
  );
}

type RunPhase = 'idle' | 'running' | 'done';
interface RunState { phase: RunPhase; revealed: number; }

function GateSimulator({ onAddToBuffer }: { onAddToBuffer: (e: BufferEntry) => void }) {
  const [selId, setSelId] = useState(PULL_REQUESTS[0].id);
  const [runs, setRuns] = useState<Record<number, RunState>>(() => {
    const r: Record<number, RunState> = {};
    PULL_REQUESTS.forEach(p => { r[p.id] = { phase: 'idle', revealed: 0 }; });
    return r;
  });
  const [merged, setMerged] = useState<number[]>([]);
  const [bufferedIds, setBufferedIds] = useState<number[]>([]);

  const pr = PULL_REQUESTS.find(p => p.id === selId) as PullRequest;
  const run = runs[pr.id];
  const total = pr.tasks.length;
  const before = meanBefore(pr);
  const after = meanAfter(pr);
  const delta = (after - before) * 100;
  const used = budgetUsedPct(pr);
  const pass = passes(pr);
  const isMerged = merged.includes(pr.id);
  const isBuffered = bufferedIds.includes(pr.id);

  useEffect(() => {
    if (run.phase !== 'running') return;
    if (run.revealed >= total) {
      setRuns(r => ({ ...r, [pr.id]: { phase: 'done', revealed: total } }));
      return;
    }
    const t = setTimeout(() => {
      setRuns(r => ({ ...r, [pr.id]: { phase: 'running', revealed: r[pr.id].revealed + 1 } }));
    }, 430);
    return () => clearTimeout(t);
  }, [run.phase, run.revealed, total, pr.id]);

  const startRun = () => setRuns(r => ({ ...r, [pr.id]: { phase: 'running', revealed: 0 } }));

  const statusOf = (p: PullRequest): { label: string; cls: string } => {
    if (merged.includes(p.id)) return { label: 'Merged', cls: 'sg-chip-green' };
    if (bufferedIds.includes(p.id)) return { label: 'In buffer', cls: 'sg-chip-amber' };
    const st = runs[p.id];
    if (st.phase === 'done') return passes(p) ? { label: 'Merge allowed', cls: 'sg-chip-green' } : { label: 'Merge blocked', cls: 'sg-chip-red' };
    if (st.phase === 'running') return { label: 'Scoring…', cls: 'sg-chip-amber sg-pulse' };
    return { label: 'Not scored', cls: 'sg-chip-gray' };
  };

  const verdictBody = pass
    ? `Held-out score improved ${delta >= 0 ? '+' : ''}${delta.toFixed(1)} pts (${fmt(before)} → ${fmt(after)}) and the edit uses ${used.toFixed(1)}% of the file — inside the ${pr.budgetPct}% cap. Merging keeps the improvement curve monotone.`
    : improves(pr)
      ? `The score moved up, but this edit rewrites ${used.toFixed(1)}% of the file — above the ${pr.budgetPct}% textual learning-rate cap. ${pr.blockedReason}`
      : `Held-out score regressed ${Math.abs(delta).toFixed(1)} pts (${fmt(before)} → ${fmt(after)}). ${pr.blockedReason}`;

  return (
    <section className='sg-section' id='demo'>
      <div className='sg-wrap'>
        <SectionHead
          eyebrow='Live demo'
          title='Score a PR, then try to merge it'
          sub={`Three real-shaped edits to ${REPO}. Pick one, run the held-out suite, and watch the gate decide.`}
        />
        <div className='sg-prlist'>
          {PULL_REQUESTS.map(p => {
            const st = statusOf(p);
            return (
              <button
                key={p.id}
                className={'sg-prcard' + (p.id === selId ? ' sg-prcard-sel' : '')}
                onClick={() => setSelId(p.id)}
                aria-pressed={p.id === selId}
              >
                <div className='sg-prcard-top'>
                  <span className='sg-code sg-prnum'>#{p.id}</span>
                  <span className={'sg-chip ' + st.cls}>{st.label}</span>
                </div>
                <div className='sg-prcard-title'>{p.title}</div>
                <div className='sg-prcard-meta sg-code'>{p.file}</div>
                <div className='sg-prcard-meta'>{p.authorKind === 'agent' ? 'agent self-revision · ' : ''}{p.author}</div>
              </button>
            );
          })}
        </div>
        <div className='sg-demo-grid'>
          <div className='sg-diffcard'>
            <div className='sg-diffhead'>
              <span className='sg-code sg-filepath'>{pr.file}</span>
              <span className='sg-chip sg-chip-gray'>{pr.editKind}</span>
            </div>
            <div className='sg-diff' aria-label={`Proposed diff to ${pr.file}`}>
              {pr.diff.map((l, i) => (
                <div key={i} className={'sg-dl sg-dl-' + l.kind}>
                  <span className='sg-dl-n'>{l.kind === 'add' ? '+' : l.kind === 'del' ? '−' : ''}</span>
                  <span className='sg-dl-t'>{l.text || ' '}</span>
                </div>
              ))}
            </div>
            <div className='sg-difffoot'>
              {pr.editTokens} of {pr.fileTokens.toLocaleString()} tokens changed · branch <span className='sg-code'>{pr.branch}</span>
            </div>
          </div>
          <div className='sg-demo-right'>
            <div className='sg-card sg-panel'>
              <div className='sg-panel-head'>
                <h3>Held-out validation</h3>
                <span className='sg-chip sg-chip-gray'>{total} tasks · deterministic verifiers</span>
              </div>
              <button className='sg-btn sg-btn-primary' onClick={startRun} disabled={run.phase === 'running'}>
                <IconPlay size={15} />
                {run.phase === 'running' ? 'Scoring held-out tasks…' : run.phase === 'done' ? 'Re-run held-out suite' : 'Run held-out suite'}
              </button>
              {run.phase !== 'idle' && (
                <div
                  className='sg-progress'
                  role='progressbar'
                  aria-valuenow={run.revealed}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-label='Held-out tasks scored'
                >
                  <div className='sg-progress-bar' style={{ width: (run.revealed / total) * 100 + '%' }} />
                </div>
              )}
              <div className='sg-scoregrid'>
                <ScoreStat label='Before' value={fmt(before)} />
                <ScoreStat label='After' value={run.phase === 'done' ? fmt(after) : '—'} />
                <ScoreStat
                  label='Δ held-out'
                  value={run.phase === 'done' ? (delta >= 0 ? '+' : '') + delta.toFixed(1) + ' pts' : '—'}
                  tone={run.phase === 'done' ? (delta >= 0 ? 'good' : 'bad') : undefined}
                />
              </div>
              <TaskTable pr={pr} revealed={run.revealed} />
              <p className='sg-panel-note'>
                Held-out set: {total} recurring tasks sampled from this repo’s own issue and CI
                history. Verifiers are deterministic — no LLM judge, no flaky scores.
              </p>
            </div>
            <div className='sg-card sg-panel'>
              <div className='sg-panel-head'>
                <h3>Textual learning rate</h3>
                <span className='sg-chip sg-chip-indigo'>cap {pr.budgetPct}% per PR</span>
              </div>
              <div
                className='sg-meter'
                role='img'
                aria-label={`Edit uses ${used.toFixed(1)} percent of the file, cap is ${pr.budgetPct} percent`}
              >
                <div
                  className='sg-meter-fill'
                  data-over={used > pr.budgetPct ? 'true' : 'false'}
                  style={{ width: Math.min((used / (pr.budgetPct * 2)) * 100, 100) + '%' }}
                />
                <div className='sg-meter-cap' />
              </div>
              <div className='sg-meter-scale'>
                <span>0%</span>
                <span>cap {pr.budgetPct}%</span>
                <span>{pr.budgetPct * 2}%</span>
              </div>
              <p className='sg-meter-note'>
                This edit changes <strong>{used.toFixed(1)}%</strong> of the skill file —{' '}
                <strong style={{ color: withinBudget(pr) ? '#067647' : '#b42318' }}>
                  {withinBudget(pr) ? 'inside' : 'above'} the {pr.budgetPct}% cap
                </strong>. Bounded add / delete / replace edits only; a full rewrite is a step
                size the gate refuses.
              </p>
            </div>
            <div className='sg-card sg-panel'>
              <div className='sg-panel-head'>
                <h3>Merge decision</h3>
                <span className='sg-chip sg-chip-gray'>required check</span>
              </div>
              {run.phase !== 'done' ? (
                <p style={{ margin: 0, fontSize: '14.5px', color: '#4a5364' }}>
                  Run the held-out suite to get a verdict for PR #{pr.id}.
                </p>
              ) : isMerged ? (
                <div className='sg-verdict sg-verdict-ok'>
                  <div className='sg-verdict-head'><IconCheck size={18} /><span>Merged</span></div>
                  <p>PR #{pr.id} is in main. The skill file’s held-out score moved {(delta >= 0 ? '+' : '') + delta.toFixed(1)} pts — history stays monotone.</p>
                </div>
              ) : isBuffered ? (
                <div className='sg-verdict sg-verdict-bad'>
                  <div className='sg-verdict-head'><IconX size={18} /><span>Rejected — parked in the buffer</span></div>
                  <p>Reviewers can see what was tried, and future optimization runs can mine this edit for a bounded version that flips the delta positive.</p>
                </div>
              ) : (
                <div className={'sg-verdict ' + (pass ? 'sg-verdict-ok' : 'sg-verdict-bad')}>
                  <div className='sg-verdict-head'>
                    {pass ? <IconCheck size={18} /> : <IconX size={18} />}
                    <span>{pass ? 'Merge allowed' : 'Merge blocked'}</span>
                  </div>
                  <p>{verdictBody}</p>
                  <div className='sg-verdict-actions'>
                    {pass ? (
                      <button className='sg-btn sg-btn-primary' onClick={() => setMerged(m => [...m, pr.id])}>
                        <IconMerge size={16} /> Merge PR #{pr.id}
                      </button>
                    ) : (
                      <button
                        className='sg-btn sg-btn-danger'
                        onClick={() => {
                          setBufferedIds(b => [...b, pr.id]);
                          onAddToBuffer({ id: pr.id, title: pr.title, file: pr.file, delta, when: 'just now', note: pr.blockedReason });
                        }}
                      >
                        <IconBuffer size={16} /> Send to rejected buffer
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HistoryCurve() {
  const [gate, setGate] = useState(true);
  const on = [0.52, 0.55, 0.58, 0.6, 0.63, 0.65, 0.66, 0.68, 0.7, 0.71, 0.72, 0.73];
  const off = [0.52, 0.55, 0.51, 0.57, 0.53, 0.5, 0.55, 0.48, 0.52, 0.47, 0.5, 0.46];
  const s = gate ? on : off;
  const n = s.length;
  const W = 660, H = 250, L = 46, R = 20, T = 20, B = 36;
  const x = (i: number) => L + (i / (n - 1)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - 0.42) / 0.38) * (H - T - B);
  const path = s.map((v, i) => (i === 0 ? 'M' : 'L') + ' ' + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  const area = path + ' L ' + x(n - 1).toFixed(1) + ' ' + (H - B).toFixed(1) + ' L ' + L + ' ' + (H - B).toFixed(1) + ' Z';
  const color = gate ? '#4f46e5' : '#b42318';
  const gridVals = [0.5, 0.6, 0.7];
  return (
    <section className='sg-section' id='history'>
      <div className='sg-wrap'>
        <SectionHead
          eyebrow='The payoff'
          title='A monotone improvement curve, not a drift curve'
          sub='Twelve merges to the same skill file. Toggle the gate to see what each regime does to the held-out score.'
        />
        <div className='sg-chartcard'>
          <div className='sg-chart-top'>
            <div className='sg-chart-title'>Held-out score of skills/web-repro over 12 merges</div>
            <div className='sg-toggle' role='group' aria-label='Gate state'>
              <button aria-pressed={gate} onClick={() => setGate(true)}>Gate on</button>
              <button aria-pressed={!gate} onClick={() => setGate(false)}>Gate off (today)</button>
            </div>
          </div>
          <svg
            viewBox={'0 0 ' + W + ' ' + H}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role='img'
            aria-label={gate ? 'With the gate on, the held-out score rises monotonically from 0.52 to 0.73.' : 'With the gate off, the held-out score drifts down from 0.52 to 0.46.'}
          >
            {gridVals.map(gv => (
              <g key={gv}>
                <line x1={L} x2={W - R} y1={y(gv)} y2={y(gv)} stroke='#e9ebf3' strokeWidth='1' />
                <text x={L - 8} y={y(gv) + 4} textAnchor='end' fontSize='11' fill='#98a2b3'>{gv.toFixed(1)}</text>
              </g>
            ))}
            <text x={L} y={12} fontSize='11' fill='#98a2b3'>held-out score</text>
            <path d={area} fill={gate ? 'rgba(79,70,229,.08)' : 'rgba(180,35,24,.07)'} />
            <path d={path} fill='none' stroke={color} strokeWidth='2.5' strokeLinejoin='round' strokeLinecap='round' />
            {s.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={i === n - 1 ? 5 : 3} fill={color} stroke={i === n - 1 ? '#fff' : 'none'} strokeWidth={i === n - 1 ? 2 : 0} />
            ))}
            <text x={x(n - 1)} y={y(s[n - 1]) - 12} textAnchor='end' fontSize='13' fontWeight='700' fill={color}>{s[n - 1].toFixed(2)}</text>
            <text x={x(0)} y={H - 12} fontSize='11' fill='#98a2b3'>merge 1</text>
            <text x={x(n - 1)} y={H - 12} textAnchor='end' fontSize='11' fill='#98a2b3'>merge 12</text>
          </svg>
          <p className='sg-chart-cap'>
            {gate
              ? 'With the gate on, every merge strictly improved the held-out score — rejected edits stayed in the buffer, never in history.'
              : 'With no gate, 6 of 11 merges regressed the skill. Each looked like a small improvement in review; the file drifted from 0.52 to 0.46.'}
          </p>
        </div>
      </div>
    </section>
  );
}

function BufferSection({ buffer }: { buffer: BufferEntry[] }) {
  return (
    <section className='sg-section' id='buffer'>
      <div className='sg-wrap'>
        <SectionHead
          eyebrow='Rejected-edit buffer'
          title='Nothing that was tried is thrown away'
          sub='Failed edits are parked with their scores and their failure reasons — visible to reviewers, mineable by future optimization runs.'
          right={<span className='sg-chip sg-chip-indigo'>{buffer.length} edits retained</span>}
        />
        <div className='sg-buffer-list'>
          {buffer.map(e => (
            <article className='sg-buf' key={e.id + '-' + e.when}>
              <div className='sg-buf-head'>
                <div className='sg-buf-title'>#{e.id} {e.title}</div>
                <span className='sg-chip sg-chip-red'>{(e.delta >= 0 ? '+' : '') + e.delta.toFixed(1)} pts</span>
              </div>
              <div className='sg-buf-meta sg-code'>{e.file}</div>
              <div className='sg-buf-meta'>rejected {e.when}</div>
              <p className='sg-buf-note'>{e.note}</p>
            </article>
          ))}
        </div>
        <p className='sg-buffer-foot'>
          Optimization runs replay the buffer: when a bounded edit flips a rejected delta
          positive, it is fast-tracked to review with the old failure attached as context.
        </p>
      </div>
    </section>
  );
}

function FooterCTA({ onInstall }: { onInstall: () => void }) {
  return (
    <section className='sg-section'>
      <div className='sg-wrap'>
        <div className='sg-cta-card'>
          <h2>Make skill regressions blocking — today.</h2>
          <p>One required check. Strictly-better merges only. Your agent’s skill file becomes the one artifact in the repo that can only get better.</p>
          <button className='sg-btn sg-btn-primary' data-cta onClick={onInstall}>
            <IconGit size={17} /> Install SkillGate on GitHub
          </button>
          <p className='sg-cta-note'>Works with AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules.</p>
        </div>
      </div>
    </section>
  );
}

function InstallModal({ onClose, onDone }: { onClose: () => void; onDone: (repo: string) => void }) {
  const [repo, setRepo] = useState(REPOS[0].name);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  return (
    <div className='sg-overlay' role='dialog' aria-modal='true' aria-label='Install SkillGate' onClick={onClose}>
      <div className='sg-card sg-modal' onClick={e => e.stopPropagation()}>
        <button className='sg-modal-close' onClick={onClose} aria-label='Close dialog'><IconX size={17} /></button>
        {!done ? (
          <>
            <h3>Install SkillGate</h3>
            <p className='sg-modal-lead'>
              Pick the repository that holds your agent’s skill files. SkillGate adds one
              required check and scores every PR that touches them.
            </p>
            <div className='sg-repos' role='radiogroup' aria-label='Repository'>
              {REPOS.map(r => (
                <label key={r.name} className={'sg-repo' + (repo === r.name ? ' sg-repo-sel' : '')}>
                  <input type='radio' name='repo' value={r.name} checked={repo === r.name} onChange={() => setRepo(r.name)} />
                  <span className='sg-repo-name sg-code'>{r.name}</span>
                  <span className='sg-repo-files'>{r.files}</span>
                </label>
              ))}
            </div>
            <div className='sg-modal-actions'>
              <button className='sg-btn sg-btn-ghost' onClick={onClose}>Cancel</button>
              <button className='sg-btn sg-btn-primary' onClick={() => { setDone(true); onDone(repo); }}>
                <IconGit size={16} /> Add required check
              </button>
            </div>
          </>
        ) : (
          <div className='sg-modal-done'>
            <span className='sg-done-ic'><IconCheck size={22} /></span>
            <h3>Installed on {repo}</h3>
            <p>
              The <strong>held-out validation</strong> check is now required on every PR touching
              a skill file. Three open PRs will be scored on their next push — try the live
              demo below while you wait.
            </p>
            <button className='sg-btn sg-btn-primary' onClick={onClose}>Back to the demo</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Toast({ repo }: { repo: string }) {
  return (
    <div className='sg-toast' role='status'>
      <IconCheck size={16} />
      <span>Required check added to <span className='sg-code'>{repo}</span> — 3 open PRs queued for scoring.</span>
    </div>
  );
}

export default function App() {
  const [installOpen, setInstallOpen] = useState(false);
  const [installedRepo, setInstalledRepo] = useState<string | null>(null);
  const [buffer, setBuffer] = useState<BufferEntry[]>(BUFFER_SEED);

  useEffect(() => {
    if (!installedRepo) return;
    const t = setTimeout(() => setInstalledRepo(null), 4500);
    return () => clearTimeout(t);
  }, [installedRepo]);

  const openInstall = () => setInstallOpen(true);
  const addToBuffer = (e: BufferEntry) => setBuffer(b => [e, ...b]);

  return (
    <>
      <style>{css}</style>
      <Header onInstall={openInstall} />
      <main>
        <Hero onInstall={openInstall} />
        <HowItWorks />
        <GateSimulator onAddToBuffer={addToBuffer} />
        <HistoryCurve />
        <BufferSection buffer={buffer} />
        <FooterCTA onInstall={openInstall} />
      </main>
      <footer className='sg-footer'>
        <div className='sg-wrap sg-footer-in'>
          <span>SkillGate — regression-blocking CI for agent skill edits.</span>
          <span>Interactive prototype · all repositories, PRs and scores are mock data.</span>
        </div>
      </footer>
      {installOpen && <InstallModal onClose={() => setInstallOpen(false)} onDone={r => setInstalledRepo(r)} />}
      {installedRepo && <Toast repo={installedRepo} />}
    </>
  );
}
