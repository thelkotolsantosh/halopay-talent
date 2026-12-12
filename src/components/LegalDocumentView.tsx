import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocument, type LegalSlug } from '../data/legal';

interface LegalDocumentViewProps {
  document: LegalDocument;
  onSelectLegal: (slug: LegalSlug) => void;
  onNavigateHome: () => void;
}

const LEGAL_TABS: Array<{ slug: LegalSlug; label: string }> = [
  { slug: 'privacy-policy', label: 'Privacy Policy' },
  { slug: 'terms-and-conditions', label: 'Terms & Conditions' },
  { slug: 'candidate-consent', label: 'Candidate Consent' },
  { slug: 'recruitment-disclaimer', label: 'Recruitment Disclaimer' },
];

export const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({
  document,
  onSelectLegal,
  onNavigateHome,
}) => {
  return (
    <main className="bg-[#F8FAFC] py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#1E4E8C] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to HaloPay Talent Resource Home</span>
        </button>

        {/* Legal Switcher Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {LEGAL_TABS.map((tab) => (
            <button
              key={tab.slug}
              type="button"
              onClick={() => onSelectLegal(tab.slug)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                tab.slug === document.slug
                  ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Document Card */}
        <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          <div className="border-b border-slate-200 pb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1E4E8C] uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>Legal, Trust &amp; Compliance</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-[#0B1B34]">
              {document.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{document.subtitle}</p>
            <p className="mt-3 text-xs font-medium text-slate-500">
              Last Updated: {document.lastUpdated} &middot; Entity: HaloPay Talent Resource
              (https://talent.halopay.in)
            </p>
          </div>

          <div className="mt-8 space-y-7">
            {document.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg font-bold text-[#0B1B34]">
                  {section.heading}
                </h2>
                <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-slate-700">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-3 space-y-2 pl-1 text-sm leading-relaxed text-slate-700">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4E8C]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600">
            Related documents:{' '}
            {Object.values(LEGAL_DOCUMENTS)
              .filter((d) => d.slug !== document.slug)
              .map((d, index, arr) => (
                <React.Fragment key={d.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectLegal(d.slug)}
                    className="font-semibold text-[#1E4E8C] underline underline-offset-2 cursor-pointer"
                  >
                    {d.title}
                  </button>
                  {index < arr.length - 1 ? ' · ' : ''}
                </React.Fragment>
              ))}
          </div>
        </article>
      </div>
    </main>
  );
};
