import type { ReactNode } from 'react';

function Svg({ size = 18, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      focusable='false'
    >
      {children}
    </svg>
  );
}

export function IconCheck({ size = 18 }: { size?: number }) {
  return <Svg size={size}><polyline points='20 6 9 17 4 12' /></Svg>;
}

export function IconX({ size = 18 }: { size?: number }) {
  return (
    <Svg size={size}>
      <line x1='18' y1='6' x2='6' y2='18' />
      <line x1='6' y1='6' x2='18' y2='18' />
    </Svg>
  );
}

export function IconPlay({ size = 18 }: { size?: number }) {
  return <Svg size={size}><polygon points='6 4 20 12 6 20' fill='currentColor' stroke='none' /></Svg>;
}

export function IconMerge({ size = 18 }: { size?: number }) {
  return (
    <Svg size={size}>
      <circle cx='18' cy='18' r='3' />
      <circle cx='6' cy='6' r='3' />
      <path d='M6 21V9a9 9 0 0 0 9 9' />
    </Svg>
  );
}

export function IconArrowRight({ size = 18 }: { size?: number }) {
  return (
    <Svg size={size}>
      <line x1='4' y1='12' x2='19' y2='12' />
      <polyline points='13 6 19 12 13 18' />
    </Svg>
  );
}

export function IconGauge({ size = 18 }: { size?: number }) {
  return (
    <Svg size={size}>
      <path d='M12 15l3.5-3.5' />
      <path d='M3.5 19a10 10 0 1 1 17 0' />
    </Svg>
  );
}

export function IconBuffer({ size = 18 }: { size?: number }) {
  return (
    <Svg size={size}>
      <polygon points='12 2 2 7 12 12 22 7 12 2' />
      <polyline points='2 17 12 22 22 17' />
      <polyline points='2 12 12 17 22 12' />
    </Svg>
  );
}

export function IconShield({ size = 18 }: { size?: number }) {
  return <Svg size={size}><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' /></Svg>;
}

export function IconGit({ size = 18 }: { size?: number }) {
  return (
    <Svg size={size}>
      <line x1='6' y1='3' x2='6' y2='15' />
      <circle cx='18' cy='6' r='3' />
      <circle cx='6' cy='18' r='3' />
      <path d='M18 9a9 9 0 0 1-9 9' />
    </Svg>
  );
}

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true' focusable='false'>
      <rect width='32' height='32' rx='8' fill='#4f46e5' />
      <path d='M9 15.5l4.2 4.2L23.5 9.4' fill='none' stroke='#ffffff' strokeWidth='3.2' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M7 26h18' stroke='#c7cbf9' strokeWidth='2.4' strokeLinecap='round' />
    </svg>
  );
}
