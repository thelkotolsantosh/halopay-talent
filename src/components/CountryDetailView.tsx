import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Languages,
  UserCheck,
} from 'lucide-react';
import { COUNTRIES, type CountryProfile, type CountrySlug } from '../data/countries';
import { CountryFlag } from './CountryFlag';

interface CountryDetailViewProps {
  country: CountryProfile;
  onSelectCountry: (slug: CountrySlug) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const CountryDetailView: React.FC<CountryDetailViewProps> = ({
  country,
  onSelectCountry,
  onNavigateHome,
}) => {
  return (
    <main className="bg-white">
      {/* Top Breadcrumb & Country Switcher */}
      <div className="border-b border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigateHome('countries')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#1E4E8C] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Countries</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {COUNTRIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => onSelectCountry(c.slug)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  c.slug === country.slug
                    ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <CountryFlag country={c.slug} className="w-4 h-3 rounded-[2px]" />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Country Hero Banner */}
      <section className="border-b border-slate-200 bg-[#0B1B34] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-blue-200">
                <CountryFlag country={country.slug} className="w-5 h-3.5 rounded-[2px]" />
                <span>Target European Recruitment Market &middot; {country.regionLabel}</span>
              </div>
              <h1 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Recruitment Opportunities &amp; Workforce Sourcing — {country.name}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {country.introduction}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateHome('employers')}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0B1B34] hover:bg-blue-50 cursor-pointer"
                >
                  <Building2 className="h-4 w-4" />
                  <span>Hire Indian Talent for {country.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateHome('candidates')}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 cursor-pointer"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>Register Candidate Profile</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#071326]">
                <img
                  src={country.image}
                  alt={country.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Compliance Banner */}
      <div className="border-b border-amber-200 bg-amber-50/70">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-4 text-xs leading-relaxed text-amber-950 sm:px-6 lg:px-8">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>Important Notice:</strong> Information on this page outlines target recruitment
            industries and typical conditions for {country.name}. Not all jobs are English-only and
            not all positions include employer visa sponsorship. Exact eligibility, language
            requirements, compensation, and work permit sponsorship are confirmed strictly per
            employer and specific vacancy.
          </p>
        </div>
      </div>

      {/* Structured 9-Point Country Profile */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Industries Hiring International Workers */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#1E4E8C]">
                <Briefcase className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-[#0B1B34]">
                  Industries Hiring International Workers in {country.name}
                </h2>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Target sector focus (not a representation of currently guaranteed open vacancies):
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {country.industriesHiring.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E8C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Common Job Categories by Skill Tier */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#0B1B34]">
                Common Job Categories by Recruitment Level
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {country.commonJobCategories.map((group) => (
                  <div
                    key={group.level}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <span className="inline-flex rounded bg-[#0B1B34] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {group.level}
                    </span>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                      {group.roles.map((role) => (
                        <li key={role} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4E8C]" />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Language Expectations & English-Speaking Opportunities */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#1E4E8C]">
                <Languages className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-[#0B1B34]">
                  Language Expectations &amp; English-Speaking Opportunities
                </h2>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
                  <h3 className="text-xs font-bold tracking-wider text-[#0B1B34] uppercase">
                    Local &amp; Workplace Language Expectations
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {country.languageExpectations}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
                  <h3 className="text-xs font-bold tracking-wider text-[#0B1B34] uppercase">
                    English-Speaking Opportunities (Where Available)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {country.englishOpportunities}
                  </p>
                </div>
              </div>
            </section>

            {/* Work Permit, Visa & Employer-Sponsored Possibilities */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#1E4E8C]">
                <FileCheck2 className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-[#0B1B34]">
                  Work Permit, Visa &amp; Employer Sponsorship Considerations
                </h2>
              </div>
              <div className="mt-5 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1B34]">
                    Work Permit &amp; Visa Considerations
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {country.workPermitAndVisa}
                  </p>
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-bold text-[#0B1B34]">
                    Employer-Sponsored Recruitment Possibilities
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {country.employerSponsoredRecruitment}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Candidate Requirements & Preparation */}
          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-center gap-2 text-[#1E4E8C]">
                <Globe2 className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold text-[#0B1B34]">
                  Typical Candidate Requirements
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {country.typicalCandidateRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E8C]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-[#0B1B34] p-6 text-white">
              <div className="flex items-center gap-2 text-blue-300">
                <BookOpenCheck className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold text-white">
                  Candidate Preparation for {country.name}
                </h2>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {country.candidatePreparation.map((prep) => (
                  <li key={prep} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{prep}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/10 pt-4 text-[11.5px] leading-relaxed text-slate-400">
                Basic workplace language exposure provided during preparation does not constitute
                an official language certificate.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
};
