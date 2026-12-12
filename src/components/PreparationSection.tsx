import React from 'react';
import { BookOpenCheck, Info } from 'lucide-react';
import { PREPARATION_MODULES } from '../data/recruitment';

export const PreparationSection: React.FC = () => {
  return (
    <section className="border-b border-slate-200 bg-[#0B1B34] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-blue-300 uppercase">
            Candidate Preparation Program
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-white sm:text-4xl">
            Preparing Indian Candidates for International Workplaces.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Before presenting candidate profiles to overseas employers, HaloPay Talent Resource
            focuses on practical readiness — bridging communication gaps, clarifying European
            workplace expectations, and structuring clean candidate documentation.
          </p>
        </div>

        {/* 9 Preparation Modules */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PREPARATION_MODULES.map((mod) => (
            <div
              key={mod.title}
              className="rounded-xl border border-white/10 bg-[#13294B]/70 p-6 transition-colors hover:border-blue-400/40"
            >
              <div className="flex items-center gap-2.5 text-blue-300">
                <BookOpenCheck className="h-4.5 w-4.5 shrink-0" />
                <h3 className="font-display text-[15px] font-bold text-white">{mod.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{mod.description}</p>
            </div>
          ))}
        </div>

        {/* Language Certification Clarification */}
        <div className="mt-10 rounded-xl border border-blue-400/25 bg-[#071326]/80 p-5 text-sm leading-relaxed text-slate-300 flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
          <p>
            <strong className="font-semibold text-white">Language Orientation Notice:</strong>{' '}
            Foundational English coaching and introductory German workplace orientation are
            designed strictly for practical interview and job-site readiness. Basic language
            orientation provided by HaloPay Talent Resource does <strong>not</strong> constitute an
            official or accredited language certification (such as Goethe-Institut, TELC, ÖSD, or
            IELTS).
          </p>
        </div>
      </div>
    </section>
  );
};
