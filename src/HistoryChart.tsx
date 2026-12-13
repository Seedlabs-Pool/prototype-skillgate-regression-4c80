import { DRIFT_CURVE, GATE_CURVE } from './data';

const W = 640;
const H = 250;
const X0 = 46;
const X1 = W - 16;
const Y0 = 14;
const Y1 = H - 34;
const VMIN = 40;
const VMAX = 100;

export default function HistoryChart() {
  const n = GATE_CURVE.length;
  const gx = (i: number) => X0 + (i / (n - 1)) * (X1 - X0);
  const gy = (v: number) => Y1 - ((v - VMIN) / (VMAX - VMIN)) * (Y1 - Y0);
  const path = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'}${gx(i).toFixed(1)} ${gy(v).toFixed(1)}`).join(' ');
  const area = `${path(GATE_CURVE)} L${gx(n - 1).toFixed(1)} ${Y1} L${gx(0).toFixed(1)} ${Y1} Z`;
  const grid = [40, 60, 80, 100];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role='img'
      aria-label='Line chart: held-out skill score across eight merges. With SkillGate the score rises monotonically from 62.5 to 91.7 percent. Without the gate, self-revision drifts down to 45.8 percent.'
    >
      {grid.map(g => (
        <g key={g}>
          <line x1={X0} x2={X1} y1={gy(g)} y2={gy(g)} stroke='#1E2A44' strokeWidth='1' />
          <text x={X0 - 9} y={gy(g) + 4} textAnchor='end' fontSize='11' fill='#9DAEC4'>{g}%</text>
        </g>
      ))}
      <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke='#2A3A5E' strokeWidth='1' />
      {GATE_CURVE.map((_, i) => (
        <text key={i} x={gx(i)} y={H - 12} textAnchor='middle' fontSize='11' fill='#8FA3BD'>M{i + 1}</text>
      ))}
      <path d={area} fill='rgba(61,220,151,0.08)' stroke='none' />
      <path d={path(DRIFT_CURVE)} fill='none' stroke='#FF7A7A' strokeWidth='2' strokeDasharray='5 5' opacity='0.9' />
      <path d={path(GATE_CURVE)} fill='none' stroke='#3DDC97' strokeWidth='2.5' strokeLinejoin='round' strokeLinecap='round' />
      {DRIFT_CURVE.map((v, i) => (
        <circle key={'d' + i} cx={gx(i)} cy={gy(v)} r='2.6' fill='#FF7A7A' />
      ))}
      {GATE_CURVE.map((v, i) => (
        <circle key={'g' + i} cx={gx(i)} cy={gy(v)} r='3.2' fill='#0A0F1C' stroke='#3DDC97' strokeWidth='2' />
      ))}
    </svg>
  );
}
