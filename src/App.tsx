import { useEffect, useRef, useState } from 'react';

type DiffLine = { t: 'ctx' | 'del' | 'add'; text: string };
interface Task { name: string; verifier: string; }
interface Pr {
  num: number; title: string; short: string; author: string; source: string;
  file: string; branch: string; diff: DiffLine[]; tokens: number; budget: number;
  base: boolean[]; cand: boolean[];
}

const TASKS: Task[] = [
  { name: 'Triage flaky test → quarantine label', verifier: 'label exact-match' },
  { name: 'Route build failure to owning team', verifier: 'owner exact-match' },
  { name: 'Summarize nightly diff for changelog', verifier: 'JSON schema check' },
  { name: 'Label PRs stale past 30 days', verifier: 'label exact-match' },
  { name: 'Draft release notes from commit log', verifier: 'deterministic rubric' },
  { name: 'Assign severity to incoming bug', verifier: 'enum check' },
  { name: 'Pick regression owner via CODEOWNERS', verifier: 'owner exact-match' },
  { name: 'Escalate blocked deploy to on-call', verifier: 'route exact-match' },
  { name: 'Classify failure: flaky vs real', verifier: 'label exact-match' },
  { name: 'Extract repro steps from issue', verifier: 'field presence check' },
  { name: 'Link bug to deploy commit', verifier: 'commit SHA match' },
  { name: 'Fill triage ticket template', verifier: 'JSON schema check' },
  { name: 'Rank likely root-cause files', verifier: 'top-1 accuracy' },
  { name: 'Tag performance regressions', verifier: 'label exact-match' },
  { name: 'Summarize incident timeline', verifier: 'deterministic rubric' },
  { name: 'Route security report to SecOps', verifier: 'route exact-match' },
  { name: 'Propose rollback commit', verifier: 'commit SHA match' },
  { name: 'Merge duplicate bug reports', verifier: 'cluster ID match' },
  { name: 'Draft status-page update', verifier: 'deterministic rubric' },
  { name: 'Identify flaky-suite owners', verifier: 'owner exact-match' },
  { name: 'Suggest fix category for failure', verifier: 'enum check' },
  { name: 'Verify fix reproduces locally', verifier: 'exit-code check' },
  { name: 'Update deploy dashboard', verifier: 'API call match' },
  { name: 'Notify downstream consumers', verifier: 'route exact-match' },
  { name: 'Close auto-resolved tickets', verifier: 'state exact-match' },
  { name: 'Backfill missing severity labels', verifier: 'enum check' },
  { name: 'Generate postmortem outline', verifier: 'section presence check' },
  { name: 'Archive obsolete runbooks', verifier: 'state exact-match' },
];

const bits = (s: string): boolean[] => s.split('').map((c) => c === '1');

const MAIN_AT_412 = bits('1101101110' + '1111011101' + '10110101');
const AFTER_412 = bits('1101101111' + '1111011101' + '11110101');

const PRS: Pr[] = [
  {
    num: 412,
    title: 'Tighten escalation: require owner match before paging',
    short: 'Tighten escalation rule',
    author: 'jchen',
    source: 'human edit',
    file: 'skills/triage-pr/SKILL.md',
    branch: 'jchen/escalation-owner',
    tokens: 48,
    budget: 120,
    base: MAIN_AT_412,
    cand: AFTER_412,
    diff: [
      { t: 'ctx', text: '## Escalation' },
      { t: 'ctx', text: 'When a main-branch build fails, page the owning team.' },
      { t: 'del', text: 'If the owner is unclear, page the on-call engineer directly.' },
      { t: 'add', text: 'Resolve the owner via CODEOWNERS first. Page on-call only when no owner matches.' },
      { t: 'ctx', text: '' },
      { t: 'ctx', text: '## Flaky tests' },
      { t: 'del', text: 'Mark flaky tests with the `flaky` label and move on.' },
      { t: 'add', text: 'Mark flaky tests `quarantine/flaky`, then open a tracking ticket with the failure signature.' },
    ],
  },
  {
    num: 413,
    title: 'Self-revision: compress runbook for brevity',
    short: 'Compress runbook (agent)',
    author: 'repo-agent v3',
    source: 'agent self-revision',
    file: 'AGENTS.md',
    branch: 'repo-agent/rev-7',
    tokens: 412,
    budget: 120,
    base: MAIN_AT_412,
    cand: bits('1101101010' + '1111010101' + '10110001'),
    diff: [
      { t: 'ctx', text: '# AGENTS.md' },
      { t: 'del', text: '## Triage workflow' },
      { t: 'del', text: 'Follow the steps in order and verify each before continuing. When a build fails, identify the owning service, check recent deploys, then page the owner with a failure summary.' },
      { t: 'add', text: '## Triage' },
      { t: 'add', text: 'Be concise. Use judgment.' },
      { t: 'del', text: '## Escalation rules' },
      { t: 'del', text: 'Escalate to on-call if the failure blocks a release, affects customers, or repeats twice in a week. Include failing test, suspected deploy and owner in the page.' },
      { t: 'add', text: 'Escalate when it seems serious.' },
      { t: 'del', text: '## Flaky tests' },
      { t: 'del', text: 'Mark flaky tests `quarantine/flaky` and open a tracking ticket with the failure signature so owners can tell flakiness from regressions.' },
      { t: 'add', text: 'Skip ticketing for flaky tests.' },
      { t: 'ctx', text: '## Communication' },
      { t: 'ctx', text: 'Keep updates in the incident channel.' },
    ],
  },
  {
    num: 415,
    title: 'Add flaky-suite owner notification step',
    short: 'Notify flaky-suite owners',
    author: 'priya',
    source: 'human edit',
    file: 'skills/triage-pr/SKILL.md',
    branch: 'priya/flaky-owner-notify',
    tokens: 31,
    budget: 120,
    base: AFTER_412,
    cand: bits('1101101111' + '1111011101' + '11111101'),
    diff: [
      { t: 'ctx', text: '## Flaky tests' },
      { t: 'ctx', text: 'Mark flaky tests `quarantine/flaky`, then open a tracking ticket with the failure signature.' },
      { t: 'add', text: 'Notify the flaky-suite owner from CODEOWNERS on the tracking ticket.' },
    ],
  },
];

const BUFFER = [
  { pr: 413, title: 'Compress runbook for brevity', who: 'repo-agent v3 · self-revision', file: 'AGENTS.md', delta: '−10.7 pts', tokens: '412 tokens', when: 'buffered today' },
  { pr: 402, title: 'Rewrite all skill headers for tone', who: 'dmartinez · human edit', file: 'CLAUDE.md', delta: '−6.4 pts', tokens: '268 tokens', when: 'buffered 3 days ago' },
  { pr: 398, title: 'Self-revision pass 7', who: 'repo-agent v3 · self-revision', file: 'AGENTS.md', delta: '−3.6 pts', tokens: '143 tokens', when: 'buffered 6 days ago' },
  { pr: 381, title: 'Remove examples to save tokens', who: 'repo-agent v2 · self-revision', file: 'skills/triage-pr/SKILL.md', delta: '−14.3 pts', tokens: '512 tokens', when: 'buffered 2 weeks ago' },
];

const CURVE_WITH = [57.1, 60.7, 64.3, 64.3, 67.9, 71.4, 71.4, 78.6, 78.6, 78.6, 82.1, 82.1];
const CURVE_WITHOUT = [57.1, 60.7, 53.6, 64.3, 50.0, 57.1, 46.4, 53.6, 42.9, 50.0, 46.4, 39.3];

const CSS = `
:root{--bg:#0b0e14;--surface:#121826;--surface2:#0e1420;--border:#232d40;--border2:#313d55;--text:#e9eef6;--muted:#a6b2c5;--faint:#8b98ad;--brand:#6ea8fe;--brand2:#93bcff;--ok:#57d9a3;--okbg:rgba(87,217,163,.12);--bad:#ff7b72;--badbg:rgba(255,123,114,.12)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
code.mono{background:#1a2233;padding:1px 6px;border-radius:6px;font-size:.88em;color:#bcd7ff}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
#demo,#buffer,#curve,#how{scroll-margin-top:84px}
.site{position:sticky;top:0;z-index:40;background:rgba(11,14,20,.88);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.brandrow{display:flex;align-items:center;gap:12px;min-height:62px}
.brandtext{display:flex;flex-direction:column;gap:1px}
.brandname{font-size:17px;font-weight:750;letter-spacing:.2px}
.tagline{font-size:12.5px;color:var(--muted);line-height:1.35}
.nav{margin-left:auto;display:flex;gap:22px}
.nav a{color:var(--muted);text-decoration:none;font-size:14.5px}
.nav a:hover{color:var(--text)}
@media(max-width:760px){.nav{display:none}}
.hero{padding:64px 0 26px;background:radial-gradient(900px 420px at 75% -12%,rgba(110,168,254,.09),transparent 70%)}
.grid2{display:grid;grid-template-columns:1.12fr .88fr;gap:36px;align-items:center}
@media(max-width:900px){.grid2{grid-template-columns:1fr;gap:28px}}
.eyebrow{display:inline-block;font-size:12.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--brand);background:rgba(110,168,254,.12);border:1px solid rgba(110,168,254,.28);padding:5px 11px;border-radius:999px;margin-bottom:18px}
h1{font-size:clamp(30px,4.6vw,44px);line-height:1.08;margin:0 0 16px;letter-spacing:-.5px}
.lede{font-size:17.5px;color:var(--muted);margin:0 0 24px;max-width:580px}
.ctarow{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px}
.btn{border:none;cursor:pointer;font:inherit;border-radius:10px;padding:12px 20px;min-height:46px;font-weight:650;font-size:15.5px;transition:background .15s ease,transform .06s ease}
.btn:active{transform:translateY(1px)}
.btn.primary{background:var(--brand);color:#071021}
.btn.primary:hover{background:var(--brand2)}
.btn.ghost{background:transparent;color:var(--text);border:1px solid var(--border2)}
.btn.ghost:hover{border-color:var(--brand);color:var(--brand2)}
.stats{display:flex;flex-wrap:wrap;gap:10px}
.stat{font-size:13.5px;color:var(--muted);background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:7px 12px}
.stat b{color:var(--text)}
.card{background:var(--surface);border:1px solid var(--border);border-radius:14px}
.heroCheck{padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
.checkTop{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:4px}
.repo{font-size:14px;font-weight:700}
.prline{font-size:13.5px;color:var(--muted);margin-bottom:14px}
.checkrow{display:flex;align-items:center;gap:9px;font-size:14px;padding:10px 12px;border-radius:9px;background:var(--badbg);color:#ffc2bd;border:1px solid rgba(255,123,114,.3);margin-bottom:14px}
.checkrow .req{margin-left:auto;font-size:12px;color:var(--muted);border:1px solid var(--border);border-radius:999px;padding:2px 8px;background:var(--surface2)}
.kv{display:flex;justify-content:space-between;gap:12px;font-size:14px;padding:8px 2px;border-top:1px dashed var(--border)}
.kv span:first-child{color:var(--muted)}
.kv .bad{color:#ffb0aa}.kv .ok{color:#9fe8c6}
.section{padding:56px 0 6px}
h2{font-size:clamp(23px,3vw,30px);margin:0 0 10px;letter-spacing:-.3px}
.sectionsub{color:var(--muted);font-size:16px;max-width:660px;margin:0 0 24px}
.prCards{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:12px;margin-bottom:18px}
.prCard{display:flex;flex-direction:column;gap:5px;text-align:left;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px;cursor:pointer;color:var(--text);font:inherit}
.prCard:hover{border-color:var(--border2)}
.prCard.sel{border-color:var(--brand);background:rgba(110,168,254,.07);box-shadow:0 0 0 1px var(--brand) inset}
.prNum{font-size:12.5px;font-weight:700;color:var(--brand)}
.prShort{font-size:15.5px;font-weight:650;line-height:1.3}
.prMeta{font-size:12.5px;color:var(--muted)}
.checkPanel{padding:20px}
.panelHead{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:16px}
.fileline{display:flex;align-items:center;gap:7px;font-size:13.5px;color:var(--brand);font-weight:600;flex-wrap:wrap}
.branchname{color:var(--faint);font-weight:400;font-size:12px}
.prtitle{font-size:19px;font-weight:700;margin:6px 0 3px;line-height:1.3}
.meta{font-size:13.5px;color:var(--muted)}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;border-radius:999px;padding:5px 12px;border:1px solid var(--border);white-space:nowrap}
.chip.ok{color:#9fe8c6;background:var(--okbg);border-color:rgba(87,217,163,.35)}
.chip.bad{color:#ffb0aa;background:var(--badbg);border-color:rgba(255,123,114,.35)}
.chip.warn{color:#ffd98a;background:rgba(227,179,65,.12);border-color:rgba(227,179,65,.35)}
.chip.mute{color:var(--muted);background:var(--surface2)}
.chip.run{color:#bcd7ff;background:rgba(110,168,254,.1);border-color:rgba(110,168,254,.35)}
.chip.sm{font-size:12px;padding:3px 9px;font-weight:600}
.dot{width:7px;height:7px;border-radius:50%;background:currentColor;display:inline-block}
.pulse{animation:pulse 1s ease-in-out infinite}
@keyframes pulse{50%{opacity:.3}}
.panelGrid{display:grid;grid-template-columns:1.15fr .85fr;gap:16px;margin-bottom:16px}
@media(max-width:880px){.panelGrid{grid-template-columns:1fr}}
.diffCard{background:var(--surface2);border:1px solid var(--border);border-radius:12px;overflow:hidden}
.diffHead{padding:10px 14px;font-size:13px;color:var(--muted);border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.diff{padding:8px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13.5px}
.dl{display:flex;min-height:23px}
.dl-sign{flex:0 0 34px;text-align:center;color:var(--faint);padding:2px 0}
.dl code{white-space:pre-wrap;overflow-wrap:anywhere;padding:2px 10px 2px 0;flex:1}
.dl.del{background:var(--badbg)}.dl.del .dl-sign{color:var(--bad)}.dl.del code{color:#ffb9b4}
.dl.add{background:var(--okbg)}.dl.add .dl-sign{color:var(--ok)}.dl.add code{color:#a9ecc9}
.dl.ctx code{color:var(--muted)}
.sideCol{display:flex;flex-direction:column;gap:14px}
.sideCard{background:var(--surface2);border:1px solid var(--border);border-radius:12px;padding:14px}
.miniTitle{font-size:12.5px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:var(--muted);margin-bottom:10px}
.meter{height:9px;border-radius:999px;background:#1a2233;overflow:hidden;margin-bottom:8px}
.meter .fill{height:100%;border-radius:999px}
.meterNote{font-size:13.5px;color:var(--muted)}
.meterNote b{color:var(--text)}
.meterNote .bad{color:#ffb0aa}.meterNote .ok{color:#9fe8c6}
.scoreBar{margin-bottom:12px}
.sbTop{display:flex;justify-content:space-between;gap:10px;font-size:13.5px;margin-bottom:6px}
.sbTop span{color:var(--muted)}
.sbTop strong{color:var(--text)}
.track{height:9px;border-radius:999px;background:#1a2233;overflow:hidden}
.track .fill{height:100%;border-radius:999px;transition:width .25s ease}
.deltaLine{font-size:14.5px;font-weight:650}
.deltaLine.ok{color:#9fe8c6}.deltaLine.bad{color:#ffb0aa}
.runRow{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:2px 0 12px}
.runningBox{display:flex;align-items:center;gap:10px;font-size:14.5px;color:#bcd7ff;font-weight:600;min-height:46px}
.spinner{width:15px;height:15px;border-radius:50%;border:2px solid var(--brand);border-top-color:transparent;animation:spin .7s linear infinite;flex:0 0 auto}
@keyframes spin{to{transform:rotate(360deg)}}
.toggle{display:inline-flex;align-items:center;gap:9px;font-size:14px;color:var(--muted);cursor:pointer;margin-left:auto}
.toggle input{accent-color:var(--brand);width:16px;height:16px;cursor:pointer}
@media(max-width:700px){.toggle{margin-left:0}}
.runTrack{height:4px;border-radius:999px;background:#1a2233;overflow:hidden;margin-bottom:14px}
.runTrack div{height:100%;background:var(--brand);transition:width .12s linear}
.taskList{border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--surface2)}
.taskRow{display:grid;grid-template-columns:34px 1fr 56px 64px;gap:8px;align-items:center;padding:7px 12px;border-top:1px solid #1b2334;font-size:15px}
.taskHead{font-size:11.5px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;color:var(--faint);background:var(--surface);border-top:none}
.taskHead .c{text-align:center}
.tidx{color:var(--faint);font-size:12.5px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.tname{display:flex;flex-direction:column;gap:1px;min-width:0}
.tname em{font-style:normal;font-size:12px;color:var(--faint)}
.cell{display:flex;justify-content:center;align-items:center;height:22px}
.cell.ok{color:var(--ok)}.cell.bad{color:var(--bad)}.cell.mute{color:#46536b}
.taskRow.pending{opacity:.5}
.taskRow.flipUp{background:rgba(87,217,163,.07)}
.taskRow.flipDown{background:rgba(255,123,114,.09)}
@media(max-width:430px){.taskRow{grid-template-columns:24px 1fr 40px 40px;padding:7px 8px;gap:6px}.tname em{display:none}.dl-sign{flex:0 0 26px}}
.verdict{border-radius:12px;padding:16px 18px;margin-top:16px;border:1px solid}
.verdict.ok{background:var(--okbg);border-color:rgba(87,217,163,.4)}
.verdict.bad{background:var(--badbg);border-color:rgba(255,123,114,.4)}
.verdict.warn{background:rgba(227,179,65,.1);border-color:rgba(227,179,65,.4)}
.vHead{display:flex;align-items:center;gap:10px;font-size:17px;margin-bottom:8px}
.verdict.ok .vHead{color:#aef0d0}.verdict.bad .vHead{color:#ffb9b4}.verdict.warn .vHead{color:#ffdf9e}
.vList{margin:0;padding-left:20px;font-size:14.5px;line-height:1.6;color:var(--text)}
.vList li{margin-bottom:3px}
.demoNote{font-size:13.5px;color:var(--faint);margin-top:14px}
.bufferList{display:flex;flex-direction:column;gap:10px}
.bufferRow{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:13px 16px}
.bLeft{flex:1 1 300px;min-width:0}
.bMain{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
.bPr{color:var(--brand);font-weight:700;font-size:14px}
.bTitle{font-weight:650;font-size:15.5px}
.bSub{font-size:13px;color:var(--muted);margin-top:2px}
.bChips{display:flex;gap:8px;flex-wrap:wrap}
.chartCard{padding:18px 14px 8px}
.chart{width:100%;height:auto;display:block}
.chart .grid{stroke:#1c2437;stroke-width:1}
.chart .tick{fill:#8b98ad;font-size:12px}
.chart .lineOk{fill:none;stroke:var(--ok);stroke-width:2.6;stroke-linejoin:round}
.chart .lineBad{fill:none;stroke:var(--bad);stroke-width:2.2}
.chart .dotOk{fill:#0b0e14;stroke:var(--ok);stroke-width:2}
.chart .dotBad{fill:#0b0e14;stroke:var(--bad);stroke-width:2}
.chart .endOk{fill:var(--ok);font-size:13px;font-weight:700}
.chart .endBad{fill:var(--bad);font-size:13px;font-weight:700}
.legend{display:flex;flex-wrap:wrap;gap:8px 22px;justify-content:center;padding:10px 0;font-size:13.5px;color:var(--muted)}
.lg{display:inline-flex;align-items:center;gap:8px}
.sw{width:18px;height:4px;border-radius:2px;display:inline-block}
.sw.ok{background:var(--ok)}.sw.bad{background:var(--bad)}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.step{padding:20px}
.stepnum{width:30px;height:30px;border-radius:9px;background:rgba(110,168,254,.14);color:var(--brand);font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px;margin-bottom:12px;border:1px solid rgba(110,168,254,.3)}
.step h3{font-size:17px;margin:0 0 8px}
.step p{margin:0;color:var(--muted);font-size:14.5px}
.foot{margin-top:64px;border-top:1px solid var(--border);background:var(--surface2)}
.footrow{display:flex;flex-wrap:wrap;align-items:center;gap:16px;padding:26px 0}
.footmsg{display:flex;align-items:center;gap:10px;font-size:15px;color:var(--muted);flex:1 1 320px}
.footnote{padding:0 0 22px;font-size:13px;color:var(--faint)}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#182238;border:1px solid var(--border2);color:var(--text);padding:12px 18px;border-radius:12px;font-size:14.5px;box-shadow:0 12px 40px rgba(0,0,0,.5);z-index:60;max-width:min(92vw,520px);text-align:center}
`;

function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' aria-hidden='true' focusable='false'>
      <path d='M3.2 8.6 6.4 11.8 12.8 4.6' fill='none' stroke='currentColor' strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' aria-hidden='true' focusable='false'>
      <path d='M4.3 4.3 11.7 11.7M11.7 4.3 4.3 11.7' fill='none' stroke='currentColor' strokeWidth='2.1' strokeLinecap='round' />
    </svg>
  );
}

function BranchIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 16 16' aria-hidden='true' focusable='false'>
      <circle cx='4' cy='3.4' r='1.8' fill='currentColor' />
      <circle cx='4' cy='12.6' r='1.8' fill='currentColor' />
      <circle cx='12' cy='5.4' r='1.8' fill='currentColor' />
      <path d='M4 5.2v5.6M12 7.2c0 2.3-1.7 3.5-3.8 3.7H5.8' fill='none' stroke='currentColor' strokeWidth='1.6' />
    </svg>
  );
}

function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' role='img' aria-label='SkillGate logo'>
      <rect x='1.5' y='1.5' width='29' height='29' rx='8' fill='#141b2b' stroke='#6ea8fe' strokeWidth='1.6' />
      <path d='M16 5.5 24.5 8.8v6.6c0 5.2-3.6 8.9-8.5 10.6-4.9-1.7-8.5-5.4-8.5-10.6V8.8Z' fill='#6ea8fe' fillOpacity='0.16' stroke='#6ea8fe' strokeWidth='1.7' />
      <path d='M11.8 16.4l2.9 2.9 5.6-6' fill='none' stroke='#7ee2b8' strokeWidth='2.3' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function ScoreBar({ label, value, total, tone }: { label: string; value: number; total: number; tone: 'base' | 'ok' | 'bad' | 'run' }) {
  const color = tone === 'ok' ? '#57d9a3' : tone === 'bad' ? '#ff7b72' : tone === 'run' ? '#6ea8fe' : '#8fa3c4';
  return (
    <div className='scoreBar'>
      <div className='sbTop'>
        <span>{label}</span>
        <strong>{value}/{total} · {((value / total) * 100).toFixed(1)}%</strong>
      </div>
      <div className='track'>
        <div className='fill' style={{ width: `${(value / total) * 100}%`, background: color }} />
      </div>
    </div>
  );
}

function StatusChip({ phase, allowed, noGate }: { phase: 'idle' | 'running' | 'done'; allowed: boolean; noGate: boolean }) {
  if (phase === 'idle') return <span className='chip mute'><span className='dot' />Queued</span>;
  if (phase === 'running') return <span className='chip run'><span className='dot pulse' />Validating</span>;
  if (noGate) return <span className='chip warn'>merged silently</span>;
  if (allowed) return <span className='chip ok'><CheckIcon size={13} /> merge allowed</span>;
  return <span className='chip bad'><XIcon size={13} /> merge blocked</span>;
}

function CurveChart() {
  const L = 46, R = 612, T = 26, B = 236;
  const xs = (i: number) => L + (i * (R - L)) / 11;
  const ys = (s: number) => B - ((s - 35) * (B - T)) / 55;
  const pts = (a: number[]) => a.map((s, i) => `${xs(i)},${ys(s)}`).join(' ');
  const grid = [40, 50, 60, 70, 80, 90];
  return (
    <svg viewBox='0 0 660 280' className='chart' role='img' aria-label='Held-out skill score across 12 merges on main. With SkillGate the score rises monotonically from 57.1 percent to 82.1 percent. Without a gate it drifts down to 39.3 percent.'>
      {grid.map((g) => (
        <g key={g}>
          <line x1={L} x2={R} y1={ys(g)} y2={ys(g)} className='grid' />
          <text x={L - 8} y={ys(g) + 4} className='tick' textAnchor='end'>{g}</text>
        </g>
      ))}
      {[0, 5, 11].map((i) => (
        <text key={i} x={xs(i)} y={B + 22} className='tick' textAnchor='middle'>merge {i + 1}</text>
      ))}
      <polyline points={pts(CURVE_WITHOUT)} className='lineBad' />
      <polyline points={pts(CURVE_WITH)} className='lineOk' />
      {CURVE_WITHOUT.map((s, i) => (<circle key={'n' + i} cx={xs(i)} cy={ys(s)} r='3' className='dotBad' />))}
      {CURVE_WITH.map((s, i) => (<circle key={'g' + i} cx={xs(i)} cy={ys(s)} r='3' className='dotOk' />))}
      <text x={R - 6} y={ys(82.1) - 12} className='endOk' textAnchor='end'>82.1%</text>
      <text x={R - 6} y={ys(39.3) - 12} className='endBad' textAnchor='end'>39.3%</text>
    </svg>
  );
}

export default function App() {
  const [prIdx, setPrIdx] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [revealed, setRevealed] = useState(0);
  const [noGate, setNoGate] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const demoRef = useRef<HTMLElement | null>(null);

  const pr = PRS[prIdx];
  const total = TASKS.length;
  const basePass = pr.base.filter(Boolean).length;
  const candPass = pr.cand.filter(Boolean).length;
  const livePass = pr.cand.slice(0, revealed).filter(Boolean).length;
  const pct = (n: number) => `${((n / total) * 100).toFixed(1)}%`;
  const deltaTasks = candPass - basePass;
  const deltaPts = Math.abs((deltaTasks / total) * 100).toFixed(1);
  const sign = deltaTasks > 0 ? '+' : deltaTasks < 0 ? '−' : '±';
  const improves = deltaTasks > 0;
  const withinBudget = pr.tokens <= pr.budget;
  const allowed = improves && withinBudget;

  useEffect(() => {
    if (phase !== 'running') return;
    if (revealed >= total) {
      const t = window.setTimeout(() => setPhase('done'), 420);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setRevealed((r) => r + 1), 62);
    return () => window.clearTimeout(t);
  }, [phase, revealed, total]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const selectPr = (i: number) => {
    setPrIdx(i);
    setPhase('idle');
    setRevealed(0);
  };

  const startRun = () => {
    setRevealed(0);
    setPhase('running');
  };

  const scrollToDemo = () => {
    window.setTimeout(() => demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const onInstall = () => {
    setToast('Prototype — this is where the GitHub App install flow would start. Try the live check below.');
    scrollToDemo();
  };

  const onWatchBlocked = () => {
    setPrIdx(1);
    setRevealed(0);
    setPhase('running');
    scrollToDemo();
  };

  const reasons: string[] = [];
  if (noGate) {
    reasons.push(
      deltaTasks < 0
        ? `No check runs on skill edits here — this PR merges silently and the ${sign}${deltaPts} pt regression ships to every agent run.`
        : 'No check runs on skill edits here — even a good edit merges with no evidence that it helped.'
    );
    reasons.push('The regression is silent: it surfaces weeks later as “the agent got worse at triage”, with no bisectable cause.');
  } else {
    reasons.push(`Held-out score: ${pct(basePass)} on main → ${pct(candPass)} with this edit (${sign}${Math.abs(deltaTasks)} tasks, ${sign}${deltaPts} pts).`);
    reasons.push(`Textual learning-rate budget: ${pr.tokens}/${pr.budget} changed tokens — ${withinBudget ? 'within budget' : 'exceeded'}.`);
    if (!improves) reasons.push('Acceptance rule: an edit merges only if the held-out score strictly improves over main.');
    if (!withinBudget) reasons.push('Oversized edits are blocked outright — self-revision must take small, bounded steps.');
    if (allowed) reasons.push('Main stays monotone: the skill file’s history can only move up.');
  }

  return (
    <>
      <style>{CSS}</style>

      <header className='site'>
        <div className='wrap brandrow'>
          <Logo />
          <div className='brandtext'>
            <div className='brandname'>SkillGate</div>
            <div className='tagline'>Regression-blocking CI for agent skill edits</div>
          </div>
          <nav className='nav' aria-label='Sections'>
            <a href='#demo'>Live check</a>
            <a href='#buffer'>Buffer</a>
            <a href='#curve'>History</a>
            <a href='#how'>How it works</a>
          </nav>
        </div>
      </header>

      <section className='hero'>
        <div className='wrap grid2'>
          <div>
            <span className='eyebrow'>GitHub App · CI for agent skills</span>
            <h1>Skill edits that regress your agent now fail the build.</h1>
            <p className='lede'>SkillGate installs a required CI check that scores every proposed edit to AGENTS.md, CLAUDE.md and SKILL.md packages on your repo’s own held-out tasks — merges are allowed only when the held-out score strictly improves.</p>
            <div className='ctarow'>
              <button className='btn primary' data-cta='install-github-app' onClick={onInstall}>Install the GitHub App</button>
              <button className='btn ghost' onClick={onWatchBlocked}>Watch a regression get blocked</button>
            </div>
            <div className='stats'>
              <span className='stat'><b>28</b> held-out tasks from your own repo</span>
              <span className='stat'><b>0</b> silent skill regressions</span>
              <span className='stat'><b>Monotone</b> skill history on main</span>
            </div>
          </div>
          <div className='card heroCheck' aria-label='Example SkillGate check on a pull request'>
            <div className='checkTop'>
              <span className='repo'>acme/agent-skills</span>
              <span className='chip bad sm'><XIcon size={13} /> blocked</span>
            </div>
            <div className='prline'>PR #413 · “Self-revision: compress runbook for brevity” · repo-agent v3</div>
            <div className='checkrow'>
              <XIcon size={15} />
              <span className='mono'>SkillGate / held-out validation</span>
              <span className='req'>required</span>
            </div>
            <div className='kv'><span>Held-out score</span><span className='bad'>71.4% → 60.7%</span></div>
            <div className='kv'><span>Tasks passed</span><span className='bad'>20/28 → 17/28</span></div>
            <div className='kv'><span>Learning-rate budget</span><span className='bad'>412 / 120 tokens</span></div>
            <div className='kv'><span>Decision</span><span className='ok'>Merge blocked · edit buffered</span></div>
          </div>
        </div>
      </section>

      <main>
        <section id='demo' className='wrap section' ref={demoRef}>
          <h2>The gate, live</h2>
          <p className='sectionsub'>Three real-shaped pull requests against <code className='mono'>acme/agent-skills</code>. Pick one, run the held-out validation set, and read the merge decision exactly the way CI would.</p>

          <div className='prCards'>
            {PRS.map((p, i) => (
              <button key={p.num} className={i === prIdx ? 'prCard sel' : 'prCard'} aria-pressed={i === prIdx} onClick={() => selectPr(i)}>
                <span className='prNum'>PR #{p.num} · {p.file}</span>
                <span className='prShort'>{p.short}</span>
                <span className='prMeta'>{p.author} · {p.source}</span>
              </button>
            ))}
          </div>

          <div className='card checkPanel'>
            <div className='panelHead'>
              <div>
                <div className='fileline'><BranchIcon /> {pr.file} <span className='mono branchname'>({pr.branch})</span></div>
                <div className='prtitle'>PR #{pr.num} — {pr.title}</div>
                <div className='meta'>opened by {pr.author} · {pr.source}</div>
              </div>
              <StatusChip phase={phase} allowed={allowed} noGate={noGate} />
            </div>

            <div className='panelGrid'>
              <div className='diffCard'>
                <div className='diffHead'>
                  <span>Proposed edit (bounded add / delete / replace)</span>
                  <span>{pr.tokens} changed tokens</span>
                </div>
                <div className='diff'>
                  {pr.diff.map((l, i) => (
                    <div key={i} className={'dl ' + l.t}>
                      <span className='dl-sign'>{l.t === 'del' ? '−' : l.t === 'add' ? '+' : ''}</span>
                      <code>{l.text}</code>
                    </div>
                  ))}
                </div>
              </div>
              <div className='sideCol'>
                <div className='sideCard'>
                  <div className='miniTitle'>Textual learning-rate budget</div>
                  <div className='meter'>
                    <div className='fill' style={{ width: Math.min(100, (pr.tokens / pr.budget) * 100) + '%', background: withinBudget ? '#57d9a3' : '#ff7b72' }} />
                  </div>
                  <div className='meterNote'>
                    <b>{pr.tokens}</b> / {pr.budget} changed tokens — {withinBudget ? <span className='ok'>within budget</span> : <span className='bad'>budget exceeded</span>}
                  </div>
                </div>
                <div className='sideCard'>
                  <div className='miniTitle'>Held-out score · 28 tasks</div>
                  <ScoreBar label='main (current skill)' value={basePass} total={total} tone='base' />
                  <ScoreBar
                    label={phase === 'done' ? 'this PR (edited skill)' : phase === 'running' ? `this PR · ${revealed}/${total} checked` : 'this PR · not run yet'}
                    value={phase === 'done' ? candPass : livePass}
                    total={total}
                    tone={phase === 'done' ? (improves ? 'ok' : 'bad') : phase === 'running' ? 'run' : 'base'}
                  />
                  {phase === 'done' && (
                    <div className={'deltaLine ' + (improves ? 'ok' : 'bad')}>{sign}{Math.abs(deltaTasks)} tasks · {sign}{deltaPts} pts vs main</div>
                  )}
                </div>
              </div>
            </div>

            <div className='runRow'>
              {phase !== 'running' ? (
                <button className='btn primary' onClick={startRun}>
                  {phase === 'idle' ? 'Run held-out validation · 28 tasks' : 'Re-run validation set'}
                </button>
              ) : (
                <div className='runningBox' role='status'>
                  <span className='spinner' aria-hidden='true' />
                  Validating task {Math.min(revealed + 1, total)} / {total} under deterministic verifiers…
                </div>
              )}
              <label className='toggle'>
                <input type='checkbox' checked={noGate} onChange={(e) => setNoGate(e.target.checked)} />
                <span>Simulate this repo without SkillGate</span>
              </label>
            </div>
            <div className='runTrack' aria-hidden='true'>
              <div style={{ width: (revealed / total) * 100 + '%' }} />
            </div>

            <div className='taskList'>
              <div className='taskRow taskHead'>
                <span />
                <span>Held-out task · deterministic verifier</span>
                <span className='c'>main</span>
                <span className='c'>this PR</span>
              </div>
              {TASKS.map((t, i) => {
                const shown = phase === 'done' || i < revealed;
                const flipped = shown && pr.cand[i] !== pr.base[i];
                const cls = 'taskRow ' + (shown ? 'shown' : 'pending') + (flipped ? (pr.cand[i] ? ' flipUp' : ' flipDown') : '');
                return (
                  <div key={i} className={cls}>
                    <span className='tidx'>{String(i + 1).padStart(2, '0')}</span>
                    <span className='tname'>{t.name}<em>{t.verifier}</em></span>
                    <span className={'cell ' + (pr.base[i] ? 'ok' : 'bad')}>{pr.base[i] ? <CheckIcon /> : <XIcon />}</span>
                    <span className={'cell ' + (shown ? (pr.cand[i] ? 'ok' : 'bad') : 'mute')}>
                      {shown ? (pr.cand[i] ? <CheckIcon /> : <XIcon />) : <span aria-hidden='true'>–</span>}
                    </span>
                  </div>
                );
              })}
            </div>

            {phase === 'done' && (
              <div className={'verdict ' + (noGate ? 'warn' : allowed ? 'ok' : 'bad')} role='status'>
                <div className='vHead'>
                  {noGate ? <XIcon size={20} /> : allowed ? <CheckIcon size={20} /> : <XIcon size={20} />}
                  <strong>{noGate ? 'Without SkillGate: merged silently' : allowed ? 'Merge allowed — held-out score strictly improved' : 'Merge blocked — edit sent to the rejected buffer'}</strong>
                </div>
                <ul className='vList'>
                  {reasons.map((r, i) => (<li key={i}>{r}</li>))}
                </ul>
              </div>
            )}
          </div>
          <p className='demoNote'>Every task is scored by a deterministic verifier — exact-match, schema, enum or exit-code — so the same edit always gets the same score, run after run.</p>
        </section>

        <section id='buffer' className='wrap section'>
          <h2>The rejected-edit buffer</h2>
          <p className='sectionsub'>Blocked edits are not discarded. They are kept, scored and searchable — reviewers see what was tried, and future optimization runs search around failures instead of retrying them.</p>
          <div className='bufferList'>
            {BUFFER.map((b) => (
              <div key={b.pr} className='bufferRow'>
                <div className='bLeft'>
                  <div className='bMain'>
                    <span className='bPr'>#{b.pr}</span>
                    <span className='bTitle'>{b.title}</span>
                  </div>
                  <div className='bSub'>{b.who} · {b.file}</div>
                </div>
                <div className='bChips'>
                  <span className='chip bad sm'>Δ {b.delta}</span>
                  <span className='chip mute sm'>{b.tokens}</span>
                  <span className='chip mute sm'>{b.when}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id='curve' className='wrap section'>
          <h2>From drift curve to improvement curve</h2>
          <p className='sectionsub'>Held-out score of <code className='mono'>skills/triage-pr/SKILL.md</code> across 12 merges on main. With SkillGate, rejected edits never land — flat segments are retries that were blocked, so history only moves up.</p>
          <div className='card chartCard'>
            <CurveChart />
            <div className='legend'>
              <span className='lg'><span className='sw ok' /> with SkillGate (blocked edits never land)</span>
              <span className='lg'><span className='sw bad' /> no gate (every edit merges)</span>
            </div>
          </div>
        </section>

        <section id='how' className='wrap section'>
          <h2>How the gate works</h2>
          <div className='steps'>
            <div className='card step'>
              <div className='stepnum'>1</div>
              <h3>Index your repo’s recurring tasks</h3>
              <p>SkillGate assembles a held-out validation set from the tasks your agent already runs — triage, labeling, routing, summarization — each pinned to a deterministic verifier: exact-match, schema, enum or exit-code.</p>
            </div>
            <div className='card step'>
              <div className='stepnum'>2</div>
              <h3>Score every edit like a training run</h3>
              <p>Each PR to AGENTS.md, CLAUDE.md, a SKILL.md package or .cursor/rules runs the edited skill on the held-out set. Edits are bounded add/delete/replace diffs, capped by a per-PR textual learning-rate budget.</p>
            </div>
            <div className='card step'>
              <div className='stepnum'>3</div>
              <h3>Merge only strict improvements</h3>
              <p>The acceptance rule: an edit lands only if the held-out score strictly beats main. Everything else fails the required check and lands in the rejected-edit buffer, searchable by reviewers and optimization runs.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className='foot'>
        <div className='wrap footrow'>
          <div className='footmsg'>
            <Logo size={26} />
            <span>SkillGate — turn a skill file’s history from a drift curve into a monotone improvement curve.</span>
          </div>
          <button className='btn primary' data-cta='install-github-app-footer' onClick={onInstall}>Install the GitHub App</button>
        </div>
        <div className='wrap footnote'>Interactive prototype · acme/agent-skills is a simulated repo with a 28-task held-out set · supports AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules</div>
      </footer>

      {toast && <div className='toast' role='status'>{toast}</div>}
    </>
  );
}
