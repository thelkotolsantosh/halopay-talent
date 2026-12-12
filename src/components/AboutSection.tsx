import React from 'react';
import { Award } from 'lucide-react';
import { COMPANY_VALUES } from '../data/recruitment';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
              About HaloPay Talent Resource
            </p>
            <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl leading-tight">
              Building Connections Between Indian Talent and Global Employers.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                HaloPay Talent Resource is an international recruitment and workforce sourcing
                initiative focused on connecting Indian candidates with overseas employment
                opportunities.
              </p>
              <p>
                Our approach combines candidate identification, preliminary screening, communication
                assessment, workplace preparation, and recruitment coordination.
              </p>
              <p>
                We aim to build sustainable relationships with international employers and
                recruitment partners while helping Indian candidates understand the requirements of
                working in international environments.
              </p>
            </div>

            <div className="mt-6 rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-xs text-slate-600">
              <span className="font-semibold text-[#0B1B34]">Parent Brand:</span> HaloPay
              &nbsp;&middot;&nbsp;
              <span className="font-semibold text-[#0B1B34]">Division:</span> Talent Resource
              &nbsp;&middot;&nbsp;
              <span className="font-semibold text-[#0B1B34]">Domain:</span> talent.halopay.in
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <Award className="h-4 w-4 text-[#1E4E8C]" />
              <span>Our Core Operating Values</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {COMPANY_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#1E4E8C]/40"
                >
                  <h3 className="font-display text-base font-bold text-[#0B1B34]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
