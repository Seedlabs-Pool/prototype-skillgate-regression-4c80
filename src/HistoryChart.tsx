import { CURVE } from './data';

const W = 640;
const H = 280;
const L = 46;
const R = 18;
const T = 20;
const B = 40;
const Y_MIN = 30;
const Y_MAX = 80;

function xAt(i: number, n: number): number {
  return L + (i * (W - L - R)) / (n - 1);
}

function yAt(v: number): number {
  return T + ((Y_MAX - v) * (H - T - B)) / (Y_MAX - Y_MIN);
}

export function HistoryChart() {
  const n = CURVE.gated.length;
  const line = (arr: number[]) =>
    arr.map((v, i) => xAt(i, n).toFixed(1) + ',' + yAt(v).toFixed(1)).join(' ');
  const lastX = xAt(n - 1, n);
  const gY = yAt(CURVE.gated[n - 1]);
  const uY = yAt(CURVE.ungated[n - 1]);

  return (
    <figure className='chart-card'>
      <svg
        viewBox={'0 0 ' + W + ' ' + H}
        role='img'
        aria-label='Held-out skill score across 14 merges. With SkillGate the score rises monotonically from 40 percent to 72 percent. Without the gate, self-revision drifts between 37 and 50 percent.'
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {[40, 60, 80].map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={yAt(t)} y2={yAt(t)} stroke='#1D2A44' strokeWidth='1' />
            <text x={L - 8} y={yAt(t) + 4} textAnchor='end' fontSize='12' fill='#7E90AC'>
              {t}
            </text>
          </g>
        ))}
        <text
          x='12'
          y={H / 2}
          transform={'rotate(-90 12 ' + H / 2 + ')'}
          textAnchor='middle'
          fontSize='12'
          fill='#7E90AC'
        >
          held-out score %
        </text>
        {[0, 6, n - 1].map((i) => (
          <text key={i} x={xAt(i, n)} y={H - 14} textAnchor='middle' fontSize='12' fill='#7E90AC'>
            merge #{i + 1}
          </text>
        ))}
        <polyline
          points={line(CURVE.ungated)}
          fill='none'
          stroke='#F87171'
          strokeWidth='2'
          strokeDasharray='5 5'
          strokeLinecap='round'
        />
        <polyline
          points={line(CURVE.gated)}
          fill='none'
          stroke='#4ADE80'
          strokeWidth='2.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        {CURVE.gated.map((v, i) => (
          <circle key={i} cx={xAt(i, n)} cy={yAt(v)} r='2.6' fill='#4ADE80' />
        ))}
        <circle cx={lastX} cy={uY} r='4' fill='#F87171' />
        <text x={lastX - 8} y={gY - 12} textAnchor='end' fontSize='13' fontWeight='700' fill='#4ADE80'>
          72% — monotone
        </text>
        <text x={lastX - 8} y={uY + 22} textAnchor='end' fontSize='13' fontWeight='700' fill='#F87171'>
          46% — drifting
        </text>
      </svg>
      <div className='legend'>
        <span className='lg'>
          <span className='lg-line lg-gate' /> with SkillGate — accept only strict improvements
        </span>
        <span className='lg'>
          <span className='lg-line lg-drift' /> unregulated self-revision
        </span>
      </div>
      <figcaption className='chart-cap'>
        Same repository, same stream of proposed skill edits, 14 merges. The only difference is
        the acceptance rule.
      </figcaption>
    </figure>
  );
}
