import React from 'react';
import type { CountrySlug } from '../data/countries';

interface CountryFlagProps {
  country: CountrySlug | 'india';
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  country,
  className = 'w-7 h-5 rounded-[3px] shadow-xs ring-1 ring-black/10 shrink-0',
}) => {
  switch (country) {
    case 'germany':
      return (
        <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Germany flag">
          <rect width="30" height="6.67" y="0" fill="#111827" />
          <rect width="30" height="6.67" y="6.67" fill="#DC2626" />
          <rect width="30" height="6.67" y="13.33" fill="#FACC15" />
        </svg>
      );
    case 'czech-republic':
      return (
        <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Czech Republic flag">
          <rect width="30" height="10" y="0" fill="#FFFFFF" />
          <rect width="30" height="10" y="10" fill="#D7141A" />
          <polygon points="0,0 14,10 0,20" fill="#11457E" />
        </svg>
      );
    case 'serbia':
      return (
        <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Serbia flag">
          <rect width="30" height="6.67" y="0" fill="#C6363C" />
          <rect width="30" height="6.67" y="6.67" fill="#0C4076" />
          <rect width="30" height="6.67" y="13.33" fill="#FFFFFF" />
        </svg>
      );
    case 'italy':
      return (
        <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Italy flag">
          <rect width="10" height="20" x="0" fill="#009246" />
          <rect width="10" height="20" x="10" fill="#FFFFFF" />
          <rect width="10" height="20" x="20" fill="#CE2B37" />
        </svg>
      );
    case 'malta':
      return (
        <svg viewBox="0 0 30 20" className={className} role="img" aria-label="Malta flag">
          <rect width="15" height="20" x="0" fill="#FFFFFF" />
          <rect width="15" height="20" x="15" fill="#CF142B" />
          <path d="M5.5 3.5H7.5V5H9V7H7.5V8.5H5.5V7H4V5H5.5V3.5Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.4" />
        </svg>
      );
    case 'india':
      return (
        <svg viewBox="0 0 30 20" className={className} role="img" aria-label="India flag">
          <rect width="30" height="6.67" y="0" fill="#FF9933" />
          <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="13.33" fill="#138808" />
          <circle cx="15" cy="10" r="2.2" fill="none" stroke="#1D4ED8" strokeWidth="0.8" />
        </svg>
      );
  }
};
