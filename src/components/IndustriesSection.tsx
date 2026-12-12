import React, { useState } from 'react';
import {
  Store,
  Package,
  Hotel,
  Factory,
  Sprout,
  HardHat,
  Layers,
} from 'lucide-react';
import { INDUSTRIES, SKILL_TIERS, type SkillCategory } from '../data/industries';

const ICON_MAP = {
  Store,
  Package,
  Hotel,
  Factory,
  Sprout,
  HardHat,
};

const LEVEL_BADGE_STYLE: Record<SkillCategory, string> = {
  Skilled: 'bg-[#0B1B34] text-white border-[#0B1B34]',
  'Semi-Skilled': 'bg-blue-50 text-[#1E4E8C] border-blue-200',
  'Entry-Level': 'bg-slate-100 text-slate-700 border-slate-200',
};

export const IndustriesSection: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<'All' | SkillCategory>('All');

  return (
    <section id="industries" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
              Sector Expertise &amp; Role Classification
            </p>
            <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl">
              Industries We Recruit For
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We structure our Indian sourcing pipeline across six core operational industries,
              clearly distinguishing between skilled, semi-skilled, and entry-level recruitment
              categories so international employers receive appropriately matched profiles.
            </p>
          </div>

          {/* Skill Tier Filter */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter roles by skill tier">
            {(['All', 'Skilled', 'Semi-Skilled', 'Entry-Level'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedTier === tier
                    ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                {tier === 'All' ? 'All Skill Levels' : tier}
              </button>
            ))}
          </div>
        </div>

        {/* Recruitment Skill Tier Classification Reference */}
        <div className="mt-10 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 md:grid-cols-3">
          {SKILL_TIERS.map((tier) => (
            <div key={tier.category} className="flex flex-col justify-between rounded-lg bg-white p-4 border border-slate-200/80">
              <div>
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#1E4E8C]" />
                  <span
                    className={`inline-flex rounded border px-2 py-0.5 text-[11px] font-semibold ${LEVEL_BADGE_STYLE[tier.category]}`}
                  >
                    {tier.category}
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-[#0B1B34]">{tier.summary}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{tier.criteria}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Six Industry Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => {
            const Icon = ICON_MAP[industry.iconName];
            const visibleRoles =
              selectedTier === 'All'
                ? industry.roles
                : industry.roles.filter((r) => r.level === selectedTier);

            if (visibleRoles.length === 0) {
              return (
                <article
                  key={industry.id}
                  className="flex flex-col rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 opacity-65"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-600">
                      {industry.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs text-slate-500">
                    Primary roles in this sector fall under{' '}
                    <strong>{industry.skillRange.join(' & ')}</strong> categories. Switch filter to
                    view all roles.
                  </p>
                </article>
              );
            }

            return (
              <article
                key={industry.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#1E4E8C]/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E4E8C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {industry.skillRange.map((level) => (
                      <span
                        key={level}
                        className={`rounded border px-2 py-0.5 text-[10.5px] font-semibold ${LEVEL_BADGE_STYLE[level]}`}
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#0B1B34]">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {industry.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Typical Roles Sourced
                  </p>
                  <ul className="mt-3 space-y-2">
                    {visibleRoles.map((role) => (
                      <li
                        key={role.title}
                        className="flex items-center justify-between gap-2 text-sm text-slate-800"
                      >
                        <span className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4E8C]" />
                          <span>{role.title}</span>
                        </span>
                        <span className="shrink-0 text-[11px] font-medium text-slate-500">
                          {role.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-5">
                  <div className="border-t border-slate-100 pt-3 text-xs text-slate-500">
                    Focus markets:{' '}
                    <span className="font-medium text-slate-700">
                      {industry.keyMarkets.join(', ')}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
