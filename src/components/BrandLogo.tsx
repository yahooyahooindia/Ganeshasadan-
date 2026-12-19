interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export function BrandLogo({ variant = 'light', showTagline = false }: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-[#123B2E]' : 'text-white';
  const accentColor = '#C7A665';
  const archStroke = variant === 'light' ? '#123B2E' : '#C7A665';
  const innerStroke = variant === 'light' ? '#C7A665' : '#F8F5EC';

  return (
    <span className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap">
      {/* Bespoke geometric temple-arch & lotus emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 3C13.5 9 8 15.2 8 23.2V34H32V23.2C32 15.2 26.5 9 20 3Z"
          stroke={archStroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M20 11C16.2 15.5 13 19.6 13 24.4V31H27V24.4C27 19.6 23.8 15.5 20 11Z"
          stroke={innerStroke}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M20 18.5C21.8 20.6 22.8 22.6 22.8 24.8C22.8 26.3 21.5 27.6 20 27.6C18.5 27.6 17.2 26.3 17.2 24.8C17.2 22.6 18.2 20.6 20 18.5Z"
          fill={accentColor}
        />
        <line
          x1="6"
          y1="35.5"
          x2="34"
          y2="35.5"
          stroke={accentColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-[22px] font-semibold tracking-[0.06em] ${textColor} whitespace-nowrap`}
        >
          GANESHA SADAN
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium tracking-[0.14em] text-[#C7A665]">
            A Welcoming Stay
          </span>
        )}
      </span>
    </span>
  );
}
