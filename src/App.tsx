import { useState } from 'react';
import CheckDemo from './CheckDemo';
import CurveChart from './CurveChart';
import { BUFFER } from './data';
import { ArrowDown, Check, Cross, Flask, GateIcon, Logo, Plug } from './icons';

const css = `
:root{
  --bg:#0b0e14;--surface:#121722;--surface2:#0e121b;--border:#232b3b;--border2:#2e3850;
  --text:#e8edf4;--body:#c7cfdb;--muted:#aeb9cb;--brand:#8f9dff;
  --pass:#46c076;--pass-dim:rgba(70,192,118,.13);--fail:#ff6b6b;--fail-dim:rgba(255,107,107,.12);
  --warn:#e5b567;--mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:var(--brand);text-decoration:none}
button{font-family:inherit}
h1,h2,h3{font-weight:700;color:var(--text)}
.mono{font-family:var(--mono)}
.dim{color:var(--muted)}
.container{max-width:1120px;margin:0 auto;padding:0 20px}
.btn{display:inline-flex;align-items:center;gap:8px;border-radius:10px;border:1px solid transparent;font-size:15px;font-weight:600;padding:11px 18px;cursor:pointer;transition:transform .12s ease,background .15s ease,border-color .15s ease,color .15s ease}
.btn svg{flex:none}
.btn-primary{background:var(--brand);color:#0b0e14}
.btn-primary:hover{background:#a9b6ff;transform:translateY(-1px)}
.btn-primary:disabled{background:#2a3145;color:#8b95a9;cursor:not-allowed;transform:none}
.btn-ghost{background:transparent;color:var(--text);border-color:var(--border2)}
.btn-ghost:hover{border-color:var(--brand);color:var(--brand)}
.btn-sm{font-size:14px;padding:8px 14px}
.btn-lg{font-size:16px;padding:13px 22px}
.btn-blocked{background:transparent;border:1px solid rgba(255,107,107,.5);color:#ffa1a1;cursor:not-allowed}
.btn:focus-visible,a:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.site{position:sticky;top:0;z-index:40;background:rgba(11,14,20,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.site-in{display:flex;align-items:center;gap:18px;height:62px}
.brand{display:flex;align-items:center;gap:10px;color:var(--brand);margin-right:auto;min-width:0}
.brand-txt{display:flex;flex-direction:column;line-height:1.18;min-width:0}
.brand-name{font-size:16.5px;font-weight:700;color:var(--text);letter-spacing:.2px}
.brand-tag{font-size:12.5px;color:var(--body);white-space:nowrap}
@media(max-width:900px){.nav{display:none}}
@media(max-width:700px){.brand-tag{display:none}}
.nav{display:flex;gap:22px}
.nav a{color:var(--muted);font-size:14.5px}
.nav a:hover{color:var(--text)}
.hero{padding:72px 0 64px}
.hero-grid{display:grid;gap:44px;align-items:center}
@media(min-width:960px){.hero-grid{grid-template-columns:1.08fr .92fr}}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--brand);border:1px solid var(--border2);border-radius:999px;padding:6px 12px;background:rgba(143,157,255,.07)}
h1{font-size:clamp(30px,4.6vw,46px);line-height:1.12;letter-spacing:-.5px;margin:16px 0 18px;font-weight:800;max-width:16em}
.lede{font-size:17px;color:var(--body);max-width:36em;margin:0}
.hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.stats{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.stat-chip{font-size:13.5px;color:var(--muted);border:1px solid var(--border);border-radius:999px;padding:7px 13px;background:var(--surface2)}
.stat-chip b{color:var(--text);font-weight:650}
.mc{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
.mc-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14.5px}
.mc-head strong{color:var(--text)}
.mc-x{color:var(--fail)}
.mc-req{margin-left:auto;font-size:11.5px;font-weight:700;letter-spacing:.5px;color:var(--warn);border:1px solid rgba(229,181,103,.45);border-radius:6px;padding:2px 8px;text-transform:uppercase}
.mc-meta{display:flex;flex-wrap:wrap;gap:6px 14px;margin:10px 0 6px;font-size:13px;color:var(--muted)}
.mc-bar-row{display:flex;align-items:center;gap:10px;margin-top:10px}
.mc-lab{width:56px;flex:none;font-size:12.5px;color:var(--muted)}
.mc-bar{display:block;flex:1;height:10px;border-radius:999px;background:#1a2130;overflow:hidden}
.mc-bar i{display:block;height:100%;border-radius:999px}
.mc-val{width:48px;flex:none;text-align:right;font-size:12.5px;color:var(--body)}
.mc-verdict{margin:16px 0 0;border-radius:10px;padding:10px 13px;font-size:15px;font-weight:600}
.mc-verdict.fail{background:var(--fail-dim);border:1px solid rgba(255,107,107,.4);color:#ffb3b3}
.mc-foot{margin:12px 0 0;font-size:13px;color:var(--muted);line-height:1.5}
.section{padding:64px 0;border-top:1px solid var(--border)}
.sec-head{max-width:46em;margin-bottom:30px}
.sec-head h2{font-size:clamp(22px,3vw,30px);margin:0 0 10px;letter-spacing:-.3px}
.sec-head p{font-size:16px;color:var(--body);margin:0}
.kicker{font-size:12.5px;font-weight:700;letter-spacing:.9px;text-transform:uppercase;color:var(--brand);margin:0 0 10px}
.demo-grid{display:grid;gap:20px}
@media(min-width:980px){.demo-grid{grid-template-columns:minmax(280px,30%) minmax(0,1fr)}}
.pr-list{display:flex;flex-direction:column;gap:10px}
@media(min-width:980px){.pr-list{position:sticky;top:82px;align-self:start}}
.pr-item{display:block;width:100%;text-align:left;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:13px 14px;cursor:pointer;color:var(--text);transition:border-color .15s ease}
.pr-item:hover{border-color:var(--border2)}
.pr-item.sel{border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand)}
.pr-item-top{display:flex;align-items:center;gap:8px}
.pr-num{font-size:13px;color:var(--brand)}
.pr-title{font-size:14.5px;font-weight:600;flex:1;min-width:0}
.dot{width:9px;height:9px;border-radius:50%;flex:none}
.dot-pass{background:var(--pass)}
.dot-fail{background:var(--fail)}
.pr-item-meta{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:7px;font-size:12.5px;color:var(--muted);align-items:center}
.who{display:inline-flex;align-items:center;gap:5px}
.who svg{flex:none;opacity:.9}
.file{font-size:12px}
.pr-note{font-size:13.5px;color:var(--muted);padding:4px 6px;line-height:1.55;margin:0}
.panel{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:16px;min-width:0}
@media(min-width:640px){.panel{padding:20px}}
.panel-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.panel-title{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15.5px;color:var(--text)}
.panel-title svg{color:var(--brand)}
.panel-title .mono{font-weight:400;color:var(--muted);font-size:13px}
.head-right{margin-left:auto;display:flex;gap:8px;align-items:center}
.tag-req{font-size:11.5px;font-weight:700;letter-spacing:.5px;color:var(--warn);border:1px solid rgba(229,181,103,.45);padding:2px 8px;border-radius:6px;text-transform:uppercase}
.pill{font-size:12.5px;font-weight:700;border-radius:999px;padding:4px 11px;letter-spacing:.3px}
.pill-queued{background:#1c2331;color:var(--muted)}
.pill-run{background:rgba(143,157,255,.14);color:var(--brand)}
.pill-pass,.pill-merged{background:var(--pass-dim);color:#7fd6a0}
.pill-fail{background:var(--fail-dim);color:#ffa1a1}
.panel-meta{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:12px 0 16px;font-size:13.5px;color:var(--muted)}
.panel-meta .mono{font-size:12.5px;color:var(--body)}
.diff{border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:16px}
.diff-head{padding:9px 13px;font-size:11.5px;font-weight:700;letter-spacing:.6px;color:var(--muted);background:var(--surface2);border-bottom:1px solid var(--border);text-transform:uppercase}
.dl{display:flex;font-family:var(--mono);font-size:13px;line-height:1.7}
.dl-sign{width:34px;flex:none;text-align:center;user-select:none}
.dl-text{padding:0 12px;white-space:pre-wrap;word-break:break-word;min-width:0;flex:1}
.dl-ctx{background:var(--surface2);color:#a4afbf}
.dl-ctx .dl-sign{color:#5f6a7e}
.dl-add{background:var(--pass-dim);color:#b9ecca}
.dl-add .dl-sign{color:var(--pass);font-weight:700}
.dl-del{background:var(--fail-dim);color:#f2b8b8}
.dl-del .dl-sign{color:var(--fail);font-weight:700}
.meter-block{margin-bottom:18px}
.meter-labels{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;color:var(--body);margin-bottom:7px;flex-wrap:wrap}
.meter-labels .mono{font-size:12.5px}
.meter-labels .bad{color:#ffa1a1}
.meter-labels .ok{color:#7fd6a0}
.meter{height:8px;border-radius:999px;background:#1a2130;overflow:hidden}
.meter-fill{height:100%;border-radius:999px;background:var(--brand);transition:width .3s ease}
.meter-fill.over{background:var(--fail)}
.meter-warn{margin:7px 0 0;font-size:13px;color:#ffc9c9}
.run-row{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:16px}
.run-row .meter{flex:1;min-width:120px}
.tasks-empty{border:1px dashed var(--border2);border-radius:12px;padding:16px;font-size:15px;color:var(--body);line-height:1.6}
.tasks-empty p{margin:0 0 8px}
.tasks-empty p:last-child{margin:0}
.tasks-box{border:1px solid var(--border);border-radius:12px;overflow:hidden;margin-bottom:16px}
.task-head{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;font-size:11.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--border)}
.th-right{display:flex;gap:26px}
.th-right span{width:20px;text-align:center}
.task-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 12px;border-bottom:1px solid rgba(35,43,59,.55)}
.task-name{min-width:0;display:flex;flex-direction:column;gap:2px}
.task-name>span:first-child{font-size:15px;color:var(--text)}
.verifier{font-size:12px;color:var(--muted);font-family:var(--mono)}
.task-res{display:flex;gap:26px;flex:none}
.res{width:20px;height:20px;display:flex;justify-content:center;align-items:center;border-radius:6px}
.r-pass{color:var(--pass)}
.r-fail{color:var(--fail)}
.res.flip-good{background:var(--pass-dim)}
.res.flip-bad{background:var(--fail-dim)}
.task-running{display:flex;align-items:center;gap:9px;padding:10px 12px;font-size:13px;color:var(--muted);font-family:var(--mono)}
.spinner{width:13px;height:13px;border-radius:50%;border:2px solid var(--border2);border-top-color:var(--brand);animation:spin .8s linear infinite;flex:none}
@keyframes spin{to{transform:rotate(360deg)}}
.tasks-foot{padding:9px 12px;font-size:12.5px;color:var(--muted);background:var(--surface2)}
.scores{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px}
.stat{background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:2px;min-width:0}
.stat-label{font-size:11.5px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:var(--muted)}
.stat-num{font-size:24px;font-weight:750;font-variant-numeric:tabular-nums;color:var(--text)}
.stat-num.good{color:#7fd6a0}
.stat-num.bad{color:#ffa1a1}
.stat-sub{font-size:12.5px;color:var(--muted)}
@media(max-width:600px){.stat-num{font-size:20px}.stat{padding:10px}}
.verdict{border-radius:12px;padding:16px;margin-bottom:14px}
.verdict-pass{background:var(--pass-dim);border:1px solid rgba(70,192,118,.45)}
.verdict-fail{background:var(--fail-dim);border:1px solid rgba(255,107,107,.45)}
.v-title{display:flex;align-items:center;gap:9px;font-size:16px;font-weight:700;color:var(--text)}
.verdict-pass .v-title svg{color:var(--pass)}
.verdict-fail .v-title svg{color:var(--fail)}
.v-reasons{margin:10px 0 12px;padding-left:20px;font-size:15px;color:var(--body);line-height:1.65}
.v-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.v-note{font-size:13px;color:var(--muted)}
.without{font-size:15px;color:var(--muted);margin:0;line-height:1.6}
.without b{color:var(--body);font-weight:600}
.buf-grid{display:grid;gap:20px}
@media(min-width:960px){.buf-grid{grid-template-columns:minmax(0,1fr) 330px}}
.buf-list{border:1px solid var(--border);border-radius:14px;overflow:hidden;min-width:0}
.buf-row{display:flex;justify-content:space-between;gap:10px 16px;padding:14px 16px;background:var(--surface);border-bottom:1px solid var(--border);flex-wrap:wrap;align-items:center}
.buf-row:last-child{border-bottom:none}
.buf-main{min-width:0;flex:1}
.buf-edit{font-size:15px;color:var(--text);font-weight:600}
.buf-meta{font-size:12.5px;color:var(--muted);margin-top:3px}
.buf-chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{font-size:12.5px;font-weight:600;border-radius:999px;padding:4px 10px;background:#1a2130;color:var(--muted);font-family:var(--mono)}
.chip-fail{background:var(--fail-dim);color:#ffa1a1}
.buf-side{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:20px;align-self:start}
.buf-side h3{margin:0 0 8px;font-size:16.5px}
.buf-side p{font-size:15px;color:var(--body);line-height:1.6;margin:0 0 16px}
.buf-done{display:flex;gap:7px;align-items:center;font-size:13px;color:#7fd6a0;margin:12px 0 0;line-height:1.5}
.chart-card{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:20px;min-width:0}
.chart-wrap svg{width:100%;height:auto;display:block}
.grid{stroke:#1d2432;stroke-width:1}
.axis-y{fill:#98a3b6;font-size:12px;font-family:var(--mono)}
.axis-x{fill:#98a3b6;font-size:12px;font-family:var(--mono)}
.axis-title{fill:#8b96aa;font-size:12px}
.ln-gate{stroke:var(--pass);stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ln-drift{stroke:var(--fail);stroke-width:2;fill:none;stroke-dasharray:6 5;stroke-linecap:round;stroke-linejoin:round}
.pt-gate{fill:var(--pass)}
.pt-plateau{fill:var(--bg);stroke:var(--warn);stroke-width:2}
.end-label{font-size:12.5px;font-weight:700}
.end-label.good{fill:#7fd6a0}
.end-label.bad{fill:#ffa1a1}
.legend{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:16px;font-size:14.5px;color:var(--body)}
.lg{display:inline-flex;align-items:center;gap:8px}
.sw{width:18px;height:4px;border-radius:2px;background:var(--pass);display:inline-block;flex:none}
.sw-drift{background:var(--fail)}
.sw-plateau{width:11px;height:11px;border-radius:50%;background:var(--bg);border:2px solid var(--warn)}
.chart-cap{font-size:15px;color:var(--muted);margin:14px 0 0;line-height:1.6}
.steps{display:grid;gap:16px}
@media(min-width:860px){.steps{grid-template-columns:repeat(3,minmax(0,1fr))}}
.step{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:20px}
.step-icon{width:40px;height:40px;border-radius:10px;background:rgba(143,157,255,.1);color:var(--brand);display:flex;align-items:center;justify-content:center;margin-bottom:14px}
.sn{font-family:var(--mono);font-size:12px;color:var(--muted);letter-spacing:.5px}
.step h3{font-size:17px;margin:6px 0 8px}
.step p{font-size:15px;color:var(--body);margin:0;line-height:1.6}
.cta-band{background:linear-gradient(140deg,rgba(143,157,255,.15),rgba(70,192,118,.09));border:1px solid var(--border2);border-radius:18px;padding:46px 26px;text-align:center}
.cta-band h2{font-size:clamp(22px,3vw,30px);margin:0 0 10px;letter-spacing:-.3px}
.cta-band p{color:var(--body);font-size:16px;margin:0 auto 24px;max-width:34em;line-height:1.6}
.installed{display:inline-flex;gap:8px;align-items:center;color:#7fd6a0;font-weight:600;font-size:15.5px;border:1px solid rgba(70,192,118,.45);background:var(--pass-dim);padding:12px 18px;border-radius:10px}
footer{border-top:1px solid var(--border);padding:28px 0 40px;margin-top:66px}
.foot-in{display:flex;flex-wrap:wrap;gap:12px 26px;align-items:center;font-size:13.5px;color:var(--muted)}
.brand-foot{display:inline-flex;align-items:center;gap:8px;color:var(--body);font-weight:600}
.brand-foot svg{color:var(--brand);flex:none}
.foot-links{display:flex;gap:18px;flex-wrap:wrap;margin-left:auto}
.foot-links a{color:var(--muted)}
.foot-links a:hover{color:var(--text)}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

export default function App() {
  const [exported, setExported] = useState(false);
  const [installed, setInstalled] = useState(false);

  return (
    <>
      <style>{css}</style>

      <header className="site">
        <div className="container site-in">
          <a className="brand" href="#top" aria-label="SkillGate — home">
            <Logo size={26} />
            <span className="brand-txt">
              <span className="brand-name">SkillGate</span>
              <span className="brand-tag">Regression-blocking CI for agent skills</span>
            </span>
          </a>
          <nav className="nav" aria-label="Sections">
            <a href="#demo">Live check</a>
            <a href="#buffer">Buffer</a>
            <a href="#curve">Curve</a>
            <a href="#how">How it works</a>
          </nav>
          <a className="btn btn-primary btn-sm" href="#install">Install</a>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">GitHub App · required status check</span>
              <h1>Skill edits that regress your agent now fail the build.</h1>
              <p className="lede">
                SkillGate is a merge gate for the files that steer your agents — AGENTS.md,
                CLAUDE.md, SKILL.md packages, .cursor/rules. Every proposed edit runs on a
                held-out set of your repo's own recurring tasks, and merges are allowed only on
                strict improvement.
              </p>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#install" data-cta="install-skillgate">
                  <Plug size={16} /> Install SkillGate on GitHub
                </a>
                <a className="btn btn-ghost" href="#demo">
                  Watch a check run <ArrowDown size={15} />
                </a>
              </div>
              <div className="stats">
                <span className="stat-chip"><b>52/52</b> cells best-or-tied with the acceptance rule</span>
                <span className="stat-chip"><b>87-task</b> held-out harness design</span>
                <span className="stat-chip"><b>Monotone</b> skill history, merge by merge</span>
              </div>
            </div>

            <div className="mc" aria-label="Example of a blocked SkillGate check">
              <div className="mc-head">
                <Cross size={16} className="mc-x" />
                <strong>SkillGate</strong>
                <span className="mono dim">held-out validation</span>
                <span className="mc-req">Required</span>
              </div>
              <p className="mc-meta">
                <span className="mono">PR #413</span>
                <span className="mono">agent/self-revision-17</span>
                <span className="mono">CLAUDE.md</span>
              </p>
              <div className="mc-bar-row">
                <span className="mc-lab">main</span>
                <span className="mc-bar"><i style={{ width: '71.4%', background: 'var(--pass)' }} /></span>
                <span className="mono mc-val">71.4%</span>
              </div>
              <div className="mc-bar-row">
                <span className="mc-lab">this PR</span>
                <span className="mc-bar"><i style={{ width: '64.3%', background: 'var(--fail)' }} /></span>
                <span className="mono mc-val">64.3%</span>
              </div>
              <p className="mc-verdict fail">Merge blocked — regression −7.1 pts · budget 412/120 tokens</p>
              <p className="mc-foot">The edit goes to the rejected-edit buffer instead of your agent's context window.</p>
            </div>
          </div>
        </section>

        <CheckDemo />

        <section className="section" id="buffer">
          <div className="container">
            <div className="sec-head">
              <p className="kicker">Rejected-edit buffer</p>
              <h2>Failed edits are kept, not lost</h2>
              <p>
                Every blocked edit lands in a reviewable buffer with its held-out delta.
                Optimization runs replay the buffer as negative examples, so the same failing
                idea isn't retried — by your reviewers or by your agent.
              </p>
            </div>
            <div className="buf-grid">
              <div className="buf-list">
                {BUFFER.map((b) => (
                  <div className="buf-row" key={b.pr}>
                    <div className="buf-main">
                      <div className="buf-edit">#{b.pr} {b.edit}</div>
                      <div className="buf-meta">{b.file} · by {b.by} · rejected {b.when}</div>
                    </div>
                    <div className="buf-chips">
                      <span className="chip chip-fail">{b.delta.toFixed(1).replace('-', '−')} pts</span>
                      <span className="chip">{b.tokens} tok</span>
                    </div>
                  </div>
                ))}
              </div>
              <aside className="buf-side">
                <h3>Why keep the rejects?</h3>
                <p>
                  Self-revision without a buffer retries failed ideas forever. With one, the
                  agent's own history becomes signal: what was tried, what it cost on the
                  held-out set, and why it was refused.
                </p>
                <button type="button" className="btn btn-ghost" onClick={() => setExported(true)}>
                  Export buffer (.jsonl)
                </button>
                {exported && (
                  <p className="buf-done">
                    <Check size={14} /> 4 entries exported — queued as negative examples for the
                    next optimization run.
                  </p>
                )}
              </aside>
            </div>
          </div>
        </section>

        <section className="section" id="curve">
          <div className="container">
            <div className="sec-head">
              <p className="kicker">Skill history</p>
              <h2>A monotone improvement curve, not a drift curve</h2>
              <p>
                Today a skill file's history is a drift curve: helpful rewrites and silent
                regressions interleaved, indistinguishable in review. Gating every edit on the
                held-out score turns the same history into a curve that only rises.
              </p>
            </div>
            <div className="chart-card">
              <CurveChart />
              <p className="chart-cap">
                Held-out score of <span className="mono">skills/triage-pr/SKILL.md</span> across ten
                merge attempts. Green: SkillGate blocks regressing edits, so the curve only rises
                or plateaus. Red: the same edits merged unreviewed.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="container">
            <div className="sec-head">
              <p className="kicker">How it works</p>
              <h2>CI for the files your agents read</h2>
            </div>
            <div className="steps">
              <div className="step">
                <div className="step-icon"><Plug size={19} /></div>
                <div className="sn">01 · Install</div>
                <h3>Point it at your skill files</h3>
                <p>
                  SkillGate watches AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules,
                  then mines your recurring tasks from issue and CI history to build a held-out
                  validation set.
                </p>
              </div>
              <div className="step">
                <div className="step-icon"><Flask size={19} /></div>
                <div className="sn">02 · Score</div>
                <h3>Score edits on held-out tasks</h3>
                <p>
                  Every PR runs the edited skill on that set under deterministic, fixed-seed
                  verifiers. Accept only strict improvement — the rule that made skill evolution
                  reliable across 52 benchmark cells.
                </p>
              </div>
              <div className="step">
                <div className="step-icon"><GateIcon size={19} /></div>
                <div className="sn">03 · Gate</div>
                <h3>Gate the merge, buffer the rejects</h3>
                <p>
                  A textual learning-rate budget caps how much one edit can change. Regressions
                  become blocking CI failures; rejected edits land in a buffer future runs
                  replay as negative examples.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="install">
          <div className="container">
            <div className="cta-band">
              <h2>Make skill regressions blocking</h2>
              <p>Your agents read these files on every run. Give them the same regression protection as your code.</p>
              {installed ? (
                <p className="installed">
                  <Check size={17} /> Installed — SkillGate will gate your next skill PR
                </p>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  data-cta="install-skillgate"
                  onClick={() => setInstalled(true)}
                >
                  <Plug size={17} /> Install SkillGate on GitHub
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container foot-in">
          <span className="brand-foot">
            <Logo size={18} /> SkillGate — regression-blocking CI for agent skill edits
          </span>
          <span className="foot-links">
            <a href="#demo">Live check</a>
            <a href="#buffer">Buffer</a>
            <a href="#curve">Curve</a>
            <a href="#how">How it works</a>
          </span>
          <span>Prototype demo — all data shown is mock.</span>
        </div>
      </footer>
    </>
  );
}
