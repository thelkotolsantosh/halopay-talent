import React, { useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Info,
  Mail,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { CANDIDATE_BENEFITS, CONTACT_INFO } from '../data/recruitment';
import type { LegalSlug } from '../data/legal';
import {
  hasConfiguredEndpoint,
  readFileAsBase64,
  submitFormPayload,
  type SubmissionResult,
} from '../services/formSubmission';

interface CandidatesSectionProps {
  onOpenLegal: (slug: LegalSlug) => void;
}

interface CandidateFormState {
  fullName: string;
  email: string;
  mobile: string;
  currentLocation: string;
  preferredCountry: string;
  qualification: string;
  workExperience: string;
  currentOccupation: string;
  preferredJobCategory: string;
  englishLevel: string;
  germanLevel: string;
  otherLanguages: string;
  passportAvailability: string;
  additionalInfo: string;
  privacyConsent: boolean;
}

const INITIAL_STATE: CandidateFormState = {
  fullName: '',
  email: '',
  mobile: '',
  currentLocation: '',
  preferredCountry: 'Germany',
  qualification: '',
  workExperience: '',
  currentOccupation: '',
  preferredJobCategory: 'Warehousing & Logistics',
  englishLevel: 'Intermediate (Conversational)',
  germanLevel: 'None',
  otherLanguages: '',
  passportAvailability: 'Yes — Valid Indian Passport',
  additionalInfo: '',
  privacyConsent: false,
};

export const CandidatesSection: React.FC<CandidatesSectionProps> = ({ onOpenLegal }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [form, setForm] = useState<CandidateFormState>(INITIAL_STATE);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeFileName, setResumeFileName] = useState<string>('');
  const [resumeNotice, setResumeNotice] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const endpointConfigured = hasConfiguredEndpoint('candidate');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      setResumeFileName('');
      setResumeNotice('');
      return;
    }

    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setResumeFile(null);
      setResumeFileName('');
      setResumeNotice('File exceeds 10 MB limit. Please select a smaller PDF or DOCX resume.');
      return;
    }

    setResumeFile(file);
    setResumeFileName(file.name);
    setResumeNotice(
      endpointConfigured
        ? `Selected: ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB) — will be saved to Google Drive & emailed on submit.`
        : `Selected locally: ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB). Please attach this file in your email client when sending to ${CONTACT_INFO.candidateEmail}.`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setCopied(false);

    let resumeBase64: string | null = null;
    let resumeMimeType: string | null = null;
    if (endpointConfigured && resumeFile) {
      try {
        resumeBase64 = await readFileAsBase64(resumeFile);
        resumeMimeType = resumeFile.type || 'application/octet-stream';
      } catch {
        setResumeNotice('Unable to read the selected resume file. Please re-select and try again.');
        setSubmitting(false);
        return;
      }
    }

    const fields: Array<[string, string]> = [
      ['Full Name', form.fullName],
      ['Email Address', form.email],
      ['Mobile Number', form.mobile],
      ['Current Location', form.currentLocation],
      ['Preferred Destination Country', form.preferredCountry],
      ['Educational Qualification', form.qualification],
      ['Work Experience', form.workExperience],
      ['Current Occupation', form.currentOccupation],
      ['Preferred Job Category', form.preferredJobCategory],
      ['English Communication Level', form.englishLevel],
      ['German Language Level', form.germanLevel],
      ['Other Languages', form.otherLanguages || 'None listed'],
      ['Passport Availability', form.passportAvailability],
      ['Resume / CV File Selected', resumeFileName || 'Not selected — attach CV directly to email'],
      ['Additional Information', form.additionalInfo || 'None'],
      ['Privacy Policy & Candidate Consent', form.privacyConsent ? 'Confirmed by candidate' : 'Not confirmed'],
    ];

    const res = await submitFormPayload({
      formType: 'candidate',
      recipientEmail: CONTACT_INFO.candidateEmail,
      emailSubject: `Candidate Profile Registration — ${form.fullName} (${form.preferredCountry})`,
      summaryTitle: 'HALOPAY TALENT RESOURCE — CANDIDATE PROFILE REGISTRATION',
      fields,
      payload: {
        ...form,
        resumeFileName: resumeFileName || null,
        resumeMimeType,
        resumeBase64,
        submittedAt: new Date().toISOString(),
      },
      extraEmailNote: resumeFileName
        ? `Please remember to attach your CV file (${resumeFileName}) to this email before sending. Do NOT attach passport scans, Aadhaar, or PAN.`
        : 'Please attach your updated CV/Resume (PDF/DOCX) to this email. Do NOT attach passport scans, Aadhaar, or PAN.',
    });

    setResult(res);
    setSubmitting(false);

    // If running in static-email mode (no Google Apps Script endpoint yet), immediately open the pre-filled email draft
    if (res.status === 'prepared-for-email' && res.mailtoHref) {
      window.location.href = res.mailtoHref;
    }

    // Reset form only on confirmed backend storage
    if (res.status === 'confirmed') {
      setForm(INITIAL_STATE);
      setResumeFile(null);
      setResumeFileName('');
      setResumeNotice('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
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
    <section id="candidates" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Narrative & Candidate Benefits */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#1E4E8C]">
              <UserCheck className="h-3.5 w-3.5" />
              <span>For Indian Candidates</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-[#0B1B34] sm:text-4xl leading-tight">
              Your International Career Journey Starts Here.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Explore international employment opportunities and connect with a recruitment team
              that understands the importance of preparation, transparency, and career readiness.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="font-display text-sm font-bold tracking-wide text-[#0B1B34] uppercase">
                Candidate Benefits
              </h3>
              <ul className="mt-4 space-y-3">
                {CANDIDATE_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#1E4E8C]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Security Warning: Sensitive Documents */}
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div className="text-xs leading-relaxed text-amber-950">
                  <p className="font-bold">Candidate Privacy &amp; Document Safety</p>
                  <p className="mt-1">
                    Do <strong>not</strong> upload or email passport scans, Aadhaar cards, PAN
                    cards, or bank documents through this static form. Only basic profile details
                    and a standard CV are needed for initial screening.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Candidate Registration Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="border-b border-slate-200 pb-5">
                <h3 className="font-display text-xl font-bold text-[#0B1B34]">
                  Register Your Profile
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Complete your profile below to prepare your candidate registration for our
                  screening desk.
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-white px-3.5 py-2.5 text-xs text-[#0B1B34]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4E8C]" />
                  <span>
                    {endpointConfigured ? (
                      <>
                        <strong>Live registration connected:</strong> Your profile and PDF/DOCX CV
                        are submitted directly to HaloPay Talent Resource&rsquo;s screening desk
                        (Google Sheets, Drive backup, and{' '}
                        <strong>{CONTACT_INFO.candidateEmail}</strong> email with CV attachment).
                      </>
                    ) : (
                      <>
                        <strong>Static release notice:</strong> This static website does not store
                        your personal details or CV on a server. Submitting validates your profile
                        and prepares a structured email to send directly to{' '}
                        <strong>{CONTACT_INFO.candidateEmail}</strong>.
                      </>
                    )}
                  </span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cand-name" className="block text-xs font-semibold text-slate-700">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-name"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="As per official records"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-email" className="block text-xs font-semibold text-slate-700">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cand-mobile" className="block text-xs font-semibold text-slate-700">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-mobile"
                      name="mobile"
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-location" className="block text-xs font-semibold text-slate-700">
                      Current Location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-location"
                      name="currentLocation"
                      type="text"
                      required
                      value={form.currentLocation}
                      onChange={handleChange}
                      placeholder="City, State (e.g. Hyderabad, Telangana)"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cand-country" className="block text-xs font-semibold text-slate-700">
                      Preferred Destination Country <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cand-country"
                      name="preferredCountry"
                      required
                      value={form.preferredCountry}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Germany">Germany</option>
                      <option value="Czech Republic">Czech Republic</option>
                      <option value="Serbia">Serbia</option>
                      <option value="Italy">Italy</option>
                      <option value="Malta">Malta</option>
                      <option value="Open to Any Target European Country">
                        Open to Any Target European Country
                      </option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cand-category" className="block text-xs font-semibold text-slate-700">
                      Preferred Job Category <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cand-category"
                      name="preferredJobCategory"
                      required
                      value={form.preferredJobCategory}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Retail & Supermarkets">Retail &amp; Supermarkets</option>
                      <option value="Warehousing & Logistics">Warehousing &amp; Logistics</option>
                      <option value="Hospitality & Tourism">Hospitality &amp; Tourism</option>
                      <option value="Manufacturing & Production">Manufacturing &amp; Production</option>
                      <option value="Agriculture & Food Processing">Agriculture &amp; Food Processing</option>
                      <option value="Construction & General Operations">Construction &amp; General Operations</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cand-qual" className="block text-xs font-semibold text-slate-700">
                      Educational Qualification <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-qual"
                      name="qualification"
                      type="text"
                      required
                      value={form.qualification}
                      onChange={handleChange}
                      placeholder="e.g. 12th Pass / ITI / Diploma / Graduate"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-exp" className="block text-xs font-semibold text-slate-700">
                      Work Experience <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-exp"
                      name="workExperience"
                      type="text"
                      required
                      value={form.workExperience}
                      onChange={handleChange}
                      placeholder="e.g. 2 years in Logistics / Fresher"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cand-occ" className="block text-xs font-semibold text-slate-700">
                      Current Occupation <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="cand-occ"
                      name="currentOccupation"
                      type="text"
                      required
                      value={form.currentOccupation}
                      onChange={handleChange}
                      placeholder="e.g. Warehouse Associate / Hospitality Staff"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="cand-passport" className="block text-xs font-semibold text-slate-700">
                      Passport Availability <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cand-passport"
                      name="passportAvailability"
                      required
                      value={form.passportAvailability}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Yes — Valid Indian Passport">Yes — Valid Indian Passport</option>
                      <option value="Applied / Renewal in Progress">Applied / Renewal in Progress</option>
                      <option value="No — Not Applied Yet">No — Not Applied Yet</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="cand-eng" className="block text-xs font-semibold text-slate-700">
                      English Communication Level <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="cand-eng"
                      name="englishLevel"
                      required
                      value={form.englishLevel}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="Basic">Basic</option>
                      <option value="Intermediate (Conversational)">Intermediate</option>
                      <option value="Proficient / Fluent">Proficient / Fluent</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cand-german" className="block text-xs font-semibold text-slate-700">
                      German Level (Optional)
                    </label>
                    <select
                      id="cand-german"
                      name="germanLevel"
                      value={form.germanLevel}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    >
                      <option value="None">None</option>
                      <option value="Basic / Beginner">Basic / Beginner</option>
                      <option value="A1">A1</option>
                      <option value="A2">A2</option>
                      <option value="B1 or above">B1 or above</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cand-other-lang" className="block text-xs font-semibold text-slate-700">
                      Other Languages
                    </label>
                    <input
                      id="cand-other-lang"
                      name="otherLanguages"
                      type="text"
                      value={form.otherLanguages}
                      onChange={handleChange}
                      placeholder="e.g. Hindi, Telugu, Italian"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                    />
                  </div>
                </div>

                {/* Resume Selection (Client-Side Validation, Transparent Static Handling) */}
                <div>
                  <label htmlFor="cand-resume" className="block text-xs font-semibold text-slate-700">
                    Resume / CV Upload (PDF or DOCX — Max 10 MB)
                  </label>
                  <div className="mt-1.5 rounded-md border border-dashed border-slate-300 bg-white p-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2.5 text-xs text-slate-600">
                        <FileText className="h-4 w-4 shrink-0 text-[#1E4E8C]" />
                        <span>
                          {resumeFileName
                            ? resumeFileName
                            : 'Select your CV file (do not upload passport, Aadhaar, or PAN scans)'}
                        </span>
                      </div>
                      <input
                        ref={fileInputRef}
                        id="cand-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="text-xs text-slate-600 file:mr-3 file:rounded-md file:border file:border-slate-300 file:bg-slate-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#0B1B34] hover:file:bg-slate-100"
                      />
                    </div>
                    {resumeNotice && (
                      <p className="mt-2 text-[11.5px] text-slate-600">{resumeNotice}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="cand-additional" className="block text-xs font-semibold text-slate-700">
                    Additional Information
                  </label>
                  <textarea
                    id="cand-additional"
                    name="additionalInfo"
                    rows={3}
                    value={form.additionalInfo}
                    onChange={handleChange}
                    placeholder="Notice period, preferred shift availability, or relevant certifications (avoid sharing government ID numbers)..."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E4E8C] focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20"
                  />
                </div>

                {/* Privacy Policy & Consent Checkbox */}
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      name="privacyConsent"
                      required
                      checked={form.privacyConsent}
                      onChange={handleChange}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1E4E8C] focus:ring-[#1E4E8C]"
                    />
                    <span>
                      I confirm that the details provided are accurate, I have not attached
                      sensitive identity documents (passport scan, Aadhaar, PAN), and I consent to
                      the{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy-policy')}
                        className="font-semibold text-[#1E4E8C] underline underline-offset-2 cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('candidate-consent')}
                        className="font-semibold text-[#1E4E8C] underline underline-offset-2 cursor-pointer"
                      >
                        Candidate Consent Policy
                      </button>
                      . I understand registration does not guarantee employment or visa approval.
                    </span>
                  </label>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1E4E8C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B1B34] disabled:opacity-60 sm:w-auto cursor-pointer"
                  >
                    <UserCheck className="h-4 w-4" />
                    <span>{submitting ? 'Preparing Profile...' : 'Register Your Profile'}</span>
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
                        : 'border-blue-200 bg-white'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#0B1B34] leading-relaxed">
                    {result.message}
                  </p>

                  {result.status !== 'confirmed' && (
                    <>
                      <pre className="mt-3 max-h-48 overflow-auto rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 whitespace-pre-wrap font-mono">
                        {result.formattedSummary}
                      </pre>
                      <div className="mt-3.5 flex flex-wrap gap-3">
                        {result.mailtoHref && (
                          <a
                            href={result.mailtoHref}
                            className="inline-flex items-center gap-2 rounded-md bg-[#0B1B34] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E4E8C]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Email Client ({CONTACT_INFO.candidateEmail})</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1B34] hover:bg-slate-50 cursor-pointer"
                        >
                          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copied ? 'Copied to Clipboard' : 'Copy Formatted Profile'}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
