import React from 'react';
import { AlertCircle } from 'lucide-react';
import { RECRUITMENT_PROCESS } from '../data/recruitment';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
            Structured Workflow
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl">
            Our Recruitment Process
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Every candidate moves through a disciplined six-stage sourcing, evaluation,
            preparation, and coordination framework designed to save overseas hiring teams time and
            improve interview-to-selection quality.
          </p>
        </div>

        {/* 6-Step Timeline Grid */}
        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RECRUITMENT_PROCESS.map((item) => (
            <li
              key={item.step}
              className="relative flex flex-col rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-mono text-xs font-bold tracking-wider text-[#1E4E8C]">
                  {item.step}
                </span>
                <span className="rounded bg-[#0B1B34] px-2.5 py-1 text-[11px] font-bold tracking-widest text-white">
                  {item.title}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">{item.description}</p>
            </li>
          ))}
        </ol>

        {/* Statutory & Hiring Authority Disclaimer */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1B34]" />
            <div className="text-sm leading-relaxed text-slate-700">
              <strong className="font-semibold text-[#0B1B34]">Important Process Disclaimer:</strong>{' '}
              Employment decisions, contract offers, work permits, immigration approvals, and final
              hiring remain strictly subject to the relevant international employer and the
              competent labour and immigration authorities of India and the destination country.
              HaloPay Talent Resource provides candidate sourcing, preparation, and coordination
              support only.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
