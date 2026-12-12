import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Employers', sectionId: 'employers' },
  { label: 'Candidates', sectionId: 'candidates' },
  { label: 'Countries', sectionId: 'countries' },
  { label: 'Industries', sectionId: 'industries' },
  { label: 'Our Process', sectionId: 'process' },
  { label: 'FAQs', sectionId: 'faqs' },
  { label: 'Contact Us', sectionId: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigateHome }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4E8C] rounded-md"
          aria-label="HaloPay Talent Resource Home"
        >
          <BrandMark />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.sectionId);
              }}
              className="whitespace-nowrap text-[13px] font-medium text-slate-600 transition-colors hover:text-[#0B1B34]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('candidates')}
            className="whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-slate-50 cursor-pointer"
          >
            Find Opportunities
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('employers')}
            className="whitespace-nowrap rounded-md bg-[#0B1B34] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E4E8C] cursor-pointer"
          >
            Partner With Us
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex xl:hidden items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-5 shadow-lg sm:px-6">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.sectionId);
                }}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1B34]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={() => handleLinkClick('candidates')}
              className="flex-1 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1B34] hover:bg-slate-50"
            >
              Find Opportunities
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('employers')}
              className="flex-1 rounded-md bg-[#0B1B34] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4E8C]"
            >
              Partner With Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
