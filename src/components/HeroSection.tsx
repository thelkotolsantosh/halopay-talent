import React from 'react';
import { ArrowRight, Globe2, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

const STATS = [
  {
    figure: '150+ Candidates',
    label: 'Developing Talent Pipeline',
    note: 'Target sourcing network across key roles',
  },
  {
    figure: '5 European Markets',
    label: 'Recruitment Focus',
    note: 'Germany, Czechia, Serbia, Italy & Malta',
  },
  {
    figure: 'Multiple Industries',
    label: 'Workforce Sourcing',
    note: 'Skilled, semi-skilled & entry-level tiers',
  },
  {
    figure: 'End-to-End Support',
    label: 'Candidate Preparation',
    note: 'Screening, orientation & coordination',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200 bg-white bg-subtle-grid"
    >
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-18 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#1E4E8C]">
              <Globe2 className="h-3.5 w-3.5" />
              <span>HaloPay Talent Resource &middot; India to Europe</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#0B1B34] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
              Connecting Indian Talent with Global Career Opportunities.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              HaloPay Talent Resource connects international employers and recruitment partners with
              suitable Indian candidates through structured sourcing, screening, preparation, and
              recruitment coordination.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onNavigateSection('employers')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B1B34] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E4E8C] cursor-pointer"
              >
                <span>Hire Indian Talent</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('countries')}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-slate-50 cursor-pointer"
              >
                <span>Explore Opportunities</span>
              </button>
            </div>

            <div className="mt-7 flex items-start gap-2.5 text-xs leading-relaxed text-slate-500">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E8C]" />
              <span>
                Connecting Global Opportunities with Indian Talent. Transparent B2B sourcing &amp;
                candidate preparation — final employment and immigration decisions remain with the
                respective employer and statutory authorities.
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Workplace Photography */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#0B1B34] shadow-sm">
              <img
                src="./images/hero-workplace.jpg"
                alt="International HR and operations specialists reviewing cross-border workforce schedules in a modern European corporate facility"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="border-t border-slate-200 bg-white px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0B1B34]">
                    Structured Cross-Border Workforce Coordination
                  </span>
                  <span className="font-medium text-slate-500">
                    India &rarr; Germany &middot; Czechia &middot; Serbia &middot; Italy &middot; Malta
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Statistics Panel */}
        <div className="mt-14 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STATS.map((stat) => (
              <div key={stat.figure} className="p-5 sm:p-6">
                <div className="font-display text-xl font-bold text-[#0B1B34] sm:text-[22px]">
                  {stat.figure}
                </div>
                <div className="mt-1 text-xs font-semibold tracking-wide text-[#1E4E8C] uppercase">
                  {stat.label}
                </div>
                <div className="mt-1.5 text-xs text-slate-500">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
