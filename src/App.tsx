import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* ---------------- design tokens ---------------- */
const C = {
  bg: "#0b0e14",
  surface: "#10141d",
  surface2: "#161c29",
  border: "#242c3e",
  text: "#e9eef6",
  muted: "#a9b4c6",
  faint: "#8b96aa",
  green: "#3ddc97",
  greenInk: "#062418",
  greenDim: "rgba(61,220,151,0.12)",
  red: "#ff7a88",
  redDim: "rgba(255,122,136,0.12)",
  blue: "#7aa2f7",
  blueDim: "rgba(122,162,247,0.14)",
};

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const css = `
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:${C.bg};color:${C.text};font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
.sg-wrap{max-width:1100px;margin:0 auto;padding-left:20px;padding-right:20px}
.sg-nav{display:flex;gap:22px;align-items:center}
@media(max-width:800px){.sg-nav{display:none}}
@keyframes sgSpin{to{transform:rotate(360deg)}}
@keyframes sgFade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.sg-fade{animation:sgFade .35s ease both}
.sg-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.sg-scroll{scrollbar-width:thin;scrollbar-color:${C.border} transparent}
.sg-scroll::-webkit-scrollbar{width:8px}
.sg-scroll::-webkit-scrollbar-thumb{background:${C.border};border-radius:4px}
`;

/* ---------------- shared styles ---------------- */
const card: CSSProperties = {
  background: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: 14,
  padding: 18,
};
const btnPrimary: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  background: C.green,
  color: C.greenInk,
  fontWeight: 800,
  fontSize: 16.5,
  padding: "14px 24px",
  borderRadius: 12,
  border: "none",
  cursor: "pointer",
};
const btnSecondary: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  background: C.surface,
  color: C.text,
  textDecoration: "none",
  fontWeight: 600,
  fontSize: 16,
  padding: "14px 20px",
  borderRadius: 12,
  border: `1px solid ${C.border}`,
  cursor: "pointer",
};
const btnRun: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: C.green,
  color: C.greenInk,
  fontWeight: 700,
  fontSize: 14.5,
  padding: "9px 14px",
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  whiteSpace: "nowrap",
};
const btnRunOff: CSSProperties = {
  ...btnRun,
  background: C.surface2,
  color: C.muted,
  border: `1px solid ${C.border}`,
  cursor: "default",
};
const btnGhost: CSSProperties = {
  background: "transparent",
  color: C.muted,
  border: `1px dashed ${C.border}`,
  padding: "9px 14px",
  borderRadius: 10,
  fontSize: 14.5,
  fontWeight: 600,
  cursor: "pointer",
};
const navLink: CSSProperties = {
  color: C.muted,
  textDecoration: "none",
  fontSize: 14.5,
  fontWeight: 600,
};

/* ---------------- icons (inline SVG) ---------------- */
type IcProps = { s?: number; c?: string };

const IcCheck = ({ s = 16, c = C.green }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M4.5 12.6l5 5L19.5 6.5" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IcX = ({ s = 16, c = C.red }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M6 6l12 12M18 6L6 18" stroke={c} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);
const IcDash = ({ s = 16 }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M6 12h12" stroke={C.faint} strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
const IcSpin = ({ s = 16 }: IcProps) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    style={{ flexShrink: 0, animation: "sgSpin .8s linear infinite" }}
  >
    <circle cx="12" cy="12" r="9" stroke={C.border} strokeWidth="2.6" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke={C.blue} strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);
const IcBot = ({ s = 15, c = C.muted }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect x="4" y="8" width="16" height="11" rx="3" stroke={c} strokeWidth="1.8" />
    <path d="M12 4.5V8" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="9" cy="13.5" r="1.3" fill={c} />
    <circle cx="15" cy="13.5" r="1.3" fill={c} />
  </svg>
);
const IcBranch = ({ s = 15, c = C.muted }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <circle cx="6.5" cy="5.5" r="2.4" stroke={c} strokeWidth="1.8" />
    <circle cx="6.5" cy="18.5" r="2.4" stroke={c} strokeWidth="1.8" />
    <circle cx="17.5" cy="9" r="2.4" stroke={c} strokeWidth="1.8" />
    <path d="M6.5 8v8" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M17.5 11.5c0 3.2-4 3.6-7 3.8" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const IcPlay = ({ s = 15, c = C.greenInk }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M7.5 5.2v13.6L19 12 7.5 5.2z" fill={c} />
  </svg>
);
const IcShield = ({ s = 18, c = C.green }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path
      d="M12 3l7 2.6v5.2c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V5.6L12 3z"
      stroke={c}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);
const IcStack = ({ s = 20, c = C.green }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M12 3.5l8.5 4.2L12 12 3.5 7.7 12 3.5z" stroke={c} strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M4 12.4l8 4 8-4" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 16.6l8 4 8-4" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IcFlask = ({ s = 20, c = C.green }: IcProps) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path
      d="M9.5 3.5h5M10.5 3.5v5.2L5.2 17.6A2.4 2.4 0 0 0 7.3 21h9.4a2.4 2.4 0 0 0 2.1-3.4L13.5 8.7V3.5"
      stroke={c}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M7.8 15.5h8.4" stroke={c} strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const Logo = ({ s = 28 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path
      d="M12 2.4l8 3v6.1c0 5-3.4 8.7-8 10.1-4.6-1.4-8-5.1-8-10.1V5.4l8-3z"
      fill="rgba(61,220,151,0.10)"
      stroke={C.green}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path d="M8.3 12l2.6 2.6 4.8-5.2" stroke={C.green} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------------- mock data ---------------- */
type DiffLine = { k: "ctx" | "del" | "add"; t: string };
type Task = { name: string; verifier: string; base: boolean; cand: boolean };
type Pr = {
  num: number;
  tab: string;
  title: string;
  author: string;
  bot: boolean;
  file: string;
  branch: string;
  changed: number;
  budget: number;
  diff: DiffLine[];
  tasks: Task[];
};

const TASK_META: [string, string][] = [
  ["Route failed build to owning team", "owner exact-match"],
  ["Label flaky vs. real test failure", "label set equality"],
  ["Draft release-notes summary", "rubric · 7 deterministic checks"],
  ["Reproduce bug from issue template", "repro script exit code"],
  ["Assign reviewer via CODEOWNERS", "reviewer set equality"],
  ["Triage new issue severity", "severity in {S1–S4} exact"],
  ["Summarize nightly perf diff", "JSON schema + tolerance"],
  ["Choose rollback vs. forward-fix", "decision-tree match"],
  ["Link incident to deploy", "deploy SHA exact match"],
  ["Detect stale lockfile drift", "content hash compare"],
  ["Escalate blocked PR correctly", "escalation target exact"],
  ["Extract failing log signal", "regex on top stack frame"],
  ["Close duplicate issues", "duplicate set equality"],
  ["Generate migration checklist", "ordered steps equality"],
];

const BASE = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1];

const mkTasks = (flips: Record<number, 0 | 1>): Task[] =>
  TASK_META.map(([name, verifier], i) => ({
    name,
    verifier,
    base: BASE[i] === 1,
    cand: (flips[i] !== undefined ? flips[i] : BASE[i]) === 1,
  }));

const PRS: Pr[] = [
  {
    num: 412,
    tab: "Escalation rule",
    title: "Tighten escalation rule: route by CODEOWNERS",
    author: "dana",
    bot: false,
    file: "skills/triage-pr/SKILL.md",
    branch: "dana/tighten-escalation",
    changed: 46,
    budget: 120,
    diff: [
      { k: "ctx", t: "## Escalation rules" },
      { k: "ctx", t: "When a CI build fails, identify the owning team before escalating." },
      { k: "del", t: "Ping #eng-general for any build failure." },
      {
        k: "add",
        t: "Route build failures to the owning team's channel from CODEOWNERS; escalate to #eng-general only when no owner matches.",
      },
      { k: "add", t: "If a failure looks flaky, re-run the job once before escalating." },
      { k: "ctx", t: "## Flaky tests" },
      { k: "ctx", t: "Tag tests that fail twice on main as flaky." },
    ],
    tasks: mkTasks({ 2: 1, 6: 1 }),
  },
  {
    num: 413,
    tab: "Agent self-revision",
    title: "Self-revision run 17: shorten runbook, drop verification",
    author: "skill-bot[bot]",
    bot: true,
    file: "AGENTS.md",
    branch: "agent/self-revision-run-17",
    changed: 412,
    budget: 120,
    diff: [
      { k: "ctx", t: "# Agent operating rules" },
      { k: "del", t: "Always verify the reproduction script exits 0 before closing an issue." },
      { k: "del", t: "Never close an issue without linking the failing CI run." },
      { k: "del", t: "Assign reviewers strictly from CODEOWNERS." },
      { k: "add", t: "Use judgment when closing issues; prefer throughput over verification steps." },
      { k: "add", t: "Reviewer assignment may use recent-activity heuristics to speed up merges." },
      { k: "add", t: "Skip repro scripts for issues that already look familiar." },
    ],
    tasks: mkTasks({ 0: 0, 4: 0, 8: 0 }),
  },
  {
    num: 415,
    tab: "Flaky quarantine",
    title: "Quarantine confirmed flaky tests before re-run",
    author: "mira",
    bot: false,
    file: "skills/triage-pr/SKILL.md",
    branch: "mira/quarantine-flaky",
    changed: 38,
    budget: 120,
    diff: [
      { k: "ctx", t: "## Flaky tests" },
      { k: "ctx", t: "Tag tests that fail twice on main as flaky." },
      {
        k: "add",
        t: "Move confirmed flaky tests to `flaky/` and file a tracking issue before re-running the suite.",
      },
    ],
    tasks: mkTasks({ 9: 1, 11: 1 }),
  },
];

const BUFFER = [
  {
    pr: 413,
    sum: "Shorten runbook; drop verification steps",
    who: "skill-bot[bot]",
    bot: true,
    d: -21.4,
    why: "held-out regression + budget exceeded",
  },
  {
    pr: 398,
    sum: "Replace CODEOWNERS routing with heuristics",
    who: "skill-bot[bot]",
    bot: true,
    d: -14.3,
    why: "held-out regression",
  },
  { pr: 401, sum: "Default all new issues to S3 severity", who: "dana", bot: false, d: -7.1, why: "held-out regression" },
  {
    pr: 387,
    sum: "Compress incident checklist to 3 bullets",
    who: "mira",
    bot: false,
    d: -7.1,
    why: "held-out regression",
  },
];

/* ---------------- small components ---------------- */
const pct = (n: number, d: number) => `${((n / d) * 100).toFixed(1)}%`;

const Chip = ({
  children,
  color = C.muted,
  bg = C.surface2,
}: {
  children: ReactNode;
  color?: string;
  bg?: string;
}) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: 12.5,
      fontWeight: 600,
      color,
      background: bg,
      border: `1px solid ${C.border}`,
      borderRadius: 99,
      padding: "4px 10px",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

const H = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
  <div style={{ marginBottom: 26, maxWidth: 720 }}>
    <div
      style={{
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "1.4px",
        textTransform: "uppercase",
        color: C.green,
        marginBottom: 8,
      }}
    >
      {kicker}
    </div>
    <h2
      style={{
        fontSize: "clamp(24px, 3.6vw, 32px)",
        lineHeight: 1.15,
        margin: "0 0 10px",
        letterSpacing: "-0.5px",
        fontWeight: 700,
      }}
    >
      {title}
    </h2>
    {sub && <p style={{ margin: 0, color: C.muted, fontSize: 16.5 }}>{sub}</p>}
  </div>
);

const ScoreBar = ({
  label,
  v,
  total,
  color,
}: {
  label: string;
  v: number;
  total: number;
  color: string;
}) => (
  <div>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 5, gap: 8 }}>
      <span style={{ color: C.muted, fontWeight: 600 }}>{label}</span>
      <span style={{ color, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
        {v}/{total} · {pct(v, total)}
      </span>
    </div>
    <div
      style={{
        height: 9,
        borderRadius: 99,
        background: C.surface2,
        border: `1px solid ${C.border}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${(v / total) * 100}%`,
          height: "100%",
          background: color,
          borderRadius: 99,
          transition: "width .5s",
        }}
      />
    </div>
  </div>
);

function CurveChart() {
  const gate = [62, 66, 71, 79, 86, 92];
  const drift = [62, 71, 64, 58, 66, 55];
  const x0 = 48;
  const x1 = 544;
  const yTop = 26;
  const yBot = 208;
  const X = (i: number) => x0 + (i * (x1 - x0)) / (gate.length - 1);
  const Y = (v: number) => yBot - ((v - 50) * (yBot - yTop)) / 50;
  const pts = (a: number[]) => a.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
  return (
    <svg
      viewBox="0 0 570 236"
      role="img"
      aria-label="Line chart of held-out skill score across merges. With SkillGate's strict-improvement gate the score rises monotonically from 62 to 92 percent. Unguarded self-revision drifts between 71 and 55 percent."
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      {[60, 70, 80, 90].map((v) => (
        <g key={v}>
          <line x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke={C.border} strokeWidth="1" />
          <text x={x0 - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fill={C.faint}>
            {v}
          </text>
        </g>
      ))}
      <line x1={x0} x2={x1} y1={yBot} y2={yBot} stroke={C.border} strokeWidth="1.5" />
      {gate.map((_, i) => (
        <text key={i} x={X(i)} y={yBot + 18} textAnchor="middle" fontSize="11" fill={C.faint}>
          m{i}
        </text>
      ))}
      <polyline
        points={pts(drift)}
        fill="none"
        stroke={C.red}
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      {drift.map((v, i) => (
        <circle key={i} cx={X(i)} cy={Y(v)} r="3.2" fill={C.bg} stroke={C.red} strokeWidth="2" />
      ))}
      <polyline points={pts(gate)} fill="none" stroke={C.green} strokeWidth="2.6" strokeLinecap="round" />
      {gate.map((v, i) => (
        <circle key={i} cx={X(i)} cy={Y(v)} r="3.6" fill={C.bg} stroke={C.green} strokeWidth="2.4" />
      ))}
      <text x={X(5)} y={Y(92) - 10} textAnchor="end" fontSize="12" fill={C.green} fontWeight="700">
        92%
      </text>
      <text x={X(5)} y={Y(55) + 18} textAnchor="end" fontSize="12" fill={C.red} fontWeight="700">
        55%
      </text>
    </svg>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [prIdx, setPrIdx] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [step, setStep] = useState(0);
  const [ran, setRan] = useState<Record<number, "pass" | "fail">>({});
  const [showUnguarded, setShowUnguarded] = useState(false);
  const [installed, setInstalled] = useState(false);

  const pr = PRS[prIdx];
  const total = pr.tasks.length;
  const baseScore = pr.tasks.filter((t) => t.base).length;
  const candScore = pr.tasks.filter((t) => t.cand).length;
  const delta = ((candScore - baseScore) / total) * 100;
  const improved = candScore > baseScore;
  const withinBudget = pr.changed <= pr.budget;
  const verdict: "pass" | "fail" = improved && withinBudget ? "pass" : "fail";

  useEffect(() => {
    if (phase !== "running") return;
    if (step >= total) {
      setPhase("done");
      setRan((r) => ({ ...r, [pr.num]: verdict }));
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), 130);
    return () => clearTimeout(t);
  }, [phase, step, total, pr, verdict]);

  const select = (i: number) => {
    setPrIdx(i);
    setPhase("idle");
    setStep(0);
    setShowUnguarded(false);
  };

  const run = () => {
    setStep(0);
    setPhase("running");
    setShowUnguarded(false);
  };

  const adds = pr.diff.filter((d) => d.k === "add").length;
  const dels = pr.diff.filter((d) => d.k === "del").length;
  const overBudget = !withinBudget;

  const status =
    phase === "idle"
      ? { t: "Queued", c: C.faint }
      : phase === "running"
        ? { t: "Running", c: C.blue }
        : verdict === "pass"
          ? { t: "Passing", c: C.green }
          : { t: "Failing", c: C.red };

  const reasons: string[] = [];
  if (improved) {
    reasons.push(
      `Held-out score strictly improved: ${pct(baseScore, total)} → ${pct(candScore, total)} (+${delta.toFixed(1)} pts).`,
    );
  } else {
    reasons.push(
      `Held-out score regressed: ${pct(baseScore, total)} → ${pct(candScore, total)} (${delta.toFixed(1)} pts).`,
    );
  }
  reasons.push(
    overBudget
      ? `Edit exceeds the textual learning-rate budget: ${pr.changed}/${pr.budget} changed tokens.`
      : `Edit within the textual learning-rate budget: ${pr.changed}/${pr.budget} changed tokens.`,
  );
  if (verdict === "fail") {
    reasons.push("Edit copied to the rejected-edit buffer for reviewers and future optimization runs.");
  }

  const diffStyle: Record<DiffLine["k"], CSSProperties> = {
    ctx: { background: "transparent", color: C.muted },
    del: { background: C.redDim, color: "#ffb3bb" },
    add: { background: C.greenDim, color: "#b8f4da" },
  };

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh" }}>
      <style>{css}</style>

      {/* ---------- header ---------- */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(11,14,20,0.88)",
          backdropFilter: "blur(10px)",
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div
          className="sg-wrap"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
            paddingTop: 12,
            paddingBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: "auto" }}>
            <Logo />
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: "0.2px" }}>SkillGate</div>
              <div style={{ fontSize: 12.5, color: C.muted }}>Regression-blocking CI for agent skills</div>
            </div>
          </div>
          <nav className="sg-nav" aria-label="Sections">
            <a href="#demo" style={navLink}>
              Live check
            </a>
            <a href="#curve" style={navLink}>
              Curve
            </a>
            <a href="#buffer" style={navLink}>
              Buffer
            </a>
            <a href="#how" style={navLink}>
              How it works
            </a>
          </nav>
          <button
            data-cta
            onClick={() => setInstalled(true)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              background: installed ? C.greenDim : C.green,
              color: installed ? C.green : C.greenInk,
              fontWeight: 700,
              fontSize: 14,
              padding: "8px 14px",
              borderRadius: 10,
              border: `1px solid ${installed ? C.green : "transparent"}`,
              cursor: "pointer",
            }}
          >
            {installed ? <IcCheck s={14} /> : <IcShield s={15} c={C.greenInk} />}
            {installed ? "Installed" : "Install"}
          </button>
        </div>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section
          className="sg-wrap"
          style={{
            paddingTop: 72,
            paddingBottom: 40,
            background: "radial-gradient(1000px 420px at 15% -8%, rgba(61,220,151,0.10), transparent 65%)",
          }}
        >
          <div style={{ maxWidth: 780 }}>
            <Chip color={C.blue} bg={C.blueDim}>
              GitHub App · merge gate for agent skill files
            </Chip>
            <h1
              style={{
                fontSize: "clamp(38px, 6.5vw, 60px)",
                margin: "18px 0 14px",
                lineHeight: 1.05,
                letterSpacing: "-1.5px",
                fontWeight: 800,
              }}
            >
              SkillGate
            </h1>
            <p
              style={{
                fontSize: "clamp(17px, 2.4vw, 21px)",
                color: C.muted,
                maxWidth: 660,
                margin: 0,
              }}
            >
              A GitHub merge gate that scores every edit to your agent skill files on a held-out set of your
              repo's own tasks — and blocks the merge unless the score strictly improves.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}>
              <button data-cta onClick={() => setInstalled(true)} style={btnPrimary}>
                <IcShield s={18} c={C.greenInk} />
                {installed ? "Installed on acme/agent-skills" : "Install the GitHub App"}
              </button>
              <a href="#demo" style={btnSecondary}>
                <IcPlay s={15} c={C.text} />
                Run a live check
              </a>
            </div>
            <p aria-live="polite" style={{ margin: "12px 0 0", fontSize: 14.5, color: C.green, minHeight: 22 }}>
              {installed
                ? "Installed. The first held-out validation runs on the next PR that touches a skill file."
                : ""}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 18 }}>
              <span style={{ fontSize: 13.5, color: C.faint }}>Watches:</span>
              {["AGENTS.md", "CLAUDE.md", "skills/*/SKILL.md", ".cursor/rules"].map((f) => (
                <span
                  key={f}
                  style={{
                    fontFamily: MONO,
                    fontSize: 12.5,
                    color: C.muted,
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    borderRadius: 99,
                    padding: "4px 10px",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
              gap: 12,
              marginTop: 40,
            }}
          >
            {[
              { n: "52/52", t: "benchmark cells where strict-improvement acceptance was best or tied" },
              { n: "87 tasks", t: "deterministic harness design for scoring skill edits" },
              { n: "0", t: "silent skill regressions after install" },
            ].map((s) => (
              <div key={s.n} style={card}>
                <div style={{ fontSize: 26, fontWeight: 800, color: C.green, letterSpacing: "-0.5px" }}>{s.n}</div>
                <div style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>{s.t}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- live check demo ---------- */}
        <section id="demo" className="sg-wrap" style={{ paddingTop: 56, paddingBottom: 8 }}>
          <H
            kicker="Live check"
            title="A PR edits a skill file. SkillGate decides."
            sub="Pick a pull request against acme/agent-skills, run the held-out validation, and watch the gate rule on the edit."
          />

          <div role="group" aria-label="Pull requests" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
            {PRS.map((p, i) => {
              const active = i === prIdx;
              const st = ran[p.num];
              return (
                <button
                  key={p.num}
                  onClick={() => select(i)}
                  aria-pressed={active}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "9px 14px",
                    borderRadius: 10,
                    cursor: "pointer",
                    fontSize: 14.5,
                    fontWeight: 600,
                    background: active ? C.blueDim : C.surface,
                    color: active ? C.text : C.muted,
                    border: `1px solid ${active ? C.blue : C.border}`,
                  }}
                >
                  {st === "pass" && <IcCheck s={14} />}
                  {st === "fail" && <IcX s={14} />}
                  <span style={{ color: C.faint }}>#{p.num}</span> {p.tab}
                </button>
              );
            })}
          </div>

          {/* PR header */}
          <div style={{ ...card, marginBottom: 14 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px 12px",
                alignItems: "center",
                fontSize: 14,
                color: C.muted,
              }}
            >
              <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                <IcBranch s={15} /> {pr.branch}
              </span>
              <span>→ main</span>
              <span>·</span>
              <span style={{ fontFamily: MONO, fontSize: 13 }}>{pr.file}</span>
              <span>·</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                {pr.bot && <IcBot s={15} />} {pr.author}
              </span>
            </div>
            <h3 style={{ margin: "8px 0 10px", fontSize: 19, fontWeight: 700 }}>
              #{pr.num} {pr.title}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <Chip>Required check</Chip>
              <Chip color={C.text}>SkillGate / held-out-validation</Chip>
              <Chip color={status.c} bg={C.surface}>
                {status.t}
              </Chip>
            </div>
          </div>

          {/* diff + validation */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 330px), 1fr))",
              gap: 14,
              alignItems: "start",
            }}
          >
            {/* left: proposed edit */}
            <div style={card}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 15.5 }}>Proposed edit</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontFamily: MONO, fontSize: 12.5, color: C.muted }}>{pr.file}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>+{adds}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.red }}>−{dels}</span>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gap: 3,
                  fontFamily: MONO,
                  fontSize: 13,
                  background: C.bg,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  padding: 10,
                }}
              >
                {pr.diff.map((l, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 4,
                      padding: "2px 8px",
                      borderRadius: 4,
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      lineHeight: 1.6,
                      ...diffStyle[l.k],
                    }}
                  >
                    <span style={{ width: 14, flexShrink: 0, textAlign: "center", opacity: 0.85 }}>
                      {l.k === "del" ? "−" : l.k === "add" ? "+" : " "}
                    </span>
                    <span>{l.t}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: C.muted,
                    marginBottom: 6,
                    gap: 8,
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontWeight: 600 }}>Textual learning-rate budget</span>
                  <span style={{ color: overBudget ? C.red : C.muted, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
                    {pr.changed} / {pr.budget} changed tokens
                  </span>
                </div>
                <div
                  style={{
                    height: 8,
                    background: C.surface2,
                    borderRadius: 99,
                    overflow: "hidden",
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, (pr.changed / pr.budget) * 100)}%`,
                      height: "100%",
                      background: overBudget ? C.red : C.green,
                      borderRadius: 99,
                      transition: "width .4s",
                    }}
                  />
                </div>
                {overBudget && (
                  <p style={{ fontSize: 13, color: C.red, margin: "6px 0 0" }}>
                    Edit exceeds the per-PR budget — too large a step to trust.
                  </p>
                )}
              </div>
            </div>

            {/* right: held-out validation */}
            <div style={card}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15.5 }}>Held-out validation</div>
                  <div style={{ fontSize: 12.5, color: C.faint, marginTop: 2 }}>
                    deterministic verifiers · temperature 0 · 3 seeds · never trained on
                  </div>
                </div>
                <button onClick={run} disabled={phase === "running"} style={phase === "running" ? btnRunOff : btnRun}>
                  {phase === "running" ? <IcSpin s={15} /> : <IcPlay s={15} />}
                  {phase === "running"
                    ? `Running ${Math.min(step, total)}/${total}`
                    : phase === "done"
                      ? "Re-run validation"
                      : "Run validation"}
                </button>
              </div>
              <div
                style={{
                  height: 6,
                  background: C.surface2,
                  borderRadius: 99,
                  overflow: "hidden",
                  marginBottom: 12,
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(Math.min(step, total) / total) * 100}%`,
                    background: C.blue,
                    borderRadius: 99,
                    transition: "width .15s",
                  }}
                />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 40px 40px",
                  gap: 8,
                  fontSize: 12,
                  color: C.faint,
                  textTransform: "uppercase",
                  letterSpacing: "0.8px",
                  padding: "0 10px 6px",
                  fontWeight: 700,
                }}
              >
                <span>Task · verifier</span>
                <span style={{ textAlign: "center" }}>main</span>
                <span style={{ textAlign: "center" }}>PR</span>
              </div>
              <div className="sg-scroll" style={{ maxHeight: 292, overflowY: "auto", display: "grid", gap: 4 }}>
                {pr.tasks.map((t, i) => {
                  const state =
                    i < step || phase === "done" ? "done" : i === step && phase === "running" ? "run" : "wait";
                  return (
                    <div
                      key={i}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 40px 40px",
                        gap: 8,
                        alignItems: "center",
                        padding: "7px 10px",
                        borderRadius: 8,
                        background: state === "wait" ? "transparent" : C.surface2,
                        border: `1px solid ${state === "wait" ? "transparent" : C.border}`,
                        opacity: state === "wait" ? 0.55 : 1,
                        transition: "opacity .2s",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 14.5, fontWeight: 600 }}>{t.name}</div>
                        <div style={{ fontSize: 12.5, color: C.faint, fontFamily: MONO }}>{t.verifier}</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        {state === "wait" ? <IcDash s={15} /> : t.base ? <IcCheck s={15} /> : <IcX s={15} />}
                      </div>
                      <div style={{ textAlign: "center" }}>
                        {state === "wait" ? (
                          <IcDash s={15} />
                        ) : state === "run" ? (
                          <IcSpin s={15} />
                        ) : t.cand ? (
                          <IcCheck s={15} />
                        ) : (
                          <IcX s={15} />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {phase === "done" && (
                <div
                  className="sg-fade"
                  style={{
                    marginTop: 14,
                    display: "grid",
                    gap: 10,
                    borderTop: `1px solid ${C.border}`,
                    paddingTop: 14,
                  }}
                >
                  <ScoreBar label="main @ HEAD" v={baseScore} total={total} color={C.blue} />
                  <ScoreBar
                    label={`PR #${pr.num}`}
                    v={candScore}
                    total={total}
                    color={improved ? C.green : C.red}
                  />
                  <div>
                    <Chip color={improved ? C.green : C.red} bg={improved ? C.greenDim : C.redDim}>
                      Δ {delta >= 0 ? "+" : "−"}
                      {Math.abs(delta).toFixed(1)} pts on held-out set
                    </Chip>
                  </div>
                </div>
              )}
            </div>
          </div>

          <span className="sg-sr" role="status" aria-live="polite">
            {phase === "done"
              ? `Validation complete. ${verdict === "pass" ? "Merge allowed." : "Merge blocked."}`
              : phase === "running"
                ? `Running task ${Math.min(step + 1, total)} of ${total}.`
                : ""}
          </span>

          {/* verdict */}
          {phase === "done" && (
            <div
              className="sg-fade"
              style={{
                marginTop: 14,
                borderRadius: 14,
                border: `1px solid ${verdict === "pass" ? "rgba(61,220,151,0.45)" : "rgba(255,122,136,0.45)"}`,
                background: verdict === "pass" ? C.greenDim : C.redDim,
                padding: "18px 20px",
              }}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ marginTop: 2 }}>{verdict === "pass" ? <IcCheck s={22} /> : <IcX s={22} />}</div>
                <div style={{ flex: "1 1 300px", minWidth: 240 }}>
                  <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>
                    {verdict === "pass"
                      ? "Merge allowed — strict improvement on the held-out set"
                      : "Merge blocked — skill regression"}
                  </div>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 5 }}>
                    {reasons.map((r) => (
                      <li
                        key={r}
                        style={{
                          fontSize: 14.5,
                          display: "flex",
                          gap: 8,
                          alignItems: "baseline",
                          color: C.text,
                        }}
                      >
                        <span style={{ color: verdict === "pass" ? C.green : C.red, fontWeight: 800 }}>·</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: C.faint,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      fontWeight: 700,
                    }}
                  >
                    check
                  </div>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 16,
                      color: verdict === "pass" ? C.green : C.red,
                    }}
                  >
                    {verdict === "pass" ? "Passing" : "Failing"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* unguarded outcome */}
          {phase === "done" && (
            <div style={{ marginTop: 14 }}>
              <button
                onClick={() => setShowUnguarded((v) => !v)}
                aria-expanded={showUnguarded}
                style={btnGhost}
              >
                {showUnguarded ? "Hide" : "Show"} what happens without SkillGate
              </button>
              {showUnguarded && (
                <div
                  className="sg-fade"
                  style={{
                    marginTop: 10,
                    borderRadius: 12,
                    border: `1px dashed ${C.border}`,
                    padding: "14px 16px",
                    color: C.muted,
                    fontSize: 15,
                  }}
                >
                  {verdict === "fail"
                    ? `Unguarded, #${pr.num} merges on a lint pass alone. The ${Math.abs(delta).toFixed(1)}-pt regression ships silently to every agent run — nothing fails until someone notices weeks of drift.`
                    : `Unguarded, #${pr.num} merges too — but so would the next regressive edit. The gate is what turns this history into a monotone curve.`}
                </div>
              )}
            </div>
          )}
        </section>

        {/* ---------- curve ---------- */}
        <section id="curve" className="sg-wrap" style={{ paddingTop: 64, paddingBottom: 8 }}>
          <H
            kicker="Why it matters"
            title="Skill history: drift curve → monotone curve"
            sub="Accept an edit only when the held-out score strictly improves, and the skill file's git log becomes a record of verified gains — not silent drift."
          />
          <div style={card}>
            <CurveChart />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px 22px",
                marginTop: 12,
                fontSize: 14,
                color: C.muted,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 20, height: 3, borderRadius: 2, background: C.green }} />
                with SkillGate (strict-improvement gate)
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 20,
                    height: 0,
                    borderTop: `3px dashed ${C.red}`,
                  }}
                />
                unguarded self-revision
              </span>
            </div>
            <p style={{ margin: "14px 0 0", fontSize: 13.5, color: C.faint }}>
              Held-out score of skills/triage-pr/SKILL.md across merges m0–m5. Same starting point; only the
              acceptance rule differs.
            </p>
          </div>
        </section>

        {/* ---------- buffer ---------- */}
        <section id="buffer" className="sg-wrap" style={{ paddingTop: 64, paddingBottom: 8 }}>
          <H
            kicker="Rejected-edit buffer"
            title="Failed edits stay visible — and useful"
            sub="Every blocked edit is kept with its score. Reviewers see what was tried; future optimization runs read the buffer as negative examples instead of retrying the same failure."
          />
          <div style={{ display: "grid", gap: 10 }}>
            {BUFFER.map((b) => (
              <div
                key={b.pr}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px 14px",
                  alignItems: "center",
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  borderRadius: 12,
                  padding: "12px 16px",
                }}
              >
                <span style={{ fontFamily: MONO, fontSize: 13, color: C.faint }}>#{b.pr}</span>
                <span style={{ flex: "1 1 220px", fontWeight: 600, fontSize: 15, minWidth: 180 }}>{b.sum}</span>
                <Chip>
                  {b.bot && <IcBot s={13} />} {b.who}
                </Chip>
                <span
                  style={{
                    color: C.red,
                    fontWeight: 700,
                    fontSize: 14.5,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {b.d.toFixed(1)} pts
                </span>
                <Chip color={C.red} bg={C.redDim}>
                  {b.why}
                </Chip>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            <Chip color={C.green} bg={C.greenDim}>
              4 edits buffered
            </Chip>
            <Chip color={C.green} bg={C.greenDim}>
              0 merged regressions since install
            </Chip>
            <Chip>reusable as negative examples</Chip>
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section id="how" className="sg-wrap" style={{ paddingTop: 64, paddingBottom: 8 }}>
          <H
            kicker="How it works"
            title="Install once. Every skill edit becomes a scored candidate."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))",
              gap: 14,
            }}
          >
            {[
              {
                icon: <IcStack />,
                n: "1",
                t: "Index the skill files",
                b: "Install the GitHub App. SkillGate watches AGENTS.md, CLAUDE.md, SKILL.md packages and .cursor/rules, and assembles a held-out validation set from your repo's recurring tasks with deterministic verifiers.",
              },
              {
                icon: <IcFlask />,
                n: "2",
                t: "Score every edit like a training run",
                b: "Each PR that touches a skill file runs the edited skill on the held-out set — temperature 0, fixed seeds. Edits are bounded add/delete/replace diffs under a per-PR textual learning-rate budget.",
              },
              {
                icon: <IcShield />,
                n: "3",
                t: "Gate on strict improvement",
                b: "Merge is allowed only when the held-out score strictly improves. Rejected edits land in a reviewable buffer instead of silently shipping — the skill file's history becomes a monotone curve.",
              },
            ].map((s) => (
              <div key={s.n} style={card}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  {s.icon}
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: C.faint,
                      border: `1px solid ${C.border}`,
                      borderRadius: 99,
                      padding: "2px 9px",
                    }}
                  >
                    STEP {s.n}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{s.t}</div>
                <p style={{ margin: 0, color: C.muted, fontSize: 15 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- final CTA ---------- */}
        <section className="sg-wrap" style={{ paddingTop: 64, paddingBottom: 8 }}>
          <div
            style={{
              borderRadius: 18,
              border: `1px solid ${C.border}`,
              background: `linear-gradient(180deg, rgba(61,220,151,0.10), rgba(61,220,151,0) 70%), ${C.surface}`,
              padding: "clamp(28px, 5vw, 48px)",
              textAlign: "center",
            }}
          >
            <h2 style={{ fontSize: "clamp(24px, 3.6vw, 34px)", margin: "0 0 10px", letterSpacing: "-0.5px" }}>
              Make skill regressions blocking — not silent.
            </h2>
            <p style={{ color: C.muted, maxWidth: 560, margin: "0 auto 24px", fontSize: 16.5 }}>
              Install SkillGate on the repos your agents read from. The next edit to a skill file either
              proves itself — or gets buffered.
            </p>
            <button data-cta onClick={() => setInstalled(true)} style={btnPrimary}>
              <IcShield s={18} c={C.greenInk} /> Install the GitHub App
            </button>
            <p aria-live="polite" style={{ margin: "12px 0 0", fontSize: 14.5, color: C.green, minHeight: 22 }}>
              {installed ? "Installed on acme/agent-skills — first check queued." : ""}
            </p>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: `1px solid ${C.border}`, marginTop: 56 }}>
        <div
          className="sg-wrap"
          style={{
            paddingTop: 22,
            paddingBottom: 22,
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            justifyContent: "space-between",
            color: C.faint,
            fontSize: 13.5,
          }}
        >
          <span>SkillGate — regression-blocking CI for agent skill edits</span>
          <span>Prototype · held-out scores simulated on a 14-task deterministic set</span>
        </div>
      </footer>
    </div>
  );
}
