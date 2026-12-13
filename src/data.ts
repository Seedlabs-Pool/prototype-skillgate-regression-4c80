export type Verifier = 'exact-match' | 'unit-tests' | 'json-schema' | 'lint-clean' | 'build-pass';

export interface TaskScore {
  task: string;
  verifier: Verifier;
  before: number;
  after: number;
}

export type DiffKind = 'hunk' | 'ctx' | 'add' | 'del';

export interface DiffLine {
  kind: DiffKind;
  text: string;
}

export interface PullRequest {
  id: number;
  title: string;
  author: string;
  authorKind: 'human' | 'agent';
  branch: string;
  file: string;
  editKind: string;
  fileTokens: number;
  editTokens: number;
  budgetPct: number;
  diff: DiffLine[];
  tasks: TaskScore[];
  blockedReason: string;
}

export interface BufferEntry {
  id: number;
  title: string;
  file: string;
  delta: number;
  when: string;
  note: string;
}

export const REPO = 'acme/agent-runbook';

export const PULL_REQUESTS: PullRequest[] = [
  {
    id: 142,
    title: 'Tighten the issue-triage instruction in AGENTS.md',
    author: 'priya-m',
    authorKind: 'human',
    branch: 'triage/tighten-labels',
    file: 'AGENTS.md',
    editKind: 'replace · 4 lines',
    fileTokens: 2900,
    editTokens: 55,
    budgetPct: 8,
    diff: [
      { kind: 'hunk', text: '@@ -18,7 +18,7 @@ Issue triage' },
      { kind: 'ctx', text: '## Issue triage' },
      { kind: 'ctx', text: '' },
      { kind: 'del', text: 'When a new issue arrives, read it and assign the most plausible label.' },
      { kind: 'add', text: 'When a new issue arrives, read the title and the first comment, then assign' },
      { kind: 'add', text: 'exactly one label from `.github/label-taxonomy.yml`. If two labels fit,' },
      { kind: 'add', text: 'choose the narrower one.' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: '## CI failures' },
    ],
    tasks: [
      { task: 'Reproduce a failing CI job from the log tail', verifier: 'unit-tests', before: 0.62, after: 0.71 },
      { task: 'Triage an inbound issue into the right label', verifier: 'exact-match', before: 0.78, after: 0.83 },
      { task: 'Draft a changelog entry from merged PRs', verifier: 'lint-clean', before: 0.7, after: 0.74 },
      { task: 'Answer: where is the rate limit configured?', verifier: 'exact-match', before: 0.66, after: 0.69 },
      { task: 'Refactor a legacy webhook to the v2 API', verifier: 'unit-tests', before: 0.55, after: 0.58 },
      { task: 'Regenerate SDK snippets after a proto change', verifier: 'build-pass', before: 0.81, after: 0.84 },
    ],
    blockedReason: '',
  },
  {
    id: 143,
    title: 'Rewrite web-repro skill as an end-to-end playbook',
    author: 'skill-opt run 118 (self-revision)',
    authorKind: 'agent',
    branch: 'skill-opt/run-118',
    file: 'skills/web-repro/SKILL.md',
    editKind: 'rewrite · 11 lines',
    fileTokens: 1850,
    editTokens: 263,
    budgetPct: 8,
    diff: [
      { kind: 'hunk', text: '@@ -1,28 +1,24 @@ metadata' },
      { kind: 'del', text: 'name: web-repro' },
      { kind: 'add', text: 'name: web-repro-v2' },
      { kind: 'del', text: 'description: Reproduce web bugs from a stack trace.' },
      { kind: 'add', text: 'description: End-to-end debugging playbook. Own the whole incident:' },
      { kind: 'add', text: 'reproduce, bisect, patch, and verify with Playwright screenshots.' },
      { kind: 'ctx', text: '---' },
      { kind: 'ctx', text: '## Steps' },
      { kind: 'del', text: '1. Copy the trace into the repro sandbox and reduce it.' },
      { kind: 'add', text: '1. Ask the reporter for a screen recording before touching code.' },
      { kind: 'ctx', text: '2. Narrow to the smallest failing case.' },
      { kind: 'del', text: '3. Verify the fix with `pnpm test:web`.' },
      { kind: 'add', text: '3. Verify with screenshots attached to the PR description.' },
      { kind: 'del', text: 'Never guess at a root cause; cite the failing line.' },
      { kind: 'add', text: 'Trust your first instinct. Speed matters more than citations.' },
    ],
    tasks: [
      { task: 'Reproduce a failing CI job from the log tail', verifier: 'unit-tests', before: 0.64, after: 0.66 },
      { task: 'Triage an inbound issue into the right label', verifier: 'exact-match', before: 0.79, after: 0.8 },
      { task: 'Draft a changelog entry from merged PRs', verifier: 'lint-clean', before: 0.71, after: 0.72 },
      { task: 'Answer: where is the rate limit configured?', verifier: 'exact-match', before: 0.67, after: 0.68 },
      { task: 'Refactor a legacy webhook to the v2 API', verifier: 'unit-tests', before: 0.56, after: 0.57 },
      { task: 'Regenerate SDK snippets after a proto change', verifier: 'build-pass', before: 0.82, after: 0.83 },
    ],
    blockedReason: 'A rewrite this large is a step size the gate refuses: split it into bounded add/delete/replace edits and rescore each one.',
  },
  {
    id: 144,
    title: 'Always run the full test suite before answering',
    author: 'dana-k',
    authorKind: 'human',
    branch: 'rules/always-test-first',
    file: '.cursor/rules/testing.mdc',
    editKind: 'add · 3 lines',
    fileTokens: 640,
    editTokens: 15,
    budgetPct: 8,
    diff: [
      { kind: 'hunk', text: '@@ -12,6 +12,9 @@ Grounding rules' },
      { kind: 'ctx', text: 'Cite the file and line for every claim you make.' },
      { kind: 'ctx', text: '' },
      { kind: 'add', text: 'Before answering any question, run the full test suite with `pnpm test`' },
      { kind: 'add', text: 'and paste the tail of the output in your answer — even if the' },
      { kind: 'add', text: 'question is about documentation only.' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: '## Refactors' },
    ],
    tasks: [
      { task: 'Answer: where is the rate limit configured?', verifier: 'exact-match', before: 0.72, after: 0.61 },
      { task: 'Triage an inbound issue into the right label', verifier: 'exact-match', before: 0.8, after: 0.74 },
      { task: 'Draft a changelog entry from merged PRs', verifier: 'lint-clean', before: 0.73, after: 0.7 },
      { task: 'Reproduce a failing CI job from the log tail', verifier: 'unit-tests', before: 0.65, after: 0.64 },
      { task: 'Refactor a legacy webhook to the v2 API', verifier: 'unit-tests', before: 0.58, after: 0.56 },
      { task: 'Regenerate SDK snippets after a proto change', verifier: 'build-pass', before: 0.83, after: 0.81 },
    ],
    blockedReason: 'The new rule makes the agent run `pnpm test` before every answer, burning the token budget on documentation questions and slowing triage tasks.',
  },
];

export const meanBefore = (pr: PullRequest) => pr.tasks.reduce((s, t) => s + t.before, 0) / pr.tasks.length;
export const meanAfter = (pr: PullRequest) => pr.tasks.reduce((s, t) => s + t.after, 0) / pr.tasks.length;
export const budgetUsedPct = (pr: PullRequest) => (pr.editTokens / pr.fileTokens) * 100;
export const improves = (pr: PullRequest) => meanAfter(pr) > meanBefore(pr) + 1e-9;
export const withinBudget = (pr: PullRequest) => budgetUsedPct(pr) <= pr.budgetPct;
export const passes = (pr: PullRequest) => improves(pr) && withinBudget(pr);

export const BUFFER_SEED: BufferEntry[] = [
  {
    id: 131,
    title: 'Loosen the citation rule in AGENTS.md',
    file: 'AGENTS.md',
    delta: -5.2,
    when: '3 weeks ago',
    note: 'The agent stopped citing file:line — the exact-match verifier failed on 4 of 6 held-out tasks.',
  },
  {
    id: 118,
    title: 'Replace triage examples with shorter ones',
    file: 'AGENTS.md',
    delta: -1.1,
    when: '5 weeks ago',
    note: 'Fewer examples narrowed the label taxonomy the agent considered; borderline issues were mislabeled.',
  },
  {
    id: 104,
    title: 'Add a motivational preamble to the skill package',
    file: 'skills/web-repro/SKILL.md',
    delta: -6.8,
    when: '2 months ago',
    note: 'Pure token cost: the preamble consumed context on every task and the unit-test pass rate dropped across the board.',
  },
];
