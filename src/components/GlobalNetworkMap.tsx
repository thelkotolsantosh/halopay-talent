import React, { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { COUNTRIES, type CountrySlug } from '../data/countries';
import { CountryFlag } from './CountryFlag';

interface GlobalNetworkMapProps {
  onSelectCountry: (slug: CountrySlug) => void;
}

const INDIA_COORDS = { x: 642, y: 278 };

export const GlobalNetworkMap: React.FC<GlobalNetworkMapProps> = ({ onSelectCountry }) => {
  const [hoveredSlug, setHoveredSlug] = useState<CountrySlug | null>('germany');
  const activeCountry = COUNTRIES.find((c) => c.slug === hoveredSlug) ?? COUNTRIES[0];

  return (
    <div className="rounded-xl border border-slate-200 bg-[#0B1B34] text-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Info Rail */}
        <div className="flex flex-col justify-between border-b border-white/10 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-blue-300 uppercase">
              Candidate Network &amp; International Reach
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-[26px] leading-snug">
              150+ Candidates Across International Markets
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Our developing Indian talent pipeline connects pre-screened skilled, semi-skilled,
              and entry-level candidates with employers and staffing partners across five focused
              European recruitment corridors.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                <span>150+ Candidates in our developing talent pipeline (target network)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                <span>5 Target European Markets</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                <span>Multiple Industry Segments</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                <span>Structured Candidate Screening</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                <span>International Employer Partnerships</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-slate-300 flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-blue-300 mt-0.5" />
            <span>
              Pipeline note: &ldquo;150+ Candidates&rdquo; reflects our developing and target
              candidate sourcing pipeline and does not represent a claim of completed overseas
              placements or active contracted vacancies.
            </span>
          </div>
        </div>

        {/* Right Interactive Corridor Visual */}
        <div className="relative bg-[#071326] bg-navy-grid p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Interactive India &rarr; Europe Sourcing Corridor
            </span>
            <span className="text-xs text-slate-400">
              Select a European hub to inspect target sectors
            </span>
          </div>

          {/* Crisp Architectural SVG Corridor Map */}
          <div className="my-4 w-full overflow-hidden">
            <svg
              viewBox="0 0 760 360"
              className="w-full h-auto"
              role="img"
              aria-label="Geographic recruitment network connecting India with Germany, Czech Republic, Serbia, Italy, and Malta"
            >
              {/* Subtle stylized continent silhouettes (Europe & South Asia) */}
              <path
                d="M170 95 L235 68 L318 78 L372 115 L368 188 L334 218 L295 210 L262 215 L232 182 L192 178 L162 142 Z"
                fill="#13294B"
                fillOpacity="0.6"
                stroke="#284775"
                strokeWidth="1"
              />
              <path
                d="M575 215 L635 198 L698 228 L710 278 L668 332 L620 330 L588 286 Z"
                fill="#13294B"
                fillOpacity="0.6"
                stroke="#284775"
                strokeWidth="1"
              />

              {/* Latitude / Longitude subtle hairlines */}
              <line x1="40" y1="120" x2="720" y2="120" stroke="#FFFFFF" strokeOpacity="0.06" strokeDasharray="3 5" />
              <line x1="40" y1="240" x2="720" y2="240" stroke="#FFFFFF" strokeOpacity="0.06" strokeDasharray="3 5" />

              {/* Curved corridor paths from India to each European market */}
              {COUNTRIES.map((country) => {
                const isSelected = activeCountry.slug === country.slug;
                const midX = (INDIA_COORDS.x + country.mapCoords.x) / 2;
                const midY = Math.min(INDIA_COORDS.y, country.mapCoords.y) - 52;
                return (
                  <path
                    key={`route-${country.slug}`}
                    d={`M ${INDIA_COORDS.x} ${INDIA_COORDS.y} Q ${midX} ${midY} ${country.mapCoords.x} ${country.mapCoords.y}`}
                    fill="none"
                    stroke={isSelected ? '#60A5FA' : '#3B6CB0'}
                    strokeWidth={isSelected ? '2.5' : '1.4'}
                    strokeDasharray={isSelected ? 'none' : '4 4'}
                    strokeOpacity={isSelected ? '1' : '0.65'}
                  />
                );
              })}

              {/* India Source Hub */}
              <g>
                <circle cx={INDIA_COORDS.x} cy={INDIA_COORDS.y} r="14" fill="#60A5FA" fillOpacity="0.18" />
                <circle cx={INDIA_COORDS.x} cy={INDIA_COORDS.y} r="6" fill="#FFFFFF" stroke="#1E4E8C" strokeWidth="2.5" />
                <text
                  x={INDIA_COORDS.x}
                  y={INDIA_COORDS.y + 28}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="0.08em"
                >
                  INDIA (SOURCING HUB)
                </text>
              </g>

              {/* European Market Nodes */}
              {COUNTRIES.map((country) => {
                const isSelected = activeCountry.slug === country.slug;
                const labelY = country.mapCoords.y + (country.mapCoords.labelOffsetY ?? -14);
                return (
                  <g
                    key={country.slug}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredSlug(country.slug)}
                    onClick={() => onSelectCountry(country.slug)}
                  >
                    {isSelected && (
                      <circle
                        cx={country.mapCoords.x}
                        cy={country.mapCoords.y}
                        r="14"
                        fill="#60A5FA"
                        fillOpacity="0.22"
                      />
                    )}
                    <circle
                      cx={country.mapCoords.x}
                      cy={country.mapCoords.y}
                      r={isSelected ? '6.5' : '5'}
                      fill={isSelected ? '#60A5FA' : '#CBD5E1'}
                      stroke="#071326"
                      strokeWidth="2"
                    />
                    <text
                      x={country.mapCoords.x}
                      y={labelY}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                      fontSize="11.5"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {country.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Corridor Preview Bar */}
          <div className="flex flex-col gap-3 rounded-lg border border-white/10 bg-[#0F2445] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <CountryFlag country={activeCountry.slug} />
              <div>
                <div className="text-sm font-semibold text-white">
                  {activeCountry.name}{' '}
                  <span className="ml-1 text-xs font-normal text-blue-300">
                    ({activeCountry.regionLabel})
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-slate-300">
                  Target sectors: {activeCountry.targetIndustries.slice(0, 4).join(' · ')}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectCountry(activeCountry.slug)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-blue-400/40 bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500/25 cursor-pointer"
            >
              <span>Country Guide</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
