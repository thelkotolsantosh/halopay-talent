import React from 'react';
import { ArrowRight, Handshake } from 'lucide-react';
import { CONTACT_INFO } from '../data/recruitment';

interface PartnershipCtaSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export const PartnershipCtaSection: React.FC<PartnershipCtaSectionProps> = ({
  onNavigateSection,
}) => {
  return (
    <section className="border-b border-slate-200 bg-[#0B1B34] bg-navy-grid py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-blue-300">
              <Handshake className="h-3.5 w-3.5" />
              <span>European Agency &amp; Employer Collaboration</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl leading-tight">
              Let&rsquo;s Build Your International Workforce Pipeline.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              We welcome collaboration with European recruitment agencies, staffing companies,
              direct employers, and workforce outsourcing organizations.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <a
              href={CONTACT_INFO.enquiryFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1B34] transition-colors hover:bg-blue-50"
            >
              <span>Become a Recruitment Partner</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigateSection('employers')}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
            >
              <span>Discuss Workforce Requirements</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
