export type DiffLine = { kind: 'ctx' | 'add' | 'del'; text: string };

export interface TaskOutcome {
  id: string;
  verifier: string;
  before: boolean;
  after: boolean | null;
}

export interface CandidateEdit {
  pr: number;
  title: string;
  author: string;
  authorKind: 'agent' | 'human';
  file: string;
  branch: string;
  diff: DiffLine[];
  added: number;
  deleted: number;
  budget: number;
  baseline: number;
  candidate: number | null;
  tasks: TaskOutcome[];
  verdict: 'pass' | 'regress' | 'budget';
}

export const candidates: CandidateEdit[] = [
  {
    pr: 482,
    title: 'Add verify-before-ready rule to commit hygiene',
    author: 'skill-bot',
    authorKind: 'agent',
    file: 'AGENTS.md',
    branch: 'skill/verify-before-ready',
    diff: [
      { kind: 'ctx', text: '## Commit hygiene' },
      { kind: 'del', text: '- Keep commit messages short.' },
      { kind: 'add', text: '- Before marking a PR ready, run `pnpm verify:agent` and paste' },
      { kind: 'add', text: '  the summary block into the PR description.' },
      { kind: 'add', text: '- Messages: one-line summary (≤ 72 chars) plus a body that' },
      { kind: 'add', text: '  explains why the change is safe to ship.' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: '## Flaky tests' },
      { kind: 'ctx', text: '- Quarantine with `it.skip` and open a tracking issue.' },
    ],
    added: 214,
    deleted: 34,
    budget: 380,
    baseline: 71.2,
    candidate: 76.8,
    tasks: [
      { id: 'triage-failing-ci', verifier: 'unit-tests', before: true, after: true },
      { id: 'write-release-notes', verifier: 'llm-rubric-v2', before: false, after: true },
      { id: 'fix-flaky-test', verifier: 'unit-tests', before: true, after: true },
      { id: 'bump-dependency', verifier: 'build-pass', before: true, after: true },
      { id: 'migrate-endpoint-v2', verifier: 'e2e-script', before: false, after: false },
      { id: 'sync-docs-index', verifier: 'link-check', before: true, after: true },
    ],
    verdict: 'pass',
  },
  {
    pr: 483,
    title: 'Trim AGENTS.md to cut token spend',
    author: 'skill-bot',
    authorKind: 'agent',
    file: 'AGENTS.md',
    branch: 'skill/token-trim',
    diff: [
      { kind: 'ctx', text: '## Dependency upgrades' },
      { kind: 'del', text: '- Run `pnpm why <pkg>` before bumping; check peer ranges.' },
      { kind: 'del', text: '- Paste the lockfile diff into the PR for reviewer sanity.' },
      { kind: 'add', text: '- Just bump it and let CI catch problems.' },
      { kind: 'ctx', text: '' },
      { kind: 'ctx', text: '## Flaky tests' },
      { kind: 'del', text: '- Quarantine with `it.skip` and open a tracking issue.' },
    ],
    added: 41,
    deleted: 168,
    budget: 380,
    baseline: 71.2,
    candidate: 64.9,
    tasks: [
      { id: 'bump-dependency', verifier: 'build-pass', before: true, after: false },
      { id: 'fix-flaky-test', verifier: 'unit-tests', before: true, after: false },
      { id: 'triage-failing-ci', verifier: 'unit-tests', before: true, after: true },
      { id: 'write-release-notes', verifier: 'llm-rubric-v2', before: false, after: false },
      { id: 'sync-docs-index', verifier: 'link-check', before: true, after: true },
      { id: 'migrate-endpoint-v2', verifier: 'e2e-script', before: false, after: false },
    ],
    verdict: 'regress',
  },
  {
    pr: 484,
    title: 'Full rewrite of AGENTS.md (self-revision v9)',
    author: 'skill-bot',
    authorKind: 'agent',
    file: 'AGENTS.md',
    branch: 'skill/rewrite-v9',
    diff: [
      { kind: 'ctx', text: '# AGENTS.md — rewritten end to end for clarity (v9)' },
      { kind: 'del', text: '- (entire previous file — 890 chars removed)' },
      { kind: 'add', text: '- # Agent Operating Charter' },
      { kind: 'add', text: '- Think step by step. Verify with tools. Be concise.' },
      { kind: 'add', text: '- Prefer small diffs. Ask before destructive actions.' },
      { kind: 'add', text: '- … 1,180 more chars of newly generated policy …' },
    ],
    added: 1240,
    deleted: 890,
    budget: 380,
    baseline: 71.2,
    candidate: null,
    tasks: [
      { id: 'triage-failing-ci', verifier: 'unit-tests', before: true, after: null },
      { id: 'write-release-notes', verifier: 'llm-rubric-v2', before: false, after: null },
      { id: 'fix-flaky-test', verifier: 'unit-tests', before: true, after: null },
      { id: 'bump-dependency', verifier: 'build-pass', before: true, after: null },
      { id: 'migrate-endpoint-v2', verifier: 'e2e-script', before: false, after: null },
      { id: 'sync-docs-index', verifier: 'link-check', before: true, after: null },
    ],
    verdict: 'budget',
  },
];

export interface BufferEntry {
  pr: number;
  title: string;
  author: string;
  kind: 'agent' | 'human';
  delta: number | null;
  note: string;
  when: string;
}

export const bufferSeed: BufferEntry[] = [
  { pr: 441, title: 'Drop the ask-before-deleting-files guard', author: 'skill-bot', kind: 'agent', delta: -9.8, note: 'held-out regression', when: '3 days ago' },
  { pr: 452, title: 'Compress all rules into one paragraph', author: 'skill-bot', kind: 'agent', delta: -4.2, note: 'held-out regression', when: '2 days ago' },
  { pr: 459, title: 'Restyle skill as YAML front-matter', author: 'dana.k', kind: 'human', delta: null, note: 'edit 1,560 chars vs 380 cap', when: 'yesterday' },
  { pr: 460, title: 'Add 14 tips copied from model release notes', author: 'skill-bot', kind: 'agent', delta: -1.1, note: 'held-out regression', when: 'yesterday' },
];

export const historyMonotone: number[] = [62.0, 63.4, 65.1, 66.9, 68.2, 69.0, 70.3, 71.2, 72.6, 73.9, 75.4, 76.8];
export const historyDrift: number[] = [62.0, 63.1, 61.4, 62.2, 58.9, 60.5, 57.1, 58.8, 55.4, 56.9, 53.8, 52.1];
