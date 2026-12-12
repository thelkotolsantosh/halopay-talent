import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { CountryFlag } from './CountryFlag';
import { GlobalNetworkMap } from './GlobalNetworkMap';

interface CountriesSectionProps {
  onSelectCountry: (slug: CountrySlug) => void;
}

export const CountriesSection: React.FC<CountriesSectionProps> = ({ onSelectCountry }) => {
  return (
    <section id="countries" className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
            Geographic Recruitment Coverage
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl">
            Countries We Serve
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            HaloPay Talent Resource focuses its candidate sourcing, screening, and preparation
            activities on five European destination markets. Explore each country guide to review
            target industries, language expectations, and immigration considerations.
          </p>
        </div>

        {/* Interactive Network Corridor */}
        <div className="mt-10">
          <GlobalNetworkMap onSelectCountry={onSelectCountry} />
        </div>

        {/* Five Country Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {COUNTRIES.map((country) => (
            <article
              key={country.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
            >
              <div className="relative overflow-hidden bg-slate-100">
                <img
                  src={country.image}
                  alt={country.imageAlt}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-md bg-white/95 px-2.5 py-1.5 shadow-xs backdrop-blur-xs">
                  <CountryFlag country={country.slug} className="w-5 h-3.5 rounded-[2px] ring-1 ring-black/10" />
                  <span className="text-xs font-bold tracking-wide text-[#0B1B34] uppercase">
                    {country.name}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#0B1B34]">
                    {country.name.toUpperCase()}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500">
                    {country.regionLabel}
                  </span>
                </div>

                <p className="mt-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Target Industry Categories
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {country.targetIndustries.map((sector) => (
                    <li key={sector} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4E8C]" />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-100 mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectCountry(country.slug)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#0B1B34] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1B34] transition-colors hover:bg-[#0B1B34] hover:text-white cursor-pointer"
                  >
                    <span>View Opportunities</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Transparency & Compliance Summary Tile completing the 3x2 grid cleanly */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1B34] p-6 text-white">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                <Info className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Transparent Market Scope
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                The industries listed for Germany, Czech Republic, Serbia, Italy, and Malta
                represent HaloPay Talent Resource&rsquo;s target recruitment categories — not claims
                of currently available or guaranteed vacancies.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                English-speaking availability, local language thresholds, contract terms, and
                employer visa sponsorship are confirmed individually for each employer mandate.
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-blue-200">
              Click <strong>View Opportunities</strong> on any country card for detailed
              requirements, language expectations, and visa considerations.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
