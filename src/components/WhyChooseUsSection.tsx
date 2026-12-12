import React from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { EMPLOYER_CAPABILITIES } from '../data/recruitment';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Framing Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
              Why International Employers Choose Us
            </p>
            <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl leading-tight">
              Your Workforce Sourcing Partner in India.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              European employers and overseas staffing firms require dependable local execution in
              India — from structured initial screening to communication evaluation and coordinated
              interview logistics.
            </p>

            {/* Explicit Scope Clarification */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <h3 className="text-sm font-bold text-[#0B1B34]">
                    Clear Role &amp; Governance Boundary
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    HaloPay Talent Resource operates strictly as an India-based recruitment
                    sourcing, candidate preparation, and coordination partner. We do not act as the
                    direct overseas employer or as a government visa-issuing authority.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Capabilities Grid (10 items) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EMPLOYER_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#1E4E8C]/40"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4E8C]" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-slate-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-[15px] font-bold text-[#0B1B34]">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
