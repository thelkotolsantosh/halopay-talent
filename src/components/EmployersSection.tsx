import React, { useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, EMPLOYER_BENEFITS } from '../data/recruitment';
import { GoogleEnquiryFormEmbed } from './GoogleEnquiryFormEmbed';
import {
  hasConfiguredEndpoint,
  submitFormPayload,
  type SubmissionResult,
} from '../services/formSubmission';

interface EmployerFormState {
  companyName: string;
  contactPerson: string;
  businessEmail: string;
  country: string;
  industry: string;
  jobPositions: string;
  vacancies: string;
  requiredExperience: string;
  languageRequirements: string;
  visaSponsorship: string;
  additionalRequirements: string;
}

const INITIAL_STATE: EmployerFormState = {
  companyName: '',
  contactPerson: '',
  businessEmail: '',
  country: 'Germany',
  industry: 'Warehousing & Logistics',
  jobPositions: '',
  vacancies: '',
  requiredExperience: '',
  languageRequirements: '',
  visaSponsorship: 'To be discussed per role',
  additionalRequirements: '',
};

export const EmployersSection: React.FC = () => {
  const [enquiryMode, setEnquiryMode] = useState<'google-form' | 'structured-email'>('google-form');
  const [form, setForm] = useState<EmployerFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const endpointConfigured = hasConfiguredEndpoint('employer');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setCopied(false);

    const fields: Array<[string, string]> = [
      ['Company Name', form.companyName],
      ['Contact Person', form.contactPerson],
      ['Business Email', form.businessEmail],
      ['Destination Country', form.country],
      ['Industry', form.industry],
      ['Job Positions Required', form.jobPositions],
      ['Number of Vacancies', form.vacancies],
      ['Required Experience', form.requiredExperience],
      ['Language Requirements', form.languageRequirements],
      ['Visa Sponsorship Availability', form.visaSponsorship],
      ['Job Description / Additional Requirements', form.additionalRequirements],
    ];

    const res = await submitFormPayload({
      formType: 'employer',
      recipientEmail: CONTACT_INFO.partnershipsEmail,
      emailSubject: `Employer Workforce Enquiry — ${form.companyName} (${form.country})`,
      summaryTitle: 'HALOPAY TALENT RESOURCE — EMPLOYER WORKFORCE ENQUIRY',
      fields,
      payload: { ...form, submittedAt: new Date().toISOString() },
    });

    setResult(res);
    setSubmitting(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="employers" className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Narrative & Employer Benefits */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#1E4E8C]">
              <Building2 className="h-3.5 w-3.5" />
              <span>For International Employers &amp; Agencies</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1B34] sm:text-4xl leading-tight">
              Looking for Reliable Workforce Sourcing Support in India?
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Partner with HaloPay Talent Resource to access a structured Indian candidate sourcing
              and screening pipeline. We help international employers and recruitment agencies
              identify, evaluate, and prepare candidates according to their workforce requirements.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-sm font-bold tracking-wide text-[#0B1B34] uppercase">
                Employer Benefits
              </h3>
              <ul className="mt-4 space-y-3">
                {EMPLOYER_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600">
              <p className="font-semibold text-[#0B1B34]">
                Direct B2B Contact &mdash; {CONTACT_INFO.contactPerson} ({CONTACT_INFO.designation})
              </p>
              <p className="mt-1.5">
                Contact {CONTACT_INFO.contactPerson} directly for workforce sourcing, recruitment
                partnerships, and Indian candidate requirements via{' '}
                <a
                  href={`mailto:${CONTACT_INFO.partnershipsEmail}`}
                  className="font-semibold text-[#1E4E8C] underline underline-offset-2"
                >
                  {CONTACT_INFO.partnershipsEmail}
                </a>{' '}
                or{' '}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="font-semibold text-[#0B1B34] underline underline-offset-2"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                .
              </p>
              <a
                href={CONTACT_INFO.enquiryFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-white"
              >
                <span>Open Online Enquiry Form</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Employer Enquiry Form */}
          <div className="lg:col-span-7">
            {/* Mode Switcher */}
            <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Employer enquiry submission method">
              <button
                type="button"
                role="tab"
                aria-selected={enquiryMode === 'google-form'}
                onClick={() => setEnquiryMode('google-form')}
                className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  enquiryMode === 'google-form'
                    ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                Online Enquiry Form (Live)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={enquiryMode === 'structured-email'}
                onClick={() => setEnquiryMode('structured-email')}
                className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  enquiryMode === 'structured-email'
                    ? 'border-[#0B1B34] bg-[#0B1B34] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                Detailed Workforce Spec (Email)
              </button>
            </div>

            {enquiryMode === 'google-form' ? (
              <GoogleEnquiryFormEmbed
                title="Submit Your Workforce Requirement"
                subtitle="Complete our official online enquiry form for international employers and staffing partners."
                heightClassName="h-[720px]"
              />
            ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="border-b border-slate-100 pb-5">
                <h3 className="font-display text-xl font-bold text-[#0B1B34]">
                  Detailed Workforce Specification (Email)
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Outline your hiring criteria to prepare a formatted email mandate for{' '}
                  {CONTACT_INFO.partnershipsEmail}.
                </p>

                {/* Honest Static Submission Status Notice */}
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs text-[#0B1B34]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E8C]" />
                  <span>
                    {endpointConfigured ? (
                      <>
                        <strong>Live endpoint connected:</strong> Form submissions are transmitted
                        securely to the configured recruitment API.
                      </>
                    ) : (
                      <>
                        <strong>Static release notice:</strong> This detailed email builder does not
                        store entries on a server. For direct online submission, use the{' '}
                        <button
                          type="button"
                          onClick={() => setEnquiryMode('google-form')}
                          className="font-semibold text-[#1E4E8C] underline underline-offset-2 cursor-pointer"
                        >
                          Online Enquiry Form
                        </button>{' '}
                        tab.
                      </>
                    )}
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="emp-company" className="block text-xs font-semibold text-slate-700">
                      Company Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-company"
                      name="companyName"
                      type="text"
                      required
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="e.g. NordLogistik GmbH"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-contact" className="block text-xs font-semibold text-slate-700">
                      Contact Person <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-contact"
                      name="contactPerson"
                      type="text"
                      required
                      value={form.contactPerson}
                      onChange={handleChange}
                      placeholder="Full name & title"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="emp-email" className="block text-xs font-semibold text-slate-700">
                      Business Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-email"
                      name="businessEmail"
                      type="email"
                      required
                      value={form.businessEmail}
                      onChange={handleChange}
                      placeholder="name@company.eu"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-country" className="block text-xs font-semibold text-slate-700">
                      Country <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="emp-country"
                      name="country"
                      required
                      value={form.country}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Germany">Germany</option>
                      <option value="Czech Republic">Czech Republic</option>
                      <option value="Serbia">Serbia</option>
                      <option value="Italy">Italy</option>
                      <option value="Malta">Malta</option>
                      <option value="Other European Market">Other European Market</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="emp-industry" className="block text-xs font-semibold text-slate-700">
                      Industry <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="emp-industry"
                      name="industry"
                      required
                      value={form.industry}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Warehousing & Logistics">Warehousing &amp; Logistics</option>
                      <option value="Retail & Supermarkets">Retail &amp; Supermarkets</option>
                      <option value="Hospitality & Tourism">Hospitality &amp; Tourism</option>
                      <option value="Manufacturing & Production">Manufacturing &amp; Production</option>
                      <option value="Agriculture & Food Processing">Agriculture &amp; Food Processing</option>
                      <option value="Construction & General Operations">Construction &amp; General Operations</option>
                      <option value="Multiple Sectors / Staffing Agency">Multiple Sectors / Staffing Agency</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="emp-vacancies" className="block text-xs font-semibold text-slate-700">
                      Number of Vacancies <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-vacancies"
                      name="vacancies"
                      type="number"
                      min="1"
                      required
                      value={form.vacancies}
                      onChange={handleChange}
                      placeholder="e.g. 15"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="emp-positions" className="block text-xs font-semibold text-slate-700">
                      Job Positions Required <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-positions"
                      name="jobPositions"
                      type="text"
                      required
                      value={form.jobPositions}
                      onChange={handleChange}
                      placeholder="e.g. Order Pickers, Packing Assistants"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-exp" className="block text-xs font-semibold text-slate-700">
                      Required Experience <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-exp"
                      name="requiredExperience"
                      type="text"
                      required
                      value={form.requiredExperience}
                      onChange={handleChange}
                      placeholder="e.g. 1–3 years warehouse / Entry-level"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="emp-lang" className="block text-xs font-semibold text-slate-700">
                      Language Requirements <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="emp-lang"
                      name="languageRequirements"
                      type="text"
                      required
                      value={form.languageRequirements}
                      onChange={handleChange}
                      placeholder="e.g. Basic English + German A1 preferred"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="emp-visa" className="block text-xs font-semibold text-slate-700">
                      Visa Sponsorship Availability <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="emp-visa"
                      name="visaSponsorship"
                      required
                      value={form.visaSponsorship}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Employer-sponsored work permit available">
                        Employer-sponsored work permit available
                      </option>
                      <option value="To be discussed per role">To be discussed per role</option>
                      <option value="EU / Existing permit holders only">
                        EU / Existing permit holders only
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="emp-desc" className="block text-xs font-semibold text-slate-700">
                    Job Description / Additional Requirements
                  </label>
                  <textarea
                    id="emp-desc"
                    name="additionalRequirements"
                    rows={4}
                    value={form.additionalRequirements}
                    onChange={handleChange}
                    placeholder="Share shift schedules, contract type, target start window, accommodation support (if any), or agency partnership model..."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1B34] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E4E8C] disabled:opacity-60 sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Preparing Enquiry...' : 'Submit Enquiry'}</span>
                  </button>
                </div>
              </form>

              {/* Transparent Submission Result Panel */}
              {result && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 rounded-lg border p-5 ${
                    result.status === 'confirmed'
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : result.status === 'error'
                        ? 'border-amber-200 bg-amber-50/70'
                        : 'border-blue-200 bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#0B1B34] leading-relaxed">
                    {result.message}
                  </p>

                  {result.status !== 'confirmed' && (
                    <>
                      <pre className="mt-3 max-h-48 overflow-auto rounded-md border border-slate-200 bg-white p-3 text-xs text-slate-700 whitespace-pre-wrap font-mono">
                        {result.formattedSummary}
                      </pre>
                      <div className="mt-3.5 flex flex-wrap gap-3">
                        {result.mailtoHref && (
                          <a
                            href={result.mailtoHref}
                            className="inline-flex items-center gap-2 rounded-md bg-[#1E4E8C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173d6e]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Email Client ({CONTACT_INFO.partnershipsEmail})</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1B34] hover:bg-slate-50 cursor-pointer"
                        >
                          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copied ? 'Copied to Clipboard' : 'Copy Formatted Enquiry'}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
