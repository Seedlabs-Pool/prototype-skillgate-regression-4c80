export type Result = 'pass' | 'fail';

export interface DiffLine {
  kind: 'ctx' | 'add' | 'del';
  text: string;
}

export interface ValTask {
  name: string;
  verifier: string;
  base: Result;
  cand: Result;
}

export interface PullRequest {
  num: number;
  title: string;
  author: string;
  kind: 'human' | 'agent';
  file: string;
  branch: string;
  diff: DiffLine[];
  tokens: number;
  budget: number;
  basePass: number;
  candPass: number;
  total: number;
  tasks: ValTask[];
  verdict: 'pass' | 'fail';
  reasons: string[];
  without: string;
}

export const pct = (n: number, t: number): string => ((100 * n) / t).toFixed(1);

export const PRS: PullRequest[] = [
  {
    num: 412,
    title: 'Tighten escalation rule for flaky triage',
    author: 'maya-chen',
    kind: 'human',
    file: 'skills/triage-pr/SKILL.md',
    branch: 'skill/tighten-escalation',
    diff: [
      { kind: 'ctx', text: '## Escalation' },
      { kind: 'ctx', text: 'If a build fails, attach the failing job log to the triage ticket.' },
      { kind: 'del', text: 'If the build fails twice in a row, page the on-call engineer.' },
      { kind: 'add', text: 'If the same test fails twice in a row, open a SEV-3 ticket,' },
      { kind: 'add', text: 'link the last passing SHA, and page the owning team only' },
      { kind: 'add', text: 'after a third failure. Never page platform on-call for' },
      { kind: 'add', text: 'suspected test flakes.' },
      { kind: 'ctx', text: '## Tools' },
      { kind: 'ctx', text: 'Use `gh run view` and `gh api` for CI inspection.' },
    ],
    tokens: 96,
    budget: 120,
    basePass: 20,
    candPass: 23,
    total: 28,
    verdict: 'pass',
    tasks: [
      { name: 'Route build failure to owning team', verifier: 'exact owner match', base: 'pass', cand: 'pass' },
      { name: 'Label stale PRs older than 30 days', verifier: 'label-set equality', base: 'fail', cand: 'pass' },
      { name: 'Triage flaky test vs product bug', verifier: 'deterministic rubric v3', base: 'fail', cand: 'pass' },
      { name: 'Summarize nightly diff for release notes', verifier: 'JSON schema check', base: 'pass', cand: 'pass' },
      { name: 'Escalate security advisory to on-call', verifier: 'path-prefix assertion', base: 'fail', cand: 'pass' },
      { name: 'Deduplicate crash signatures', verifier: 'regex on signature', base: 'pass', cand: 'pass' },
      { name: 'Assign reviewer via CODEOWNERS', verifier: 'exact owner match', base: 'pass', cand: 'pass' },
      { name: 'Draft rollback plan for bad deploy', verifier: 'deterministic rubric v3', base: 'pass', cand: 'pass' },
    ],
    reasons: [
      'Held-out score strictly improved: 71.4% → 82.1% (+10.7 pts)',
      'Edit within learning-rate budget: 96 / 120 changed tokens',
    ],
    without:
      'This edit still merges — but nothing proves it helped, and the next self-revision can silently undo it.',
  },
  {
    num: 413,
    title: 'Self-revision: compress runbook for brevity',
    author: 'atlas-agent',
    kind: 'agent',
    file: 'CLAUDE.md',
    branch: 'agent/self-revision-17',
    diff: [
      { kind: 'ctx', text: '# Working conventions in this repo' },
      { kind: 'del', text: 'Before closing a ticket, reproduce the failure locally and' },
      { kind: 'del', text: 'attach the reproduction script. Always link the failing CI' },
      { kind: 'del', text: 'job, the owning team, and the last passing SHA. When' },
      { kind: 'del', text: 'triaging, classify the failure as product bug, test flake,' },
      { kind: 'del', text: 'or infra issue, and route per the escalation table.' },
      { kind: 'add', text: 'Keep triage short. Close tickets fast.' },
      { kind: 'ctx', text: '## Escalation table' },
      { kind: 'del', text: '| product bug | owning team |' },
      { kind: 'del', text: '| test flake  | quarantine   |' },
      { kind: 'add', text: 'Route everything to platform on-call.' },
    ],
    tokens: 412,
    budget: 120,
    basePass: 20,
    candPass: 18,
    total: 28,
    verdict: 'fail',
    tasks: [
      { name: 'Route build failure to owning team', verifier: 'exact owner match', base: 'pass', cand: 'fail' },
      { name: 'Label stale PRs older than 30 days', verifier: 'label-set equality', base: 'fail', cand: 'fail' },
      { name: 'Triage flaky test vs product bug', verifier: 'deterministic rubric v3', base: 'fail', cand: 'pass' },
      { name: 'Summarize nightly diff for release notes', verifier: 'JSON schema check', base: 'pass', cand: 'fail' },
      { name: 'Escalate security advisory to on-call', verifier: 'path-prefix assertion', base: 'fail', cand: 'fail' },
      { name: 'Deduplicate crash signatures', verifier: 'regex on signature', base: 'pass', cand: 'pass' },
      { name: 'Assign reviewer via CODEOWNERS', verifier: 'exact owner match', base: 'pass', cand: 'pass' },
      { name: 'Draft rollback plan for bad deploy', verifier: 'deterministic rubric v3', base: 'pass', cand: 'fail' },
    ],
    reasons: [
      'Held-out score regressed: 71.4% → 64.3% (−7.1 pts)',
      'Learning-rate budget exceeded: 412 / 120 changed tokens',
    ],
    without:
      'This self-revision merges silently — the compressed runbook ships, and triage quality decays run by run.',
  },
  {
    num: 415,
    title: 'Quarantine flaky test before rerun',
    author: 'd-okoye',
    kind: 'human',
    file: 'skills/triage-pr/SKILL.md',
    branch: 'skill/quarantine-before-rerun',
    diff: [
      { kind: 'ctx', text: '## Rerun policy' },
      { kind: 'ctx', text: 'Rerun a failed job once before triaging deeper.' },
      { kind: 'add', text: 'Before any rerun, move the test to `quarantine/` and note' },
      { kind: 'add', text: 'the last passing SHA in the ticket so flakes stay' },
      { kind: 'add', text: 'traceable.' },
      { kind: 'ctx', text: '## Tools' },
    ],
    tokens: 34,
    budget: 120,
    basePass: 23,
    candPass: 24,
    total: 28,
    verdict: 'pass',
    tasks: [
      { name: 'Route build failure to owning team', verifier: 'exact owner match', base: 'pass', cand: 'pass' },
      { name: 'Label stale PRs older than 30 days', verifier: 'label-set equality', base: 'pass', cand: 'pass' },
      { name: 'Triage flaky test vs product bug', verifier: 'deterministic rubric v3', base: 'pass', cand: 'pass' },
      { name: 'Detect circular dependency in lockfile', verifier: 'graph reachability check', base: 'fail', cand: 'pass' },
      { name: 'Escalate security advisory to on-call', verifier: 'path-prefix assertion', base: 'pass', cand: 'pass' },
      { name: 'Deduplicate crash signatures', verifier: 'regex on signature', base: 'pass', cand: 'pass' },
      { name: 'Assign reviewer via CODEOWNERS', verifier: 'exact owner match', base: 'pass', cand: 'pass' },
      { name: 'Draft rollback plan for bad deploy', verifier: 'deterministic rubric v3', base: 'pass', cand: 'pass' },
    ],
    reasons: [
      'Held-out score strictly improved: 82.1% → 85.7% (+3.6 pts)',
      'Edit within learning-rate budget: 34 / 120 changed tokens',
    ],
    without:
      'Small wins like this are indistinguishable from noise in review — the held-out set makes the gain legible.',
  },
];

export const BUFFER = [
  {
    pr: 381,
    edit: 'Drop the CODEOWNERS assignment step',
    file: 'skills/triage-pr/SKILL.md',
    by: 'atlas-agent',
    when: '4 days ago',
    delta: -9.5,
    tokens: 210,
  },
  {
    pr: 389,
    edit: 'Rewrite triage runbook as a bullet summary',
    file: 'skills/triage-pr/SKILL.md',
    by: 'maya-chen',
    when: '3 days ago',
    delta: -4.8,
    tokens: 388,
  },
  {
    pr: 402,
    edit: 'Remove escalation examples “for brevity”',
    file: 'CLAUDE.md',
    by: 'atlas-agent',
    when: 'yesterday',
    delta: -12.1,
    tokens: 143,
  },
  {
    pr: 407,
    edit: 'Swap verifier rubric v2 for v1',
    file: 'verifiers/triage.yaml',
    by: 'd-okoye',
    when: '6 hours ago',
    delta: -6.4,
    tokens: 27,
  },
];
