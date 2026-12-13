type IconSize = { size?: number };

export function Logo({ size = 30 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true' focusable='false'>
      <path d='M16 2 28 6.5v8.5c0 8-5.5 13.6-12 15.5C9.5 28.6 4 23 4 15V6.5L16 2Z' fill='#5B8CFF' />
      <path d='M10.6 16.4l4 4L22 11.6' fill='none' stroke='#0B1220' strokeWidth='3.2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export function IconCheck({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M4.5 12.6l4.8 4.8L19.5 6.9' />
    </svg>
  );
}

export function IconX({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.6' strokeLinecap='round' aria-hidden='true' focusable='false'>
      <path d='M6 6l12 12M18 6L6 18' />
    </svg>
  );
}

export function IconPlay({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' focusable='false'>
      <path d='M7.5 4.4v15.2L20 12 7.5 4.4Z' />
    </svg>
  );
}

export function IconReset({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M21 12a9 9 0 1 1-9-9c2.5 0 4.9 1 6.7 2.7L21 8' />
      <path d='M21 3v5h-5' />
    </svg>
  );
}

export function IconLock({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <rect x='4.5' y='10.5' width='15' height='10' rx='2.5' />
      <path d='M8 10.5V7.5a4 4 0 0 1 8 0v3' />
    </svg>
  );
}

export function IconShield({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M12 3l7.5 2.8v6c0 4.8-3.2 8.7-7.5 10.2-4.3-1.5-7.5-5.4-7.5-10.2v-6L12 3Z' />
    </svg>
  );
}

export function IconFlask({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M9 3h6' />
      <path d='M10 3v6.3L4.7 18.6a2 2 0 0 0 1.8 2.9h11a2 2 0 0 0 1.8-2.9L14 9.3V3' />
      <path d='M7.5 15.5h9' />
    </svg>
  );
}

export function IconGauge({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M4.5 18.5a7.5 7.5 0 1 1 15 0' />
      <path d='M12 18.5l3.2-4.6' />
      <circle cx='12' cy='18.5' r='1.3' fill='currentColor' stroke='none' />
    </svg>
  );
}

export function IconLayers({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M12 2.5l9 4.7-9 4.7-9-4.7 9-4.7Z' />
      <path d='M3 12.4l9 4.7 9-4.7' />
      <path d='M3 17.2l9 4.7 9-4.7' />
    </svg>
  );
}

export function IconArrowRight({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <path d='M4 12h15' />
      <path d='M13 6l6 6-6 6' />
    </svg>
  );
}

export function IconPullRequest({ size = 18 }: IconSize) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
      <circle cx='6' cy='5.5' r='2.2' />
      <circle cx='6' cy='18.5' r='2.2' />
      <circle cx='18' cy='18.5' r='2.2' />
      <path d='M6 7.7v8.6' />
      <path d='M18 16.3V9.5a3 3 0 0 0-3-3h-2.6' />
      <path d='M14 4.9l-1.6 1.6 1.6 1.6' />
    </svg>
  );
}
