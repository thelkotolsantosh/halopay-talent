import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { CONTACT_INFO } from '../data/recruitment';

interface GoogleEnquiryFormEmbedProps {
  title?: string;
  subtitle?: string;
  heightClassName?: string;
}

export const GoogleEnquiryFormEmbed: React.FC<GoogleEnquiryFormEmbedProps> = ({
  title = 'Official Online Enquiry Form',
  subtitle = 'Submit your workforce, partnership, or recruitment enquiry directly through our official online form.',
  heightClassName = 'h-[760px]',
}) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-wider text-[#1E4E8C] uppercase">
              Live Online Form
            </span>
          </div>
          <h3 className="mt-1 font-display text-lg font-bold text-[#0B1B34]">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>
        <a
          href={CONTACT_INFO.enquiryFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-slate-50"
        >
          <span>Open Form in New Tab</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="bg-white">
        <iframe
          src={CONTACT_INFO.enquiryFormEmbedUrl}
          title="HaloPay Talent Resource Online Enquiry Form"
          loading="lazy"
          className={`w-full border-0 ${heightClassName}`}
          marginHeight={0}
          marginWidth={0}
        >
          Loading enquiry form…
        </iframe>
      </div>

      <div className="flex items-start gap-2.5 border-t border-slate-200 bg-slate-50 px-5 py-3 text-[11.5px] leading-relaxed text-slate-600 sm:px-6">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          Please do not share passport scans, Aadhaar, PAN, or sensitive identity documents in
          general enquiry forms. If the embedded form does not load in your browser, use{' '}
          <a
            href={CONTACT_INFO.enquiryFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1E4E8C] underline underline-offset-2"
          >
            this direct link
          </a>{' '}
          or email{' '}
          <a
            href={`mailto:${CONTACT_INFO.partnershipsEmail}`}
            className="font-semibold text-[#1E4E8C] underline underline-offset-2"
          >
            {CONTACT_INFO.partnershipsEmail}
          </a>
          .
        </p>
      </div>
    </div>
  );
};
