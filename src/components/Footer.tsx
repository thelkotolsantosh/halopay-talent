import React from 'react';
import { BrandMark } from './BrandMark';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { CONTACT_INFO } from '../data/recruitment';
import type { LegalSlug } from '../data/legal';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onSelectCountry: (slug: CountrySlug) => void;
  onOpenLegal: (slug: LegalSlug) => void;
}

const QUICK_LINKS = [
  { label: 'About Us', sectionId: 'about' },
  { label: 'Employers', sectionId: 'employers' },
  { label: 'Candidates', sectionId: 'candidates' },
  { label: 'Countries', sectionId: 'countries' },
  { label: 'Industries', sectionId: 'industries' },
  { label: 'FAQs', sectionId: 'faqs' },
  { label: 'Contact Us', sectionId: 'contact' },
];

const LEGAL_LINKS: Array<{ label: string; slug: LegalSlug }> = [
  { label: 'Privacy Policy', slug: 'privacy-policy' },
  { label: 'Terms & Conditions', slug: 'terms-and-conditions' },
  { label: 'Candidate Consent', slug: 'candidate-consent' },
  { label: 'Recruitment Disclaimer', slug: 'recruitment-disclaimer' },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onSelectCountry,
  onOpenLegal,
}) => {
  return (
    <footer className="border-t border-slate-800 bg-[#071326] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('home');
              }}
              aria-label="HaloPay Talent Resource"
            >
              <BrandMark variant="dark" />
            </a>
            <p className="mt-4 max-w-xs text-sm font-medium text-white">
              {CONTACT_INFO.tagline}
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
              India-based international recruitment and overseas workforce sourcing division of
              HaloPay, connecting Indian talent with employers and staffing partners across Europe.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Website:{' '}
              <a
                href={CONTACT_INFO.website}
                className="text-slate-200 underline underline-offset-2 hover:text-white"
              >
                {CONTACT_INFO.website}
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome(item.sectionId);
                    }}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white uppercase">Countries</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COUNTRIES.map((country) => (
                <li key={country.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCountry(country.slug)}
                    className="text-slate-400 transition-colors hover:text-white cursor-pointer"
                  >
                    {country.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white uppercase">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-400">
              <li>
                <span className="text-slate-500">Contact Person:</span>{' '}
                <span className="font-semibold text-white">{CONTACT_INFO.contactPerson}</span>
                <span className="block text-[11px] text-slate-400">
                  {CONTACT_INFO.designation}
                </span>
              </li>
              <li>
                <span className="text-slate-500">Phone:</span>{' '}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-medium text-slate-200 transition-colors hover:text-white"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-slate-500">
                  International Employer Partnerships:
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.partnershipsEmail}`}
                  className="font-medium text-slate-200 transition-colors hover:text-white break-all"
                >
                  {CONTACT_INFO.partnershipsEmail}
                </a>
              </li>
              <li>
                <span className="block text-slate-500">
                  Candidate Registration &amp; Recruitment:
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.candidateEmail}`}
                  className="font-medium text-slate-200 transition-colors hover:text-white break-all"
                >
                  {CONTACT_INFO.candidateEmail}
                </a>
              </li>
              <li>
                <span className="block text-slate-500">Reviews &amp; suggestions:</span>
                <a
                  href="mailto:help@halopay.in?subject=HaloPay%20Talent%20feedback"
                  className="font-medium text-slate-200 transition-colors hover:text-white break-all"
                >
                  help@halopay.in
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] text-white uppercase">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => onOpenLegal(item.slug)}
                    className="text-left text-slate-400 transition-colors hover:text-white cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 HaloPay Talent Resource. All Rights Reserved.</p>
          <p>
            HaloPay Talent Resource acts as a sourcing &amp; coordination partner — not a visa
            authority or direct overseas employer.
          </p>
        </div>
      </div>
    </footer>
  );
};
