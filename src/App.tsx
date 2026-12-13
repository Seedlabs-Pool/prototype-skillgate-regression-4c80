import GateDemo from './GateDemo';
import HistoryChart from './HistoryChart';
import { LogoMark, IconShield, IconBranch, IconFlask, IconArrow, IconCheck, IconX } from './icons';

const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#0A0F1C;color:#E8EEF6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.mono{font-family:ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace}
.muted{color:#9DAEC4}
.small{font-size:13.5px}
p{margin:0 0 12px}
h1,h2,h3{font-weight:700}
h2{font-size:clamp(26px,3.6vw,36px);letter-spacing:-.8px;margin:0 0 10px;line-height:1.15}
h3{margin:0 0 8px;font-size:17px;letter-spacing:-.2px}
section{scroll-margin-top:76px}
a{color:#9DB8FF}
.hdr{position:sticky;top:0;z-index:30;background:rgba(10,15,28,.9);backdrop-filter:blur(10px);border-bottom:1px solid #1B2540}
.hdr-in{display:flex;align-items:center;gap:12px;padding:10px 0;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.brand-name{font-size:17px;font-weight:700;letter-spacing:-.2px;line-height:1.15}
.brand-tag{font-size:12.5px;color:#9DAEC4;line-height:1.25}
.nav{margin-left:auto;display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.nav a{color:#C6D3E6;text-decoration:none;font-size:14.5px;padding:7px 11px;border-radius:8px}
.nav a:hover{background:#141D33;color:#fff}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid transparent;border-radius:10px;padding:12px 20px;font-size:15.5px;font-weight:600;cursor:pointer;font-family:inherit;text-decoration:none;line-height:1.2}
.btn-primary{background:linear-gradient(135deg,#9DB8FF,#6E8EF7);color:#0A0F1C}
.btn-primary:hover{filter:brightness(1.07)}
.btn-ghost{background:transparent;color:#E8EEF6;border-color:#2A3A5E}
.btn-ghost:hover{border-color:#41547F;background:#121B30}
.btn-pass{background:#123B2C;border:1px solid #2C6E52;color:#7CE8B5}
.btn-pass:hover{background:#164A36}
.btn:disabled{opacity:.45;cursor:not-allowed}
.btn-sm{padding:8px 14px;font-size:14px;border-radius:9px}
.hero{padding:64px 0 52px;background:radial-gradient(1100px 520px at 72% -12%,rgba(110,142,247,.16),transparent 60%)}
.hero-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:44px;align-items:center}
@media(max-width:920px){.hero-grid{grid-template-columns:1fr;gap:30px}}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9DB8FF;border:1px solid #2A3A5E;border-radius:999px;padding:6px 12px}
h1{font-size:clamp(42px,6.5vw,62px);margin:18px 0 12px;letter-spacing:-1.8px;line-height:1.02}
.lede{font-size:19px;line-height:1.5;margin:0 0 12px;max-width:32em}
.lede-sub{font-size:15.5px;margin:0 0 26px;max-width:36em}
.cta-row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.card{background:#101828;border:1px solid #1E2A44;border-radius:16px;padding:18px}
.hc-head{display:flex;align-items:center;gap:8px;font-size:14px;color:#C6D3E6;margin-bottom:12px}
.hc-file{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;background:#0C1424;border:1px solid #1E2A44;border-radius:10px;padding:9px 12px;margin-bottom:12px;font-size:13.5px}
.hc-check{border-left:3px solid #3DDC97;background:rgba(61,220,151,.07);border-radius:0 10px 10px 0;padding:10px 12px;margin-bottom:10px}
.hc-check-top{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:600}
.hc-check-top .chip{margin-left:auto}
.hc-check-sub{font-size:13px;color:#9DAEC4;margin-top:4px}
.hc-note{font-size:14px;color:#9DAEC4;margin-bottom:10px}
.hc-foot{font-size:12.5px;color:#8FA3BD;border-top:1px dashed #1E2A44;padding-top:10px}
.stats{display:flex;gap:12px;flex-wrap:wrap;margin-top:36px}
.stat{flex:1 1 180px;background:#0D1526;border:1px solid #1E2A44;border-radius:12px;padding:14px 16px}
.stat b{display:block;font-size:24px;letter-spacing:-.5px;margin-bottom:2px}
.stat span{font-size:13.5px;color:#9DAEC4}
.section{padding:64px 0;border-top:1px solid #16203A}
.sec-kicker{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#9DB8FF;margin:0 0 10px}
.sec-sub{font-size:16.5px;color:#B9C7DB;max-width:50em;margin:0 0 28px}
.tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}
.tab{display:inline-flex;align-items:center;gap:8px;background:#0D1526;border:1px solid #1E2A44;color:#C6D3E6;border-radius:10px;padding:9px 14px;font-size:14.5px;cursor:pointer;font-family:inherit}
.tab:hover{border-color:#33456B}
.tab-on{background:#152342;border-color:#3D5BA0;color:#fff}
.tab-id{color:#9DB8FF;font-size:13px}
.chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:2.5px 9px;font-size:12px;font-weight:600;letter-spacing:.02em;white-space:nowrap}
.chip-pass{background:rgba(61,220,151,.14);color:#6FE8B0}
.chip-fail{background:rgba(255,122,122,.14);color:#FF9B9B}
.chip-warn{background:rgba(255,194,102,.13);color:#FFCE85}
.chip-agent{background:rgba(157,184,255,.13);color:#B7CBFF}
.pr-head{margin-bottom:18px}
.pr-title-row{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
.pr-title{margin:0;font-size:19px;letter-spacing:-.3px;line-height:1.3}
.pr-meta{margin-top:8px;font-size:13px;color:#8FA3BD}
.pr-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
@media(max-width:960px){.pr-grid{grid-template-columns:1fr}}
.diff-card{padding:0;overflow:hidden}
.diff-head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:11px 14px;border-bottom:1px solid #1E2A44;font-size:13.5px;color:#C6D3E6;background:#0C1424}
.diff{padding:10px 0;font-size:13px;line-height:1.65;font-family:ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace}
.dl{display:flex;gap:2px;padding:1.5px 12px;white-space:pre-wrap;word-break:break-word}
.dl-sign{width:15px;flex:none;color:#8FA3BD}
.dl-add{background:rgba(61,220,151,.09)}
.dl-add .dl-sign{color:#6FE8B0}
.dl-del{background:rgba(255,122,122,.09)}
.dl-del .dl-sign{color:#FF9B9B}
.budget{margin-top:18px}
.budget-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;font-size:14.5px;font-weight:600;margin-bottom:8px}
.meter{height:8px;border-radius:99px;background:#0C1424;border:1px solid #1E2A44;overflow:hidden}
.meter-fill{height:100%;border-radius:99px}
.budget-note{margin:9px 0 0;font-size:14px;color:#9DAEC4}
.run-card{padding:0;overflow:hidden}
.run-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 16px;border-bottom:1px solid #1E2A44;background:#0C1424;flex-wrap:wrap}
.run-title{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px}
.run-sub{font-size:12.5px;color:#8FA3BD;margin-top:2px}
.tasks{max-height:436px;overflow-y:auto;padding:6px 0}
.task{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 16px;border-bottom:1px solid #16203A}
.task:last-child{border-bottom:none}
.task-live{background:#152342}
.task-main{min-width:0;flex:1}
.task-name{font-size:15px;font-weight:600;line-height:1.3}
.task-ver{font-size:12px;color:#8FA3BD;margin-top:2px;word-break:break-word}
.task-res{display:flex;gap:6px;flex:none}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:66px;border-radius:7px;padding:3.5px 8px;font-size:12.5px;font-weight:700}
.pill-pass{background:rgba(61,220,151,.13);color:#6FE8B0}
.pill-fail{background:rgba(255,122,122,.13);color:#FF9B9B}
.pill-wait{background:#0C1424;border:1px dashed #2A3A5E;color:#8FA3BD}
.pill-live{animation:pulse 1s ease-in-out infinite}
@keyframes pulse{50%{opacity:.4}}
.tasks-empty{padding:20px 16px;font-size:15px;color:#9DAEC4}
.verdict{display:flex;gap:12px;align-items:flex-start;border-radius:14px;padding:15px 16px;margin-top:18px;border:1px solid}
.verdict .ic{flex:none;margin-top:2px;display:inline-flex}
.v-pass{border-color:rgba(61,220,151,.45);background:rgba(61,220,151,.07)}
.v-pass .ic{color:#6FE8B0}
.v-fail{border-color:rgba(255,122,122,.45);background:rgba(255,122,122,.07)}
.v-fail .ic{color:#FF9B9B}
.v-warn{border-color:rgba(255,194,102,.45);background:rgba(255,194,102,.06)}
.v-warn .ic{color:#FFCE85}
.v-merged{border-color:#3D5BA0;background:#152342}
.v-merged .ic{color:#9DB8FF}
.verdict strong{font-size:15.5px;line-height:1.35}
.v-score{font-size:14px;margin-top:5px;color:#DCE6F5}
.verdict .small{margin-top:4px}
.merge-row{margin-top:14px}
.buffer{margin-top:18px}
.buf-head{display:flex;gap:12px;align-items:flex-start;margin-bottom:14px}
.buf-head p{margin:0;font-size:15px;color:#9DAEC4;max-width:46em}
.buf-row{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;padding:10px 12px;border:1px solid #1B2540;border-radius:10px;margin-bottom:8px;background:#0D1526}
.buf-pr{color:#9DB8FF;font-size:13px;flex:none}
.buf-title{font-size:15px;font-weight:600;flex:1 1 240px}
.buf-detail{font-size:12.5px;color:#8FA3BD}
.buf-meta{font-size:12.5px;color:#8FA3BD;margin-left:auto}
.buf-new{border-color:rgba(255,155,155,.55)}
@keyframes bufflash{0%{background:rgba(255,122,122,.16)}100%{background:#0D1526}}
.buf-new{animation:bufflash 1.8s ease}
.how-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.how-card p{margin:0;font-size:15px;color:#B9C7DB}
.how-ic{width:38px;height:38px;border-radius:10px;background:#152342;border:1px solid #2A3A5E;display:inline-flex;align-items:center;justify-content:center;color:#9DB8FF;flex:none}
.hist-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:18px;align-items:start}
@media(max-width:940px){.hist-grid{grid-template-columns:1fr}}
.legend{display:flex;gap:18px;flex-wrap:wrap;font-size:13.5px;color:#C6D3E6;margin-bottom:10px}
.sw{display:inline-block;width:18px;height:3px;border-radius:2px;margin-right:6px;vertical-align:middle}
.hist-points{list-style:none;margin:12px 0 0;padding:0}
.hist-points li{display:flex;gap:10px;font-size:15px;color:#B9C7DB;margin-bottom:12px;align-items:flex-start;line-height:1.5}
.hist-points b{color:#E8EEF6}
.hist-points .ic{flex:none;margin-top:3px;display:inline-flex}
.cta-box{background:linear-gradient(135deg,#152342,#0D1526);border:1px solid #2A3A5E;border-radius:20px;padding:44px 30px;text-align:center}
.cta-box .sec-kicker{text-align:center}
.cta-box .sec-sub{margin:0 auto 26px}
.cta-note{font-size:13.5px;color:#8FA3BD;margin:14px 0 0}
footer{border-top:1px solid #16203A;padding:26px 0}
.foot-in{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;font-size:13.5px;color:#8FA3BD}
`;

export default function App() {
  return (
    <>
      <style>{css}</style>
      <header className='hdr'>
        <div className='wrap hdr-in'>
          <div className='brand'>
            <LogoMark size={30} />
            <div>
              <div className='brand-name'>SkillGate</div>
              <div className='brand-tag'>Regression-blocking CI for agent skills</div>
            </div>
          </div>
          <nav className='nav' aria-label='Primary'>
            <a href='#demo'>Gate demo</a>
            <a href='#history'>History</a>
            <a href='#how'>How it works</a>
            <a className='btn btn-primary btn-sm' href='#install' data-cta='install-header'>Install</a>
          </nav>
        </div>
      </header>
      <main>
        <section className='hero'>
          <div className='wrap hero-grid'>
            <div>
              <span className='eyebrow'><IconShield size={13} /> GitHub App · CI for agent skill files</span>
              <h1>SkillGate</h1>
              <p className='lede'>Every edit to your agent skill files must strictly improve a held-out validation score — or the merge is blocked.</p>
              <p className='lede-sub muted'>SkillGate watches AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules, runs each proposed edit on a held-out set of your repo's own recurring tasks under deterministic verifiers, and gates the merge on strict improvement.</p>
              <div className='cta-row'>
                <a className='btn btn-primary' href='#install' data-cta='install-hero'><IconArrow size={16} /> Install SkillGate</a>
                <a className='btn btn-ghost' href='#demo'>See the gate run</a>
              </div>
              <div className='stats'>
                <div className='stat'><b>0</b><span>silent skill regressions reach main</span></div>
                <div className='stat'><b>12</b><span>held-out tasks scored per edit, deterministically</span></div>
                <div className='stat'><b>600</b><span>token cap per edit — the textual learning rate</span></div>
              </div>
            </div>
            <div className='card'>
              <div className='hc-head'><IconBranch size={15} /> PR #482 · acme/payments</div>
              <div className='hc-file'><span className='mono'>AGENTS.md</span><span className='chip chip-agent'>agent edit · 214 tokens</span></div>
              <div className='hc-check'>
                <div className='hc-check-top'><IconShield size={15} /> SkillGate · held-out validation <span className='chip chip-pass'>pass</span></div>
                <div className='hc-check-sub mono'>11/12 tasks · 91.7% (+25.0 pts vs main)</div>
              </div>
              <div className='hc-note'>Required check — the merge stays blocked unless the held-out score strictly improves.</div>
              <div className='hc-foot mono'>verifiers: pytest exit codes · contract tests · rerun ×3 green · trace dumps</div>
            </div>
          </div>
        </section>

        <section id='demo' className='section'>
          <div className='wrap'>
            <p className='sec-kicker'>Interactive prototype</p>
            <h2>The gate, live on three pull requests</h2>
            <p className='sec-sub'>Same repo, same twelve held-out tasks, same deterministic verifiers on every run. Pick a PR, run the validation set, and see the merge decision the check would post.</p>
            <GateDemo />
          </div>
        </section>

        <section id='history' className='section'>
          <div className='wrap'>
            <p className='sec-kicker'>Why the gate matters</p>
            <h2>Skill history becomes an improvement curve</h2>
            <p className='sec-sub'>Held-out score of the same repo's AGENTS.md across eight merges. With SkillGate, rejected edits plateau instead of landing — the curve never goes down.</p>
            <div className='hist-grid'>
              <div className='card'>
                <div className='legend'>
                  <span><span className='sw' style={{ background: '#3DDC97' }}></span>with SkillGate (monotone)</span>
                  <span><span className='sw' style={{ background: '#FF7A7A' }}></span>unprotected self-revision (drift)</span>
                </div>
                <HistoryChart />
              </div>
              <div className='card'>
                <h3>What the gate changes</h3>
                <ul className='hist-points'>
                  <li><span className='ic' style={{ color: '#6FE8B0' }}><IconCheck size={16} /></span><span><b>Rejects plateau, never merge.</b> The two flat steps are edits that failed held-out validation and were parked in the buffer instead.</span></li>
                  <li><span className='ic' style={{ color: '#FF9B9B' }}><IconX size={16} /></span><span><b>Drift is silent today.</b> The same repo without a gate ends eight merges later, 16.7 points below where it started.</span></li>
                  <li><span className='ic' style={{ color: '#9DB8FF' }}><IconShield size={16} /></span><span><b>Monotone by construction.</b> Accept-only-if-better on a held-out score is the rule that separated reliable skill evolution from degradation across all 52 evaluation cells in the SkillOpt paper.</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id='how' className='section'>
          <div className='wrap'>
            <p className='sec-kicker'>How it works</p>
            <h2>A merge gate for the files your agents read</h2>
            <p className='sec-sub'>Skills are versioned, lifecycle-managed artifacts — SkillGate gives them the regression protection code already has.</p>
            <div className='how-grid'>
              <div className='card how-card'>
                <span className='how-ic'><IconBranch size={18} /></span>
                <h3>Installs where skills live</h3>
                <p>A GitHub App watches the surfaces agents actually read — AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules — on every pull request, human- or agent-authored.</p>
              </div>
              <div className='card how-card'>
                <span className='how-ic'><IconFlask size={18} /></span>
                <h3>Scores edits like a training run</h3>
                <p>The proposed skill runs a held-out set of your repo's recurring tasks under deterministic verifiers: exit codes, contract tests, rerun ×3 green, trace dumps. Same tasks, same seed, every time.</p>
              </div>
              <div className='card how-card'>
                <span className='how-ic'><IconShield size={18} /></span>
                <h3>Blocks anything that isn't better</h3>
                <p>Merge only on strict held-out improvement, cap edit size with a textual learning-rate budget, and keep every reject in a reviewable buffer for the next optimization run.</p>
              </div>
            </div>
          </div>
        </section>

        <section id='install' className='section'>
          <div className='wrap'>
            <div className='cta-box'>
              <p className='sec-kicker'>Ship skills like code</p>
              <h2>Make skill regressions blocking.</h2>
              <p className='sec-sub'>Turn your skill files' history from a drift curve into a monotone improvement curve — with the accept-only-if-better rule that beat self-revision in all 52 evaluation cells.</p>
              <button type='button' className='btn btn-primary' data-cta='install-footer'><IconArrow size={16} /> Install the GitHub App</button>
              <p className='cta-note'>Interactive prototype — no real install. Free for private repos in the beta.</p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className='wrap foot-in'>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <LogoMark size={22} /><span style={{ fontWeight: 600, color: '#E8EEF6' }}>SkillGate</span>
          </span>
          <span>Interactive prototype · PRs, tasks and scores are illustrative mock data · no live CI calls</span>
        </div>
      </footer>
    </>
  );
}
