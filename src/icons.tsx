type IconProps = { size?: number };

const svgBase = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
});

export const LogoMark = ({ size = 28 }: IconProps) => (
  <svg width={size} height={size} viewBox='0 0 32 32' role='img' aria-label='SkillGate logo'>
    <rect x='2' y='2' width='28' height='28' rx='8' fill='#6E8EF7' />
    <path d='M16 5.5l8 3v6.2c0 4.9-3.3 8.5-8 10.3-4.7-1.8-8-5.4-8-10.3V8.5l8-3z' fill='#0B1120' opacity='0.55' />
    <path d='M12.4 16.4l2.9 2.9 4.9-5.7' fill='none' stroke='#EAF0FF' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

export const IconCheck = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}><path d='M5 12.5l4.5 4.5L19 7' fill='none' stroke='currentColor' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' /></svg>
);

export const IconX = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}><path d='M6 6l12 12M18 6L6 18' fill='none' stroke='currentColor' strokeWidth='2.6' strokeLinecap='round' /></svg>
);

export const IconPlay = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}><path d='M8 5.5v13l10.5-6.5z' fill='currentColor' /></svg>
);

export const IconMerge = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx='6.5' cy='5.5' r='2.3' fill='currentColor' />
    <circle cx='6.5' cy='18.5' r='2.3' fill='currentColor' />
    <circle cx='17.5' cy='12' r='2.6' fill='currentColor' />
    <path d='M6.5 8v8M8.8 5.5h.8c3.8 0 5.2 3.4 5.5 4.9M8.8 18.5h.8c3.8 0 5.2-3.4 5.5-4.9' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
  </svg>
);

export const IconFlask = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <path d='M10 3v5.2L4.8 17.5a2.2 2.2 0 0 0 2 3.3h10.4a2.2 2.2 0 0 0 2-3.3L14 8.2V3' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    <path d='M8.5 3h7M7.5 14.5h9' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
  </svg>
);

export const IconShield = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <path d='M12 3l7.5 3v5.6c0 4.6-3.1 8-7.5 9.9-4.4-1.9-7.5-5.3-7.5-9.9V6l7.5-3z' fill='none' stroke='currentColor' strokeWidth='2' strokeLinejoin='round' />
    <path d='M8.8 12.2l2.3 2.3 4.4-4.6' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

export const IconBranch = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx='6' cy='5.5' r='2.2' fill='currentColor' />
    <circle cx='6' cy='18.5' r='2.2' fill='currentColor' />
    <circle cx='18' cy='8' r='2.2' fill='currentColor' />
    <path d='M6 7.8v8.4M18 10.3c0 3.6-3.4 4.6-7 4.9' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
  </svg>
);

export const IconClock = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}>
    <circle cx='12' cy='12' r='8.5' fill='none' stroke='currentColor' strokeWidth='2' />
    <path d='M12 7.5V12l3 2.5' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

export const IconArrow = ({ size = 16 }: IconProps) => (
  <svg {...svgBase(size)}><path d='M4 12h15M13 6l6 6-6 6' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' /></svg>
);
