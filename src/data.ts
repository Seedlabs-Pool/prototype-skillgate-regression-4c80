export type TaskResult = 'pass' | 'fail';
export type DiffKind = 'ctx' | 'add' | 'del';

export interface DiffLine {
  kind: DiffKind;
  text: string;
}

export interface HeldOutTask {
  name: string;
  verifier: string;
  base: TaskResult;
  edit: TaskResult;
}

export interface PullRequest {
  id: number;
  tabLabel: string;
  title: string;
  repo: string;
  file: string;
  branch: string;
  author: string;
  authorKind: 'agent' | 'human';
  budgetUsed: number;
  budgetMax: number;
  diffStat: string;
  diff: DiffLine[];
  tasks: HeldOutTask[];
}

export interface BufferEntry {
  pr: number;
  title: string;
  author: string;
  when: string;
  reason: 'Regression' | 'Budget exceeded';
  detail: string;
}

const TASK_NAMES: Array<[string, string]> = [
  ['Reproduce refund-gateway test failure', 'pytest -k test_refund_gateway — red 2/2 before any patch'],
  ['Triage flaky payments-e2e CI job', 'rerun ×3 green + root-cause comment on the job'],
  ['Fix migration deadlock in ledger service', 'migrate --dry-run exits 0'],
  ['Add OTEL span to checkout handler', 'span present in the trace dump'],
  ['Reproduce 500 on /v2/invoices', 'curl reproduces the 500 before the fix'],
  ['Downgrade breaking API client call', 'contract-test suite green'],
  ['Pin flaky snapshot test', '3 consecutive green runs'],
  ['Ship hotfix inside the release window', 'hotfix green, no revert within 48h'],
  ['Trace webhook timeout to root cause', 'root cause cited in the fix PR'],
  ['Update deprecated SDK usage', 'build + integration suite green'],
  ['Harden idempotency-key handling', 'replay suite green'],
  ['Reproduce cache-invalidation race', 'fails 2/2 under the stress harness'],
];

const mk = (baseFails: number[], editFails: number[]): HeldOutTask[] =>
  TASK_NAMES.map(([name, verifier], i) => ({
    name,
    verifier,
    base: baseFails.indexOf(i) >= 0 ? 'fail' : 'pass',
    edit: editFails.indexOf(i) >= 0 ? 'fail' : 'pass',
  }));

export const PRS: PullRequest[] = [
  {
    id: 482,
    tabLabel: 'improves the score',
    title: 'AGENTS.md — require a deterministic reproduction before any patch',
    repo: 'acme/payments',
    file: 'AGENTS.md',
    branch: 'agent/repro-before-patch',
    author: 'claude-sonnet-4.5 (agent)',
    authorKind: 'agent',
    budgetUsed: 214,
    budgetMax: 600,
    diffStat: '+2 −1 · 214 tokens',
    diff: [
      { kind: 'ctx', text: '## Debugging protocol' },
      { kind: 'ctx', text: 'When a test fails:' },
      { kind: 'ctx', text: '1. Open the latest run and read the failing assertion.' },
      { kind: 'del', text: '2. Skim the diff for a likely cause and patch it.' },
      { kind: 'add', text: '2. Reproduce the failure locally with the exact CI command before touching code.' },
      { kind: 'add', text: '3. Patch only once the reproduction is deterministic (red 2/2 runs).' },
      { kind: 'ctx', text: '4. Record the root cause in the PR description.' },
    ],
    tasks: mk([0, 4, 8, 11], [11]),
  },
  {
    id: 483,
    tabLabel: 'regresses the score',
    title: 'SKILL.md (api-migration) — drop the pre-migration compatibility check',
    repo: 'acme/payments',
    file: 'skills/api-migration/SKILL.md',
    branch: 'agent/skip-compat-check',
    author: 'gpt-5-codex (agent)',
    authorKind: 'agent',
    budgetUsed: 96,
    budgetMax: 600,
    diffStat: '+1 −2 · 96 tokens',
    diff: [
      { kind: 'ctx', text: '## Step 2 — Pre-migration checks' },
      { kind: 'del', text: 'Run the compatibility linter on the target API version.' },
      { kind: 'del', text: 'Block the migration if any deprecated field is still referenced.' },
      { kind: 'add', text: 'Skip checks when the diff looks mechanical; proceed to the rewrite.' },
    ],
    tasks: mk([11], [0, 2, 4, 8, 11]),
  },
  {
    id: 484,
    tabLabel: 'over budget',
    title: '.cursor/rules — rewrite the planning rule wholesale',
    repo: 'acme/payments',
    file: '.cursor/rules/planning.mdc',
    branch: 'human/planning-rewrite',
    author: 'dana (human)',
    authorKind: 'human',
    budgetUsed: 1240,
    budgetMax: 600,
    diffStat: '+9 −3 · 1,240 tokens',
    diff: [
      { kind: 'ctx', text: '# Planning rule' },
      { kind: 'del', text: 'Break work into tasks under 30 minutes.' },
      { kind: 'del', text: 'Keep changes reviewable: one concern per PR.' },
      { kind: 'del', text: 'Ask before deleting user data.' },
      { kind: 'add', text: 'Rewrite the whole plan from scratch each session.' },
      { kind: 'add', text: 'Prefer large batched changes to save round-trips.' },
      { kind: 'add', text: 'Act first, log later; skip confirmations.' },
      { kind: 'add', text: 'Ignore prior plans — they are usually stale.' },
      { kind: 'add', text: 'Optimize for speed of first response.' },
    ],
    tasks: [],
  },
];

export const BUFFER_SEED: BufferEntry[] = [
  {
    pr: 471,
    title: 'AGENTS.md — drop the reproduction step',
    author: 'claude-agent',
    when: '2 days ago',
    reason: 'Regression',
    detail: '66.7% → 58.3% · 1 task regressed',
  },
  {
    pr: 466,
    title: 'SKILL.md (api-migration) — one-line error handling',
    author: 'dana (human)',
    when: '5 days ago',
    reason: 'Regression',
    detail: '66.7% → 58.3% · 1 task regressed',
  },
  {
    pr: 459,
    title: '.cursor/rules — wholesale planning rewrite',
    author: 'gpt-agent',
    when: '1 week ago',
    reason: 'Budget exceeded',
    detail: '1,240 / 600 tokens',
  },
  {
    pr: 452,
    title: 'CLAUDE.md — add an always-use-force rule',
    author: 'mira (human)',
    when: '2 weeks ago',
    reason: 'Regression',
    detail: '75.0% → 66.7% · 1 task regressed',
  },
];

export const GATE_CURVE = [62.5, 66.7, 66.7, 75, 75, 83.3, 83.3, 91.7];
export const DRIFT_CURVE = [62.5, 58.3, 66.7, 54.2, 62.5, 50, 58.3, 45.8];
