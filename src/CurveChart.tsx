const GATE = [62.5, 66.1, 71.4, 71.4, 78.6, 78.6, 82.1, 82.1, 85.7, 89.3];
const DRIFT = [62.5, 71.4, 64.3, 58.9, 66.1, 53.6, 60.7, 48.2, 55.4, 44.6];

export default function CurveChart() {
  const W = 680;
  const H = 310;
  const L = 50;
  const R = 20;
  const T = 22;
  const B = 46;
  const yMin = 40;
  const yMax = 95;
  const n = GATE.length;

  const x = (i: number) => L + (i * (W - L - R)) / (n - 1);
  const y = (v: number) => T + ((yMax - v) / (yMax - yMin)) * (H - T - B);
  const path = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Held-out skill score across ten merge attempts. With SkillGate the curve rises monotonically from 62.5% to 89.3%; with unreviewed self-revision it drifts down to 44.6%."
      >
        {[40, 50, 60, 70, 80, 90].map((g) => (
          <g key={g}>
            <line className="grid" x1={L} x2={W - R} y1={y(g)} y2={y(g)} />
            <text className="axis-y" x={L - 9} y={y(g) + 4} textAnchor="end">
              {g}%
            </text>
          </g>
        ))}
        {GATE.map((_, i) => (
          <text key={i} className="axis-x" x={x(i)} y={H - B + 20} textAnchor="middle">
            m{i}
          </text>
        ))}
        <text
          className="axis-title"
          x={L + (W - L - R) / 2}
          y={H - 6}
          textAnchor="middle"
        >
          merge attempts on the skill file
        </text>
        <path className="ln-drift" d={path(DRIFT)} />
        <path className="ln-gate" d={path(GATE)} />
        {GATE.map((v, i) => (
          <circle
            key={i}
            className={i > 0 && v === GATE[i - 1] ? 'pt-plateau' : 'pt-gate'}
            cx={x(i)}
            cy={y(v)}
            r={4.2}
          />
        ))}
        <text className="end-label good" x={x(9) - 8} y={y(89.3) - 12} textAnchor="end">
          89.3% · monotone
        </text>
        <text className="end-label bad" x={x(9) - 8} y={y(44.6) + 20} textAnchor="end">
          44.6% · drift
        </text>
      </svg>
      <div className="legend">
        <span className="lg">
          <span className="sw" /> with SkillGate — merge gated
        </span>
        <span className="lg">
          <span className="sw sw-drift" /> unreviewed self-revision
        </span>
        <span className="lg">
          <span className="sw sw-plateau" /> plateau = edit rejected, buffered
        </span>
      </div>
    </div>
  );
}
