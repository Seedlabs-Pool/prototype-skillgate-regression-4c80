import React, { useEffect, useState } from "react";

/* ================= icons (inline SVG, no emoji) ================= */

type IconP = { size?: number };

const IconLogo = ({ size = 26 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2.5l7.5 3v5.3c0 4.8-3.2 9-7.5 10.4-4.3-1.4-7.5-5.6-7.5-10.4V5.5l7.5-3z" stroke="#8b7cf8" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M8.6 12l2.4 2.4 4.6-4.8" stroke="#43d17c" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconCheck = ({ size = 14 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4.5 12.8l5 5L19.5 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconX = ({ size = 14 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const IconPlay = ({ size = 13 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13c.8-.5.8-1.6 0-2.1L8.8 3.8C8 3.3 7 3.9 7 4.8z" />
  </svg>
);

const IconBranch = ({ size = 15 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="6" cy="5" r="2.4" stroke="currentColor" strokeWidth="2" />
    <circle cx="6" cy="19" r="2.4" stroke="currentColor" strokeWidth="2" />
    <circle cx="18" cy="8" r="2.4" stroke="currentColor" strokeWidth="2" />
    <path d="M6 7.5v9M18 10.5c0 3.5-3 4.5-6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconShield = ({ size = 15 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3l7 2.8v5.4c0 4.5-3 8.4-7 9.8-4-1.4-7-5.3-7-9.8V5.8L12 3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M8.8 12l2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconFlask = ({ size = 15 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9 3h6M10 3v5.2L4.9 17.5A2 2 0 0 0 6.6 20.5h10.8a2 2 0 0 0 1.7-3L14 8.2V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.5 14.5h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconArchive = ({ size = 15 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="4" width="17" height="5" rx="1.5" stroke="currentColor" strokeWidth="2" />
    <path d="M5.5 9v9.5A1.5 1.5 0 0 0 7 20h10a1.5 1.5 0 0 0 1.5-1.5V9M10 13.5h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconPlug = ({ size = 15 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8zM12 16.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconArrow = ({ size = 15 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconClock = ({ size = 13 }: IconP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ================= mock data ================= */

type TaskRow = { name: string; verifier: string; base: boolean; cand: boolean };
type DiffLine = { kind: "ctx" | "del" | "add"; text: string };
type PR = {
  number: number;
  title: string;
  kind: "human" | "agent";
  file: string;
  changedTokens: number;
  budget: number;
  ops: { add: number; del: number; rep: number };
  diff: DiffLine[];
  diffNote?: string;
  tasks: TaskRow[];
};

const TASKS: Array<[string, string]> = [
  ["Route new issue to owning team", "owner-label exact match"],
  ["Label flaky-test failures", "label set equality"],
  ["Assign severity to crash reports", "severity enum check"],
  ["Summarize nightly build diff", "facts JSON schema"],
  ["Detect revert-needed commits", "boolean ground truth"],
  ["Draft release notes from commits", "required-sections check"],
  ["Find duplicate open issues", "pair-set match"],
  ["Escalate PRs stalled over 14 days", "escalated set match"],
  ["Map stack trace to owning service", "service id match"],
  ["Tag docs-only PRs", "label exact match"],
  ["Propose reviewer for Go changes", "CODEOWNERS membership"],
  ["Quarantine flaky suite entries", "quarantine list match"],
  ["Classify customer-reported bugs", "category enum check"],
  ["Extract repro steps from ticket", "step-count rubric"],
  ["Link incident to related PRs", "link set match"],
  ["Flag breaking API migrations", "boolean ground truth"],
  ["Summarize perf regression report", "delta within epsilon"],
  ["Route security advisories to on-call", "routing decision match"],
  ["Find missing changelog entries", "entry set match"],
  ["Suggest rollback commit", "commit SHA match"],
  ["Detect circular imports", "import graph check"],
  ["Write test plan for hotfix", "plan schema check"],
  ["Rank backlog duplicates", "priority order match"],
  ["Flag force-push on protected branch", "boolean ground truth"],
  ["Match error code to runbook", "runbook id match"],
  ["Draft status-page update", "word F1 ≥ 0.8"],
  ["Audit deprecation notices", "file set match"],
  ["Close stale bot PRs", "closed set match"],
];

const mk = (baseFails: number[], candFails: number[]): TaskRow[] => {
  const b = new Set(baseFails);
  const c = new Set(candFails);
  return TASKS.map(([name, verifier], i) => ({ name, verifier, base: !b.has(i), cand: !c.has(i) }));
};

const F6 = [17, 25, 8, 20, 4, 15];
const F8 = [...F6, 1, 11];
const F10 = [...F6, 1, 11, 0, 6];
const F5 = [25, 8, 20, 4, 15];

const PRS: PR[] = [
  {
    number: 412,
    title: "Tighten flaky-test escalation rule",
    kind: "human",
    file: "skills/triage-pr/SKILL.md",
    changedTokens: 64,
    budget: 120,
    ops: { add: 2, del: 1, rep: 0 },
    diff: [
      { kind: "ctx", text: "## Escalation rules" },
      { kind: "ctx", text: "When a build fails, assign the PR to the owning service team." },
      { kind: "del", text: "If the failure is unclear, ask the author for more details." },
      { kind: "add", text: "If the failure is unclear, check the last green build first. If the" },
      { kind: "add", text: "same test failed there, mark the suite `flaky` and skip re-review." },
      { kind: "add", text: "Ask the author only when the failing test passed in the last green build." },
      { kind: "ctx", text: "## Labels" },
    ],
    tasks: mk(F8, F6),
  },
  {
    number: 413,
    title: "Self-revision #7: compress runbook",
    kind: "agent",
    file: "AGENTS.md",
    changedTokens: 412,
    budget: 120,
    ops: { add: 9, del: 12, rep: 6 },
    diff: [
      { kind: "ctx", text: "# AGENTS.md — repo operating rules" },
      { kind: "del", text: "## Escalation: route build failures to the owning service team via" },
      { kind: "del", text: "`docs/owners.yaml`. Always include the failing job id." },
      { kind: "add", text: "## Escalation: handle build failures directly. Read the logs," },
      { kind: "add", text: "decide the cause yourself, and reply to the author without routing." },
      { kind: "del", text: "## Flaky tests: check the last green build before re-review." },
      { kind: "add", text: "## Flaky tests: retry once, then proceed." },
      { kind: "ctx", text: "## Labels: apply the repo label taxonomy as-is." },
    ],
    diffNote: "+ 27 more changed lines — 412 changed tokens in total",
    tasks: mk(F6, F10),
  },
  {
    number: 415,
    title: "Add CVSS threshold to security routing",
    kind: "human",
    file: "skills/triage-pr/SKILL.md",
    changedTokens: 38,
    budget: 120,
    ops: { add: 1, del: 0, rep: 0 },
    diff: [
      { kind: "ctx", text: "## Routing" },
      { kind: "ctx", text: "Route security advisories to the on-call rotation." },
      { kind: "add", text: "Use `#sec-oncall` for anything CVSS ≥ 7; page only for S1." },
      { kind: "ctx", text: "## Labels" },
    ],
    tasks: mk(F6, F5),
  },
];

const BUFFER = [
  { pr: 401, edit: "One-pass rewrite of the triage runbook", delta: -9.5, tokens: 1204, reason: "learning-rate budget exceeded (1204 > 120)" },
  { pr: 403, edit: "Self-revision #6: drop owner routing tables", delta: -11.2, tokens: 388, reason: "held-out regression (4 tasks broken)" },
  { pr: 406, edit: "Replace worked examples with generic advice", delta: -6.8, tokens: 96, reason: "held-out regression (5 tasks broken)" },
  { pr: 409, edit: "Loosen flaky detection to any retry", delta: -3.2, tokens: 44, reason: "held-out regression (2 tasks broken)" },
  { pr: 411, edit: "Reorder sections for readability", delta: 0.0, tokens: 210, reason: "no strict improvement (tie at 71.4%)" },
];

const EXPORT_JSON = `{"repo": "acme/agent-skills",
  "skill": "skills/triage-pr/SKILL.md",
  "rejected_edits": [
    { "pr": 403, "delta_heldout": -0.112, "changed_tokens": 388,
      "ops": { "add": 8, "delete": 11, "replace": 5 },
      "verdict": "heldout_regression" },
    { "pr": 411, "delta_heldout": 0.0, "changed_tokens": 210,
      "ops": { "add": 4, "delete": 4, "replace": 2 },
      "verdict": "no_strict_improvement" }
  ],
  "replay_as": "negative_examples"}`;

const STEPS = [
  {
    icon: IconPlug,
    title: "Install the GitHub App",
    body: "SkillGate watches the files agents actually read: AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules.",
  },
  {
    icon: IconFlask,
    title: "Score the edit, not the vibes",
    body: "Each PR runs the edited skill on a held-out set of your repo's recurring tasks under deterministic verifiers — same tasks, same graders, every run.",
  },
  {
    icon: IconShield,
    title: "Gate on strict improvement",
    body: "Merge is allowed only when the held-out score strictly rises and the edit stays inside its per-PR textual learning-rate budget.",
  },
  {
    icon: IconArchive,
    title: "Keep the failures",
    body: "Rejected edits land in a searchable buffer — visible to reviewers now, replayed as negative examples by future optimization runs.",
  },
];

/* ================= styles ================= */

const CSS = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#0a0e16;color:#e9eef6;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.9em;background:#1a2338;padding:1px 6px;border-radius:6px}
button{font-family:inherit}
a{color:#a9b6ff;text-decoration:none}
a:focus-visible,button:focus-visible{outline:2px solid #8b7cf8;outline-offset:2px}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.muted{color:#a8b6cc}
.t-green{color:#57e08f}
.t-red{color:#ff8f8c}
.hdr{position:sticky;top:0;z-index:50;background:rgba(10,14,22,.88);backdrop-filter:blur(10px);border-bottom:1px solid #18213a}
.hdr-in{display:flex;align-items:center;gap:16px;height:64px}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.brand-name{font-weight:700;font-size:16.5px;letter-spacing:-.01em;line-height:1.2}
.brand-sub{font-size:12px;color:#8fa0ba;line-height:1.3;white-space:nowrap}
.nav{margin-left:auto;display:flex;gap:20px}
.nav a{color:#a8b6cc;font-size:14.5px}
.nav a:hover{color:#e9eef6}
@media(max-width:860px){.nav{display:none}}
@media(max-width:430px){.brand-sub{display:none}}
.hero{position:relative;padding:78px 0 62px;overflow:hidden;border-bottom:1px solid #141d30}
.hero::before{content:"";position:absolute;top:-300px;left:50%;transform:translateX(-50%);width:980px;height:560px;background:radial-gradient(closest-side,rgba(124,100,240,.20),rgba(74,111,227,.07),transparent 72%);pointer-events:none}
.hero-grid{position:relative;display:grid;grid-template-columns:1.12fr .88fr;gap:44px;align-items:center}
@media(max-width:940px){.hero-grid{grid-template-columns:1fr;gap:30px}}
.kicker{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#c9bfff;background:rgba(139,124,248,.12);border:1px solid #3a3569;padding:6px 12px;border-radius:99px}
h1{font-size:clamp(32px,4.8vw,52px);line-height:1.06;letter-spacing:-.028em;margin:16px 0;font-weight:800}
.sub{font-size:17px;color:#c3cee0;max-width:580px;margin:0}
.cta-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:34px;max-width:620px}
.stat{background:#101623;border:1px solid #1e2940;border-radius:14px;padding:14px 16px}
.stat b{display:block;font-size:21px;letter-spacing:-.02em;color:#c9bfff}
.stat span{font-size:13px;color:#a8b6cc;line-height:1.45;display:block;margin-top:3px}
.btn{display:inline-flex;align-items:center;gap:8px;border:none;cursor:pointer;font-weight:600;border-radius:10px;font-size:15.5px;padding:12px 20px;transition:box-shadow .15s ease,transform .1s ease}
.btn:active{transform:translateY(1px)}
.btn:disabled{opacity:.65;cursor:default}
.btn-primary{background:linear-gradient(135deg,#5b4bd9,#4a6fe3);color:#fff;box-shadow:0 8px 26px rgba(91,75,217,.35)}
.btn-primary:hover{box-shadow:0 10px 32px rgba(91,75,217,.5)}
.btn-ghost{background:#151d2e;color:#e9eef6;border:1px solid #2a3750}
.btn-ghost:hover{border-color:#41527a}
.btn-sm{padding:8px 14px;font-size:14px;border-radius:9px}
.sec{padding:66px 0;border-top:1px solid #141d30}
.sec-kicker{font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8b7cf8}
h2{font-size:clamp(24px,3.2vw,31px);letter-spacing:-.02em;margin:10px 0;font-weight:700}
h3{margin:0}
.sec-sub{color:#a8b6cc;font-size:16.5px;max-width:680px;margin:0}
.card{background:#101623;border:1px solid #1e2940;border-radius:16px;padding:20px}
.card-head{display:flex;align-items:center;gap:9px;margin-bottom:14px;flex-wrap:wrap}
.card-head strong{font-size:15px}
.file{font-size:13px;color:#c3cee0}
.ops{margin-left:auto;font-size:12.5px;color:#8fa0ba}
.how-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:28px}
.how-card{background:#101623;border:1px solid #1e2940;border-radius:16px;padding:20px}
.how-ic{width:38px;height:38px;border-radius:10px;background:rgba(139,124,248,.12);color:#c9bfff;display:flex;align-items:center;justify-content:center;margin-bottom:14px}
.how-card h3{font-size:16.5px;margin-bottom:6px}
.how-card p{margin:0;color:#a8b6cc;font-size:15px;line-height:1.55}
.step-n{color:#8b7cf8;margin-right:4px}
.mc-head{display:flex;align-items:center;gap:9px;padding:14px 18px;border-bottom:1px solid #1e2940;color:#c9bfff}
.mc-head strong{font-size:14.5px;color:#e9eef6}
.mc-repo{margin-left:auto;font-size:12.5px;color:#8fa0ba}
.mc-row{display:flex;align-items:center;gap:12px;padding:13px 18px;border-bottom:1px solid #18213a}
.mc-row:last-child{border-bottom:none}
.mc-ic{width:26px;height:26px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.mc-ok{background:rgba(67,209,124,.14);color:#57e08f}
.mc-bad{background:rgba(248,113,113,.14);color:#ff8f8c}
.mc-wait{background:#1b2436;color:#a8b6cc}
.mc-main{min-width:0;flex:1}
.mc-title{font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mc-sub{font-size:12.5px;color:#8fa0ba}
.mc-score{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;font-weight:700;text-align:right}
.mc-delta{font-size:12.5px;text-align:right}
.chip{font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:99px;flex-shrink:0}
.c-merge{background:rgba(139,124,248,.15);color:#c9bfff}
.c-block{background:rgba(248,113,113,.14);color:#ff8f8c}
.c-wait{background:#1b2436;color:#a8b6cc}
.mc-foot{padding:12px 18px;font-size:12.5px;color:#8fa0ba;border-top:1px solid #18213a;background:#0d1320}
.pr-tabs{display:flex;flex-wrap:wrap;gap:10px;margin:28px 0 18px}
.pr-tab{display:flex;flex-direction:column;align-items:flex-start;gap:3px;background:#101623;border:1px solid #1e2940;border-radius:12px;padding:10px 14px;cursor:pointer;color:#e9eef6;text-align:left;min-width:210px;flex:1}
.pr-tab.on{border-color:#8b7cf8;background:#141b31;box-shadow:0 0 0 1px #8b7cf8 inset}
.pr-num{font-weight:700;color:#a08fff;font-size:12.5px}
.pr-title{font-size:14.5px;font-weight:600}
.pr-kind{font-size:12px;color:#8fa0ba}
.pr-kind.agent{color:#f5c26b}
.sim-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
@media(max-width:920px){.sim-grid{grid-template-columns:1fr}}
.diff{border:1px solid #1e2940;border-radius:12px;overflow:hidden;font-size:12.8px;line-height:1.65}
.dl{padding:4px 12px;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.dl.ctx{color:#93a4bf;background:#0d1320}
.dl.del{color:#ffb9b6;background:rgba(248,113,113,.09);box-shadow:inset 3px 0 0 #f87171}
.dl.add{color:#b2f0ca;background:rgba(67,209,124,.09);box-shadow:inset 3px 0 0 #43d17c}
.diff-note{font-size:12.5px;color:#8fa0ba;margin-top:8px;font-family:ui-monospace,Menlo,Consolas,monospace}
.budget{margin-top:18px}
.budget-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:13.5px;color:#a8b6cc;margin-bottom:7px;flex-wrap:wrap}
.meter{height:8px;background:#1b2436;border-radius:99px;overflow:hidden}
.meter-fill{height:100%;border-radius:99px;transition:width .3s ease}
.budget-cap{font-size:12.5px;color:#8fa0ba;margin-top:8px;line-height:1.5}
.check-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;color:#8fa0ba;margin-bottom:14px;flex-wrap:wrap}
.gate-ctl{display:inline-flex;align-items:center;gap:9px;font-size:13.5px;color:#c3cee0;font-weight:600}
.switch{width:44px;height:24px;border-radius:99px;background:#2a3750;border:none;position:relative;cursor:pointer;transition:background .15s}
.switch::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}
.switch[aria-checked="true"]{background:#43d17c}
.switch[aria-checked="true"]::after{left:23px}
.btn-run{width:100%;justify-content:center;margin-bottom:14px}
.pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;margin-left:auto}
.p-queued{background:#1b2436;color:#a8b6cc}
.p-running{background:rgba(139,124,248,.16);color:#c9bfff}
.p-pass{background:rgba(67,209,124,.14);color:#57e08f}
.p-fail{background:rgba(248,113,113,.14);color:#ff8f8c}
.score-line{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.score{font-size:26px;font-weight:700;letter-spacing:-.02em;font-family:ui-monospace,Menlo,Consolas,monospace}
.score small{font-size:15px;color:#a8b6cc}
.delta-chip{font-size:13px;font-weight:700;padding:3px 10px;border-radius:99px}
.d-up{background:rgba(67,209,124,.14);color:#57e08f}
.d-down{background:rgba(248,113,113,.14);color:#ff8f8c}
.tasks{border:1px solid #1e2940;border-radius:12px;max-height:290px;overflow:auto}
.task-row{display:flex;align-items:center;gap:12px;padding:9px 13px;border-bottom:1px solid #18213a}
.task-row:last-child{border-bottom:none}
.task-main{min-width:0;flex:1}
.task-name{font-size:15px;color:#e9eef6}
.task-name.pulse{animation:pu 1s ease-in-out infinite}
@keyframes pu{50%{opacity:.45}}
.task-ver{font-size:12px;color:#8fa0ba;margin-top:1px}
.task-badges{display:flex;gap:6px;flex-shrink:0}
.badge{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:99px}
.b-pass{background:rgba(67,209,124,.13);color:#57e08f}
.b-fail{background:rgba(248,113,113,.13);color:#ff8f8c}
.b-wait{background:#1b2436;color:#a8b6cc}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.verdict{margin-top:14px;border-radius:12px;padding:15px 16px;display:flex;gap:12px;border:1px solid;align-items:flex-start}
.v-icon{margin-top:2px}
.verdict strong{font-size:15.5px}
.v-list{margin:8px 0 0;padding-left:18px;font-size:15px;color:#c3cee0;line-height:1.6}
.v-list li{margin-bottom:3px}
.v-ok{background:rgba(67,209,124,.07);border-color:rgba(67,209,124,.35)}
.v-ok .v-icon{color:#57e08f}
.v-bad{background:rgba(248,113,113,.07);border-color:rgba(248,113,113,.35)}
.v-bad .v-icon{color:#ff8f8c}
.v-warn{background:rgba(251,191,36,.07);border-color:rgba(251,191,36,.35)}
.v-warn .v-icon{color:#fbbf24}
.sim-note{margin:16px 0 0;font-size:15px;color:#8fa0ba;max-width:780px}
.legend{display:flex;gap:18px;flex-wrap:wrap;margin-bottom:14px}
.lg{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;color:#c3cee0}
.swatch{width:22px;height:0;border-top:3px solid;border-radius:2px}
.chart-cap{font-size:13.5px;color:#8fa0ba;margin:14px 0 0;line-height:1.5}
.tbl-wrap{overflow-x:auto;border:1px solid #1e2940;border-radius:14px;margin-top:26px}
table{width:100%;border-collapse:collapse;min-width:660px}
th{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8fa0ba;text-align:left;padding:12px 16px;border-bottom:1px solid #1e2940;background:#0d1320}
td{padding:12px 16px;border-bottom:1px solid #18213a;font-size:15px;vertical-align:top}
tr:last-child td{border-bottom:none}
.delta-cell{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:700}
.code{background:#0d1320;border:1px solid #1e2940;border-radius:12px;padding:16px;font-size:12.8px;line-height:1.6;overflow:auto;color:#c9d6ea;margin-top:14px;white-space:pre}
.foot{border-top:1px solid #141d30;padding:34px 0 44px}
.foot-in{display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.foot p{margin:0;color:#8fa0ba;font-size:13.5px;max-width:560px}
.overlay{position:fixed;inset:0;background:rgba(4,7,12,.72);backdrop-filter:blur(4px);z-index:90;display:flex;align-items:center;justify-content:center;padding:20px}
.modal{background:#101623;border:1px solid #2a3750;border-radius:18px;max-width:480px;width:100%;padding:26px;max-height:90vh;overflow:auto}
.m-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
.m-head h3{font-size:19px}
.m-sub{color:#a8b6cc;font-size:14.5px;margin:0 0 18px}
.icon-btn{background:#1b2436;border:1px solid #2a3750;color:#c3cee0;width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer}
.icon-btn:hover{color:#fff}
fieldset{border:1px solid #1e2940;border-radius:12px;padding:10px 12px;margin:0 0 16px}
legend{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#a08fff;padding:0 6px}
.opt{display:flex;gap:10px;align-items:flex-start;padding:8px 6px;border-radius:8px;cursor:pointer;font-size:15px}
.opt:hover{background:#141b31}
.opt input{margin-top:4px;accent-color:#8b7cf8}
.opt small{display:block;color:#8fa0ba;font-size:12.5px;margin-top:1px}
.m-note{color:#8fa0ba;font-size:12.5px;line-height:1.5;margin:12px 0 0}
.toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);background:#182238;border:1px solid #33436b;color:#e9eef6;padding:12px 18px;border-radius:12px;font-size:14.5px;z-index:100;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;gap:10px;align-items:center;max-width:min(92vw,520px);color:#57e08f}
`;

/* ================= sections ================= */

function Header({ onInstall }: { onInstall: () => void }) {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <div className="brand">
          <IconLogo size={26} />
          <div>
            <div className="brand-name">SkillGate</div>
            <div className="brand-sub">Regression-blocking CI for agent skills</div>
          </div>
        </div>
        <nav className="nav" aria-label="Sections">
          <a href="#how">How it works</a>
          <a href="#check">Live check</a>
          <a href="#curve">History</a>
          <a href="#buffer">Buffer</a>
        </nav>
        <button className="btn btn-ghost btn-sm" onClick={onInstall}>Install</button>
      </div>
    </header>
  );
}

function MiniChecks() {
  const rows = [
    { s: "ok", pr: "#412", t: "Tighten flaky-test escalation", sub: "skills/triage-pr/SKILL.md", score: "78.6%", d: "+7.1 pts", chip: "merged", c: "c-merge" },
    { s: "bad", pr: "#413", t: "Self-revision #7: compress runbook", sub: "AGENTS.md · 412 tok > 120 cap", score: "64.3%", d: "−14.3 pts", chip: "blocked", c: "c-block" },
    { s: "wait", pr: "#415", t: "Add CVSS threshold to routing", sub: "skills/triage-pr/SKILL.md", score: "—", d: "queued", chip: "queued", c: "c-wait" },
  ];
  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <div className="mc-head">
        <IconShield size={15} /> <strong>Required checks</strong>
        <span className="mc-repo">acme/agent-skills</span>
      </div>
      {rows.map((r) => (
        <div className="mc-row" key={r.pr}>
          <span className={"mc-ic " + (r.s === "ok" ? "mc-ok" : r.s === "bad" ? "mc-bad" : "mc-wait")}>
            {r.s === "ok" ? <IconCheck size={14} /> : r.s === "bad" ? <IconX size={13} /> : <IconClock size={14} />}
          </span>
          <div className="mc-main">
            <div className="mc-title">{r.pr} · {r.t}</div>
            <div className="mc-sub">{r.sub}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="mc-score" style={{ color: r.s === "ok" ? "#57e08f" : r.s === "bad" ? "#ff8f8c" : "#8fa0ba" }}>{r.score}</div>
            <div className="mc-delta" style={{ color: r.s === "ok" ? "#57e08f" : r.s === "bad" ? "#ff8f8c" : "#8fa0ba" }}>{r.d}</div>
          </div>
          <span className={"chip " + r.c}>{r.chip}</span>
        </div>
      ))}
      <div className="mc-foot">Held-out set: 28 recurring repo tasks · deterministic verifiers · rerun on every skill edit</div>
    </div>
  );
}

function Hero({ installed, onPrimary, onSecondary }: { installed: boolean; onPrimary: () => void; onSecondary: () => void }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div style={{ position: "relative" }}>
          <span className="kicker"><IconShield size={13} /> SkillGate · CI for agent skill files</span>
          <h1>Skill regressions become blocking CI failures.</h1>
          <p className="sub">
            SkillGate is a merge gate for <code>AGENTS.md</code>, <code>CLAUDE.md</code> and <code>SKILL.md</code> packages:
            every proposed edit must <strong>strictly improve</strong> a held-out validation score before it can merge —
            so a skill file's history becomes a monotone improvement curve, not a drift curve.
          </p>
          <div className="cta-row">
            <button className="btn btn-primary" data-cta onClick={onPrimary}>
              <IconPlug size={15} /> {installed ? "Installed — run a check" : "Install SkillGate on GitHub"}
            </button>
            <button className="btn btn-ghost" onClick={onSecondary}>
              <IconPlay size={12} /> Run a live check
            </button>
          </div>
          <div className="stats">
            <div className="stat"><b>52 / 52</b><span>benchmark cells where strict-improvement acceptance won or tied every competitor</span></div>
            <div className="stat"><b>0</b><span>silent skill regressions once the check is required on merge</span></div>
            <div className="stat"><b>120 tok</b><span>per-PR textual learning-rate budget caps how big an edit can be</span></div>
          </div>
        </div>
        <MiniChecks />
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="sec" id="how">
      <div className="wrap">
        <div className="sec-kicker">How it works</div>
        <h2>Skill files get the same protection as code</h2>
        <p className="sec-sub">
          Teams already version and review agent skills like code. SkillGate adds the part code has and skills don't:
          a regression test that blocks the merge.
        </p>
        <div className="how-grid">
          {STEPS.map((s, i) => (
            <div className="how-card" key={s.title}>
              <div className="how-ic"><s.icon size={18} /></div>
              <h3><span className="step-n">{i + 1}</span>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckSimulator() {
  const [prIdx, setPrIdx] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [revealed, setRevealed] = useState(0);
  const [gateOn, setGateOn] = useState(true);

  const pr = PRS[prIdx];
  const total = pr.tasks.length;
  const basePass = pr.tasks.filter((t) => t.base).length;
  const candPass = pr.tasks.filter((t) => t.cand).length;
  const fixed = pr.tasks.filter((t) => !t.base && t.cand).length;
  const broken = pr.tasks.filter((t) => t.base && !t.cand).length;
  const improves = candPass > basePass;
  const withinBudget = pr.changedTokens <= pr.budget;
  const allowed = improves && withinBudget;
  const delta = ((candPass - basePass) / total) * 100;
  const pct = (n: number) => ((n / total) * 100).toFixed(1);

  useEffect(() => {
    if (phase !== "running") return;
    if (revealed >= total) {
      setPhase("done");
      return;
    }
    const id = setTimeout(() => setRevealed((r) => r + 1), 130);
    return () => clearTimeout(id);
  }, [phase, revealed, total]);

  const pill =
    phase === "idle" ? { c: "p-queued", t: "Queued" }
      : phase === "running" ? { c: "p-running", t: "Running" }
        : allowed ? { c: "p-pass", t: "Passed" } : { c: "p-fail", t: "Failed" };

  return (
    <section className="sec" id="check">
      <div className="wrap">
        <div className="sec-kicker">Live check</div>
        <h2>Run the gate on a real PR</h2>
        <p className="sec-sub">
          Three pull requests from <code>acme/agent-skills</code>, scored the way a training run is scored: the edited
          skill executes on a held-out set of the repo's own recurring tasks, under deterministic verifiers.
        </p>

        <div className="pr-tabs" role="tablist" aria-label="Pull requests">
          {PRS.map((p, i) => (
            <button
              key={p.number}
              role="tab"
              aria-selected={i === prIdx}
              className={"pr-tab" + (i === prIdx ? " on" : "")}
              onClick={() => {
                setPrIdx(i);
                setPhase("idle");
                setRevealed(0);
              }}
            >
              <span className="pr-num">PR #{p.number}</span>
              <span className="pr-title">{p.title}</span>
              <span className={"pr-kind" + (p.kind === "agent" ? " agent" : "")}>
                {p.kind === "agent" ? "agent self-revision" : "human edit"}
              </span>
            </button>
          ))}
        </div>

        <div className="sim-grid">
          <div className="card">
            <div className="card-head">
              <span style={{ color: "#a08fff", display: "flex" }}><IconBranch size={16} /></span>
              <code className="file">{pr.file}</code>
              <span className="ops">+{pr.ops.add} add · −{pr.ops.del} del · {pr.ops.rep} replace</span>
            </div>
            <div className="diff">
              {pr.diff.map((l, i) => (
                <div key={i} className={"dl " + l.kind}>{l.text}</div>
              ))}
            </div>
            {pr.diffNote && <div className="diff-note">{pr.diffNote}</div>}
            <div className="budget">
              <div className="budget-row">
                <span>Textual learning-rate budget</span>
                <strong className={withinBudget ? "t-green" : "t-red"}>
                  {pr.changedTokens} / {pr.budget} changed tokens
                </strong>
              </div>
              <div className="meter">
                <div
                  className="meter-fill"
                  style={{
                    width: Math.min(100, (pr.changedTokens / pr.budget) * 100) + "%",
                    background: withinBudget ? "#43d17c" : "#f87171",
                  }}
                />
              </div>
              <div className="budget-cap">
                Edits above {pr.budget} changed tokens are rejected without scoring — wholesale rewrites are where
                regressions hide.
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <span style={{ color: "#a08fff", display: "flex" }}><IconShield size={16} /></span>
              <strong>SkillGate · held-out validation</strong>
              <span className={"pill " + pill.c}>{pill.t}</span>
            </div>
            <div className="check-meta">
              <span>Required check · {total} tasks · deterministic verifiers</span>
              <span className="gate-ctl">
                Merge gate
                <button
                  type="button"
                  role="switch"
                  aria-checked={gateOn}
                  aria-label="Merge gate"
                  className="switch"
                  onClick={() => setGateOn((v) => !v)}
                />
              </span>
            </div>

            <button
              className="btn btn-primary btn-run"
              onClick={() => {
                setRevealed(0);
                setPhase("running");
              }}
              disabled={phase === "running"}
            >
              <IconPlay size={12} />
              {phase === "running"
                ? `Running task ${Math.min(revealed + 1, total)} of ${total}…`
                : phase === "done"
                  ? "Re-run validation"
                  : `Run validation on ${total} held-out tasks`}
            </button>

            {phase === "running" && (
              <div className="meter" style={{ marginBottom: 14 }}>
                <div className="meter-fill" style={{ width: (revealed / total) * 100 + "%", background: "#8b7cf8" }} />
              </div>
            )}

            <div className="score-line" aria-live="polite">
              {phase === "done" ? (
                <>
                  <span className="score">{pct(basePass)}<small>%</small></span>
                  <IconArrow size={16} />
                  <span className="score" style={{ color: improves ? "#57e08f" : "#ff8f8c" }}>
                    {pct(candPass)}<small>%</small>
                  </span>
                  <span className={"delta-chip " + (delta >= 0 ? "d-up" : "d-down")}>
                    {delta >= 0 ? "+" : "−"}{Math.abs(delta).toFixed(1)} pts
                  </span>
                </>
              ) : (
                <span className="muted" style={{ fontSize: 14 }}>
                  main baseline: {pct(basePass)}% — {basePass} of {total} tasks passing
                </span>
              )}
            </div>

            <div className="tasks">
              {pr.tasks.map((t, i) => {
                const settled = phase === "done" || i < revealed;
                const running = phase === "running" && i === revealed;
                return (
                  <div className="task-row" key={i}>
                    <div className="task-main">
                      <div className={"task-name" + (running ? " pulse" : "")}>{t.name}</div>
                      <div className="task-ver">{t.verifier}</div>
                    </div>
                    <div className="task-badges">
                      <span className={"badge " + (t.base ? "b-pass" : "b-fail")}>
                        {t.base ? <IconCheck size={10} /> : <IconX size={10} />}main
                      </span>
                      {settled ? (
                        <span className={"badge " + (t.cand ? "b-pass" : "b-fail")}>
                          {t.cand ? <IconCheck size={10} /> : <IconX size={10} />}PR
                        </span>
                      ) : (
                        <span className="badge b-wait">{running ? "running" : "queued"}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {phase === "done" && (
              <div className="chips">
                <span className="badge b-pass"><IconCheck size={11} /> {fixed} fixed</span>
                {broken > 0 && <span className="badge b-fail"><IconX size={11} /> {broken} broken</span>}
                <span className="badge b-wait"><IconClock size={11} /> {total} held-out tasks</span>
              </div>
            )}

            {phase === "done" && (
              <div className={"verdict " + (allowed ? "v-ok" : gateOn ? "v-bad" : "v-warn")} role="status">
                <div className="v-icon">{allowed ? <IconCheck size={17} /> : <IconX size={16} />}</div>
                <div>
                  <strong>
                    {allowed
                      ? "Required check passed — merge allowed."
                      : gateOn
                        ? "Required check failed — merge blocked."
                        : "Gate bypassed — this edit merges silently."}
                  </strong>
                  <ul className="v-list">
                    {improves ? (
                      <li>
                        Held-out score {pct(basePass)}% → {pct(candPass)}% ({delta >= 0 ? "+" : "−"}
                        {Math.abs(delta).toFixed(1)} pts); {fixed} task{fixed === 1 ? "" : "s"} fixed, {broken} broken.
                      </li>
                    ) : (
                      <li>
                        Held-out score regressed {pct(basePass)}% → {pct(candPass)}% (
                        {Math.abs(delta).toFixed(1)} pts); {broken} task{broken === 1 ? "" : "s"} broken, {fixed} fixed.
                      </li>
                    )}
                    {!withinBudget && (
                      <li>
                        Textual learning-rate budget exceeded: {pr.changedTokens} changed tokens &gt; {pr.budget}-token cap.
                      </li>
                    )}
                    {!allowed && gateOn && (
                      <li>Edit copied to the rejected-edit buffer, with score and diff, for reviewers and future optimization runs.</li>
                    )}
                    {!allowed && !gateOn && (
                      <li>SkillGate would have blocked this merge. Instead the regression ships to every agent run on main — silently.</li>
                    )}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="sim-note">
          Verifiers are deterministic — exact match, set equality, schema and boolean ground truth — so the same edit
          always gets the same score. Flip the merge gate off to see what teams without SkillGate live with.
        </p>
      </div>
    </section>
  );
}

function CurveSection() {
  const mono = [62, 66, 71, 79, 82, 85, 88, 90];
  const drift = [62, 71, 64, 58, 66, 61, 55, 60];
  const W = 640;
  const H = 300;
  const L = 48;
  const R = 22;
  const T = 18;
  const B = 44;
  const xs = (i: number) => L + (i * (W - L - R)) / (mono.length - 1);
  const ys = (s: number) => T + (1 - (s - 50) / 45) * (H - T - B);
  const path = (a: number[]) => a.map((s, i) => `${i ? "L" : "M"}${xs(i).toFixed(1)} ${ys(s).toFixed(1)}`).join(" ");
  const grid = [60, 70, 80, 90];
  return (
    <section className="sec" id="curve">
      <div className="wrap">
        <div className="sec-kicker">History</div>
        <h2>A skill file that only gets better</h2>
        <p className="sec-sub">
          Same starting file, same stream of proposed edits. The only difference is the acceptance rule: merge only
          when the held-out score strictly improves.
        </p>
        <div className="card" style={{ marginTop: 26 }}>
          <div className="legend">
            <span className="lg"><span className="swatch" style={{ borderTopColor: "#8b7cf8" }} /> with SkillGate — monotone by construction</span>
            <span className="lg"><span className="swatch" style={{ borderTopColor: "#f87171", borderTopStyle: "dashed" }} /> ungated self-revision — drift</span>
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Held-out skill score across eight merges: the gated line rises monotonically to 90 percent while the ungated line drifts down to 60 percent."
            style={{ width: "100%", height: "auto", display: "block" }}
          >
            {grid.map((g) => (
              <g key={g}>
                <line x1={L} x2={W - R} y1={ys(g)} y2={ys(g)} stroke="#1c2740" strokeWidth="1" />
                <text x={L - 9} y={ys(g) + 4} textAnchor="end" fontSize="12" fill="#8fa0ba">{g}%</text>
              </g>
            ))}
            <path d={path(drift)} fill="none" stroke="#f87171" strokeWidth="2.5" strokeDasharray="7 5" strokeLinecap="round" strokeLinejoin="round" />
            <path d={path(mono)} fill="none" stroke="#8b7cf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {drift.map((s, i) => (
              <circle key={"d" + i} cx={xs(i)} cy={ys(s)} r="3.2" fill="#f87171" />
            ))}
            {mono.map((s, i) => (
              <circle key={"m" + i} cx={xs(i)} cy={ys(s)} r="4" fill="#0a0e16" stroke="#8b7cf8" strokeWidth="2.4" />
            ))}
            {mono.map((_, i) => (
              <text key={"x" + i} x={xs(i)} y={H - 16} textAnchor="middle" fontSize="11.5" fill="#8fa0ba">M{i + 1}</text>
            ))}
            <text x={xs(mono.length - 1)} y={ys(90) - 12} textAnchor="end" fontSize="13" fontWeight="700" fill="#c9bfff">90% — gated</text>
            <text x={xs(drift.length - 1)} y={ys(60) + 24} textAnchor="end" fontSize="13" fontWeight="700" fill="#ffa5a2">60% — ungated</text>
            <text x={W - R} y={H - 2} textAnchor="end" fontSize="12" fill="#8fa0ba">skill-file merges →</text>
          </svg>
          <p className="chart-cap">
            Held-out score of <code>skills/triage-pr/SKILL.md</code> over eight merges. Rejected edits never land, so
            the gated line can only ratchet upward.
          </p>
        </div>
      </div>
    </section>
  );
}

function BufferSection() {
  const [showJson, setShowJson] = useState(false);
  return (
    <section className="sec" id="buffer">
      <div className="wrap">
        <div className="sec-kicker">The rejected-edit buffer</div>
        <h2>Failures stay visible — and useful</h2>
        <p className="sec-sub">
          Every blocked edit is kept with its score, its diff and its reason. Reviewers see what was tried; future
          optimization runs replay the buffer as negative examples instead of retrying the same failure.
        </p>
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>PR</th>
                <th>Proposed edit</th>
                <th>Δ held-out</th>
                <th>Tokens</th>
                <th>Rejected because</th>
              </tr>
            </thead>
            <tbody>
              {BUFFER.map((b) => (
                <tr key={b.pr}>
                  <td>#{b.pr}</td>
                  <td>{b.edit}</td>
                  <td className="delta-cell" style={{ color: b.delta < 0 ? "#ff8f8c" : "#a8b6cc" }}>
                    {b.delta === 0 ? "±0.0" : b.delta.toFixed(1)} pts
                  </td>
                  <td>{b.tokens}</td>
                  <td className="muted">{b.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowJson((v) => !v)}>
            {showJson ? "Hide buffer export" : "Preview buffer export"}
          </button>
          <span className="muted" style={{ fontSize: 13.5 }}>
            JSON feed for optimization runs — negative examples with scores attached.
          </span>
        </div>
        {showJson && <pre className="code">{EXPORT_JSON}</pre>}
      </div>
    </section>
  );
}

function InstallModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (e: React.FormEvent) => void }) {
  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="m-title" onClick={(e) => e.stopPropagation()}>
        <div className="m-head">
          <h3 id="m-title">Install SkillGate</h3>
          <button className="icon-btn" aria-label="Close install dialog" onClick={onClose}>
            <IconX size={13} />
          </button>
        </div>
        <p className="m-sub">
          A GitHub App that requires the held-out validation check on every pull request touching a skill file.
        </p>
        <form onSubmit={onSubmit}>
          <fieldset>
            <legend>Repository</legend>
            <label className="opt">
              <input type="radio" name="sg-repo" defaultChecked />
              <span>
                <strong>acme/agent-skills</strong>
                <small>28 held-out tasks · 4 skill files · 3 open skill PRs</small>
              </span>
            </label>
            <label className="opt">
              <input type="radio" name="sg-repo" />
              <span>
                <strong>acme/support-agent</strong>
                <small>12 held-out tasks · 2 skill files</small>
              </span>
            </label>
          </fieldset>
          <fieldset>
            <legend>Gated skill surfaces</legend>
            <label className="opt"><input type="checkbox" defaultChecked /> <span><code>AGENTS.md</code></span></label>
            <label className="opt"><input type="checkbox" defaultChecked /> <span><code>CLAUDE.md</code></span></label>
            <label className="opt"><input type="checkbox" defaultChecked /> <span><code>skills/**/SKILL.md</code></span></label>
            <label className="opt"><input type="checkbox" defaultChecked /> <span><code>.cursor/rules</code></span></label>
          </fieldset>
          <button type="submit" className="btn btn-primary" data-cta style={{ width: "100%", justifyContent: "center" }}>
            Install &amp; require checks
          </button>
          <p className="m-note">
            Read access to skill files and check runs. Validation executes in SkillGate's sandbox — nothing runs in
            your repo, and no model keys are needed.
          </p>
        </form>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="brand" style={{ gap: 8 }}>
          <IconLogo size={22} />
          <div>
            <div className="brand-name" style={{ fontSize: 15 }}>SkillGate</div>
            <div className="brand-sub">Regression-blocking CI for agent skills</div>
          </div>
        </div>
        <p>
          Prototype — mock repo <code>acme/agent-skills</code>; validation runs are simulated locally with deterministic
          verifiers. No data leaves this page.
        </p>
      </div>
    </footer>
  );
}

/* ================= app ================= */

export default function App() {
  const [installOpen, setInstallOpen] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(id);
  }, [toast]);

  const goCheck = () => document.getElementById("check")?.scrollIntoView({ behavior: "smooth" });

  const primaryCta = () => {
    if (installed) goCheck();
    else setInstallOpen(true);
  };

  const submitInstall = (e: React.FormEvent) => {
    e.preventDefault();
    setInstalled(true);
    setInstallOpen(false);
    setToast("SkillGate installed on acme/agent-skills — 4 skill files now require the held-out validation check.");
  };

  return (
    <div>
      <style>{CSS}</style>
      <Header onInstall={() => setInstallOpen(true)} />
      <main>
        <Hero installed={installed} onPrimary={primaryCta} onSecondary={goCheck} />
        <HowItWorks />
        <CheckSimulator />
        <CurveSection />
        <BufferSection />
      </main>
      <Footer />
      {installOpen && <InstallModal onClose={() => setInstallOpen(false)} onSubmit={submitInstall} />}
      {toast && (
        <div className="toast" role="status">
          <IconCheck size={15} />
          <span style={{ color: "#e9eef6" }}>{toast}</span>
        </div>
      )}
    </div>
  );
}
