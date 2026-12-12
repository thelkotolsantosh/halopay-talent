import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="10"
          fill={isDark ? '#13294B' : '#0B1B34'}
          stroke={isDark ? '#2C4A7A' : 'none'}
          strokeWidth="2"
        />
        <path
          d="M17 18V46M33 18V46M17 32H33"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="square"
        />
        <path
          d="M38 20H50M44 20V46"
          stroke="#60A5FA"
          strokeWidth="4.5"
          strokeLinecap="square"
        />
      </svg>
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display font-bold tracking-[0.06em] ${
            compact ? 'text-[13px]' : 'text-[14px] sm:text-[15px]'
          } ${isDark ? 'text-white' : 'text-[#0B1B34]'}`}
        >
          HALOPAY
          <span
            className={`ml-1.5 font-semibold ${
              isDark ? 'text-blue-300' : 'text-[#1E4E8C]'
            }`}
          >
            TALENT RESOURCE
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.14em] uppercase ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            International Recruitment
          </span>
        )}
      </span>
    </span>
  );
};
