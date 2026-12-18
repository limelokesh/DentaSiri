interface LogoMarkProps {
  className?: string;
  bgColor?: string;
  fgColor?: string;
  dotColor?: string;
}

export function LogoMark({
  className = 'w-9 h-9',
  bgColor = '#C8F26B',
  fgColor = '#0F2A22',
  dotColor = '#0F2A22',
}: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill={bgColor} />
      <path
        d="M21 18H32C41.2 18 47 23.8 47 32C47 40.2 41.2 46 32 46H21V18ZM30.5 25.5V38.5H32C36.4 38.5 39.2 35.9 39.2 32C39.2 28.1 36.4 25.5 32 25.5H30.5Z"
        fill={fgColor}
      />
      <circle cx="46" cy="45" r="5" fill={dotColor} />
    </svg>
  );
}

interface LogoProps {
  tone?: 'dark' | 'light';
}

export function Logo({ tone = 'dark' }: LogoProps) {
  const isDarkSurface = tone === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <LogoMark
        className="w-8 h-8 shrink-0"
        bgColor={isDarkSurface ? '#C8F26B' : '#0F2A22'}
        fgColor={isDarkSurface ? '#0F2A22' : '#C8F26B'}
        dotColor={isDarkSurface ? '#0F2A22' : '#F4F2EC'}
      />
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          isDarkSurface ? 'text-[#F4F2EC]' : 'text-[#0F2A22]'
        }`}
      >
        DentaSiri
      </span>
    </span>
  );
}
