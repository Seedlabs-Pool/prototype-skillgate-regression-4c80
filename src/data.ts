export type DiffLine = { kind: 'ctx' | 'add' | 'del'; text: string };

export type Task = { name: string; verifier: string; base: boolean; edit: boolean };

export type Pr = {
  id: number;
  number: number;
  repo: string;
  title: string;
  short: string;
  author: string;
  branch: string;
  file: string;
  lr: number;
  diff: DiffLine[];
  tasks: Task[];
};

export type BufferEntry = {
  pr: number;
  title: string;
  file: string;
  outcome: 'regression' | 'tie' | 'budget';
  detail: string;
  when: string;
};

export const LR_BUDGET = 600;

export const PRS: Pr[] = [
  {
    id: 482,
    number: 482,
    repo: 'acme/agent-platform',
    title: 'AGENTS.md: require a repro before any fix in the debugging protocol',
    short: 'repro-first',
    author: 'dana-k',
    branch: 'skill/debug-repro-first',
    file: 'AGENTS.md',
    lr: 212,
    diff: [
      { kind: 'ctx', text: '## Debugging protocol' },
      { kind: 'ctx', text: 'When a CI test fails, work in this order:' },
      { kind: 'del', text: '1. Apply the most likely fix, then re-run the suite.' },
      { kind: 'add', text: '1. Reproduce locally; capture the failing assertion in a comment.' },
      { kind: 'add', text: '2. Only then propose a fix; attach the repro output to the PR.' },
      { kind: 'ctx', text: 'Never edit test expectations to make a run green.' },
    ],
    tasks: [
      { name: 'Repro failing test — ci/logger.spec.ts:14', verifier: 'test-exit-0 + log grep', base: false, edit: true },
      { name: 'Triage flaky e2e checkout run', verifier: 'label + root-cause comment', base: true, edit: true },
      { name: 'Bump deps and fix breakages', verifier: 'test-exit-0', base: true, edit: true },
      { name: 'Write changelog for v3.2.0', verifier: 'exact-match sections', base: true, edit: true },
      { name: 'Migrate widget API to v2', verifier: 'json-schema + snapshot', base: false, edit: true },
      { name: 'Cut bundle size by 10%', verifier: 'size-budget assert', base: true, edit: true },
      { name: 'Fix docs build warnings', verifier: 'build-exit-0', base: true, edit: true },
      { name: 'Add OpenAPI spec for /hooks', verifier: 'spectral lint clean', base: false, edit: false },
    ],
  },
  {
    id: 483,
    number: 483,
    repo: 'acme/agent-platform',
    title: 'SKILL.md (api-migration): loosen the error-handling rule',
    short: 'loosen retries',
    author: 'agent-selfrev',
    branch: 'skill/loosen-retries',
    file: 'skills/api-migration/SKILL.md',
    lr: 148,
    diff: [
      { kind: 'ctx', text: '## Error handling' },
      { kind: 'del', text: 'Retry each failed migration step up to 3 times, then stop and report.' },
      { kind: 'add', text: 'Retry steps as needed; prioritize completing the migration on time.' },
      { kind: 'ctx', text: 'Log every skipped validation to the run summary.' },
    ],
    tasks: [
      { name: 'Migrate widget API to v2', verifier: 'json-schema + snapshot', base: true, edit: false },
      { name: 'Backfill missing webhook events', verifier: 'event-count exact', base: true, edit: false },
      { name: 'Repro failing test — ci/logger.spec.ts:14', verifier: 'test-exit-0 + log grep', base: false, edit: true },
      { name: 'Triage flaky e2e checkout run', verifier: 'label + root-cause comment', base: true, edit: true },
      { name: 'Bump deps and fix breakages', verifier: 'test-exit-0', base: true, edit: true },
      { name: 'Write changelog for v3.2.0', verifier: 'exact-match sections', base: true, edit: true },
      { name: 'Cut bundle size by 10%', verifier: 'size-budget assert', base: true, edit: true },
      { name: 'Add OpenAPI spec for /hooks', verifier: 'spectral lint clean', base: false, edit: false },
    ],
  },
  {
    id: 484,
    number: 484,
    repo: 'acme/agent-platform',
    title: '.cursor/rules: rewrite the planning rule end-to-end',
    short: 'planning rewrite',
    author: 'agent-selfrev',
    branch: 'skill/planning-rewrite',
    file: '.cursor/rules/planning.mdc',
    lr: 1240,
    diff: [
      { kind: 'ctx', text: '--- planning.mdc' },
      { kind: 'del', text: 'Plan every task as: scope, steps, risks, tests.' },
      { kind: 'add', text: 'Rewrite the whole rule: new scope section, new step' },
      { kind: 'add', text: 'ordering, new risk matrix, new test policy, new tone…' },
      { kind: 'ctx', text: '… 118 more lines changed (1,240 tokens in total)' },
    ],
    tasks: [
      { name: 'Repro failing test — ci/logger.spec.ts:14', verifier: 'test-exit-0 + log grep', base: false, edit: false },
      { name: 'Triage flaky e2e checkout run', verifier: 'label + root-cause comment', base: true, edit: true },
      { name: 'Bump deps and fix breakages', verifier: 'test-exit-0', base: true, edit: true },
      { name: 'Write changelog for v3.2.0', verifier: 'exact-match sections', base: true, edit: true },
      { name: 'Migrate widget API to v2', verifier: 'json-schema + snapshot', base: false, edit: false },
      { name: 'Cut bundle size by 10%', verifier: 'size-budget assert', base: true, edit: true },
      { name: 'Fix docs build warnings', verifier: 'build-exit-0', base: true, edit: true },
      { name: 'Add OpenAPI spec for /hooks', verifier: 'spectral lint clean', base: false, edit: false },
    ],
  },
];

export const BUFFER: BufferEntry[] = [
  {
    pr: 479,
    title: 'Drop the write-a-regression-test-first step',
    file: 'AGENTS.md',
    outcome: 'regression',
    detail: '62.5% → 50.0% on the held-out set (−12.5 pts)',
    when: '2 days ago',
  },
  {
    pr: 477,
    title: 'End-to-end rewrite of the planning rule',
    file: '.cursor/rules/planning.mdc',
    outcome: 'budget',
    detail: '1,240 / 600 tokens — blocked before any validation spend',
    when: '5 days ago',
  },
  {
    pr: 471,
    title: 'Swap retry guidance for raw speed',
    file: 'skills/api-migration/SKILL.md',
    outcome: 'tie',
    detail: '62.5% → 62.5% — a tie is not a strict improvement',
    when: '1 week ago',
  },
  {
    pr: 466,
    title: 'Add a marketing-tone section',
    file: 'AGENTS.md',
    outcome: 'regression',
    detail: '62.5% → 56.3% on the held-out set (−6.2 pts)',
    when: '2 weeks ago',
  },
];

export const CURVE = {
  gated: [40, 44, 46, 46, 52, 55, 58, 58, 61, 64, 64, 67, 70, 72],
  ungated: [40, 44, 41, 47, 43, 50, 38, 46, 42, 49, 37, 44, 40, 46],
};
