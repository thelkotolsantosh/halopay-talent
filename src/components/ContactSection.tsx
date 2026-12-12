import React from 'react';
import {
  ArrowUpRight,
  Building2,
  Globe,
  Handshake,
  Linkedin,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserCheck,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/recruitment';
import type { LegalSlug } from '../data/legal';
import { GoogleEnquiryFormEmbed } from './GoogleEnquiryFormEmbed';

interface ContactSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenLegal: (slug: LegalSlug) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onNavigateSection,
  onOpenLegal,
}) => {
  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1E4E8C] uppercase">
            Contact &amp; Enquiries
          </p>
          <h2 className="mt-2.5 text-3xl font-bold text-[#0B1B34] sm:text-4xl">
            Let&rsquo;s Discuss Your Recruitment Requirements.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Reach out directly for international workforce sourcing, European staffing
            partnerships, or Indian candidate profile registration.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Business Contact Directory */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#1E4E8C] uppercase">
              HALOPAY TALENT RESOURCE
            </p>
            <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B1B34]">
              Primary Business Contact
            </h3>
            <p className="mt-1 text-sm text-slate-600">{CONTACT_INFO.tagline}</p>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">Contact Person</dt>
                  <dd className="mt-0.5 font-semibold text-[#0B1B34]">
                    {CONTACT_INFO.contactPerson}
                  </dd>
                  <dd className="text-xs text-slate-600">{CONTACT_INFO.designation}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">
                    Primary Contact
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0B1B34]">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="hover:text-[#1E4E8C] underline underline-offset-2"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">
                    Business Partnerships
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0B1B34]">
                    <a
                      href={`mailto:${CONTACT_INFO.partnershipsEmail}`}
                      className="hover:text-[#1E4E8C] underline underline-offset-2"
                    >
                      {CONTACT_INFO.partnershipsEmail}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">
                    Candidate Recruitment
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0B1B34]">
                    <a
                      href={`mailto:${CONTACT_INFO.candidateEmail}`}
                      className="hover:text-[#1E4E8C] underline underline-offset-2"
                    >
                      {CONTACT_INFO.candidateEmail}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">Website</dt>
                  <dd className="mt-0.5 font-medium text-[#0B1B34]">
                    <a
                      href={CONTACT_INFO.website}
                      className="hover:text-[#1E4E8C] underline underline-offset-2"
                    >
                      {CONTACT_INFO.website}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500 uppercase">LinkedIn</dt>
                  <dd className="mt-0.5 font-medium text-[#0B1B34]">
                    <a
                      href={CONTACT_INFO.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1E4E8C] underline underline-offset-2"
                    >
                      <span>HaloPay Talent Resource on LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Dedicated Action Channels */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E4E8C]">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                  For International Employers
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Contact <strong>{CONTACT_INFO.contactPerson}</strong> for workforce sourcing,
                  recruitment partnerships, and Indian candidate requirements.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateSection('employers')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#0B1B34] cursor-pointer"
                >
                  <span>Open Employer Enquiry Form</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={`mailto:${CONTACT_INFO.partnershipsEmail}`}
                  className="text-xs font-medium text-slate-500 hover:text-[#0B1B34]"
                >
                  {CONTACT_INFO.partnershipsEmail} &middot; {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E4E8C]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                  For Indian Candidates
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Contact our recruitment team for candidate registration and international
                  employment enquiries.
                </p>
              </div>
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateSection('candidates')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#0B1B34] cursor-pointer"
                >
                  <span>Open Candidate Registration Form</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={`mailto:${CONTACT_INFO.candidateEmail}`}
                  className="text-xs font-medium text-slate-500 hover:text-[#0B1B34]"
                >
                  {CONTACT_INFO.candidateEmail}
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#1E4E8C]">
                  <Handshake className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                  Partnership Enquiry
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  European staffing agencies and workforce outsourcing organizations can connect
                  directly with {CONTACT_INFO.contactPerson} ({CONTACT_INFO.designation}) to
                  discuss partnership terms.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#0B1B34]"
                >
                  <span>Submit Online Enquiry Form</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.partnershipsEmail}?subject=${encodeURIComponent(
                    'Agency Partnership Enquiry — HaloPay Talent Resource'
                  )}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1B34]"
                >
                  <span>or email {CONTACT_INFO.partnershipsEmail}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#1E4E8C]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                  Compliance &amp; Legal Policies
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Review our transparent recruitment terms, candidate consent framework, and ethical
                  recruitment disclosures.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-[#1E4E8C]">
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy-policy')}
                  className="hover:text-[#0B1B34] underline underline-offset-2 cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms-and-conditions')}
                  className="hover:text-[#0B1B34] underline underline-offset-2 cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('recruitment-disclaimer')}
                  className="hover:text-[#0B1B34] underline underline-offset-2 cursor-pointer"
                >
                  Recruitment Disclaimer
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Live Embedded Online Enquiry Form */}
        <div id="enquiry-form" className="mt-12 scroll-mt-24">
          <GoogleEnquiryFormEmbed
            title="Online Enquiry Form — HaloPay Talent Resource"
            subtitle="Submit employer staffing enquiries, agency partnership requests, or general recruitment enquiries directly online."
          />
        </div>
      </div>
    </section>
  );
};
