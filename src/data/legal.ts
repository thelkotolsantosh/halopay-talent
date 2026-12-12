export type LegalSlug =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'candidate-consent'
  | 'recruitment-disclaimer';

export interface LegalDocument {
  slug: LegalSlug;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const LEGAL_DOCUMENTS: Record<LegalSlug, LegalDocument> = {
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle: 'How HaloPay Talent Resource handles employer and candidate enquiry information transparently and securely.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Scope & Static Website Disclosure',
        paragraphs: [
          'HaloPay Talent Resource (operating at https://talent.halopay.in under the HaloPay parent brand) is committed to responsible handling of personal and corporate enquiry data.',
          'This website is currently deployed as a static informational website. Forms displayed on this website do not store your data in a browser database or unverified third-party backend unless an official secure backend endpoint is explicitly integrated and confirmed.',
        ],
      },
      {
        heading: '2. Information You May Share Directly',
        paragraphs: [
          'When you choose to contact us via email (partnerships@halopay.in or talent@halopay.in) or prepare a formatted enquiry using our static forms, you may voluntarily provide:',
        ],
        bullets: [
          'Employer Enquiries: Company name, contact person, business email, destination country, industry, staffing requirements, language criteria, and vacancy notes.',
          'Candidate Profiles: Full name, email address, mobile number, current city/state, preferred destination country, education, work experience, job category preferences, language levels, passport availability status (Yes/No/In Process), and CV/resume.',
        ],
      },
      {
        heading: '3. Sensitive Identity Documents Prohibition',
        paragraphs: [
          'HaloPay Talent Resource does NOT request passport scans, Aadhaar numbers/cards, PAN cards, bank details, or government identity documents through this static website.',
          'Candidates must never attach or submit sensitive government ID documents through unsecured static web forms. Formal verification documents are requested only through verified, secure onboarding channels when a legitimate employer selection stage requires them.',
        ],
      },
      {
        heading: '4. Purpose of Use & Data Sharing',
        paragraphs: [
          'Information voluntarily emailed to HaloPay Talent Resource is used strictly for evaluating candidate suitability, coordinating recruitment screening and workplace preparation, and communicating with prospective international employers or staffing partners with your consent.',
          'We do not sell candidate personal information to third-party data brokers or unrelated marketing entities.',
        ],
      },
      {
        heading: '5. Your Rights & Contact',
        paragraphs: [
          'You may request access to, correction of, or deletion of personal information previously emailed to us by writing to talent@halopay.in (candidates) or partnerships@halopay.in (employers), or by calling +91 8074326739.',
        ],
      },
    ],
  },
  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    subtitle: 'General terms governing use of the HaloPay Talent Resource website and recruitment coordination services.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Nature of Services',
        paragraphs: [
          'HaloPay Talent Resource operates as an India-based international candidate sourcing, preliminary screening, candidate preparation, and recruitment coordination partner. HaloPay Talent Resource is not the direct overseas employer and is not a government embassy, consulate, or visa-issuing authority.',
        ],
      },
      {
        heading: '2. Informational Content & Target Markets',
        paragraphs: [
          'Country profiles (Germany, Czech Republic, Serbia, Italy, and Malta) and industry listings presented on https://talent.halopay.in describe target recruitment sectors and typical role categories. They do not constitute guaranteed job offers, live vacancy commitments, or assurances of immediate deployment.',
        ],
      },
      {
        heading: '3. No Guaranteed Employment or Visa Approval',
        paragraphs: [
          'All hiring decisions, employment contracts, salary terms, work permit sponsorships, and immigration approvals remain strictly subject to the independent evaluation of the relevant overseas employer and the competent immigration and labour authorities of India and the destination country.',
        ],
      },
      {
        heading: '4. Transparent Disclosure of Applicable Charges',
        paragraphs: [
          'HaloPay Talent Resource is committed to ethical and transparent recruitment practices. Any applicable service, preparation, or statutory processing charges (if any exist under applicable law for a specific engagement) will always be disclosed clearly in writing in advance, in full compliance with Indian emigration rules and destination-country legal frameworks. No candidate should ever pay undisclosed or informal fees.',
        ],
      },
      {
        heading: '5. Employer & Partner Responsibilities',
        paragraphs: [
          'International employers and staffing partners engaging HaloPay Talent Resource are independently responsible for providing accurate job descriptions, lawful employment contracts, transparent salary and working-condition terms, and compliance with destination-country labour and immigration laws.',
        ],
      },
      {
        heading: '6. Regulatory & Compliance Notice',
        paragraphs: [
          'HaloPay Talent Resource endeavours to coordinate overseas recruitment workflows in compliance with applicable Indian emigration regulations and destination-country immigration rules. Nothing on this website claims government licensing, accreditation, or official certification unless independently documented and published.',
        ],
      },
    ],
  },
  'candidate-consent': {
    slug: 'candidate-consent',
    title: 'Candidate Consent Policy',
    subtitle: 'Explicit consent principles governing how Indian candidate profiles are screened, prepared, and presented.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Voluntary Registration & Opt-In',
        paragraphs: [
          'Registering a candidate profile or emailing your resume to talent@halopay.in is strictly voluntary. By submitting your profile details, you confirm that all educational, work-experience, and language information provided is accurate and truthful.',
        ],
      },
      {
        heading: '2. Scope of Candidate Consent',
        paragraphs: [
          'By providing explicit consent, you authorise HaloPay Talent Resource to:',
        ],
        bullets: [
          'Review your profile, educational background, and career history for target international roles.',
          'Contact you via email, phone, or messaging regarding screening calls, communication assessments, preparation sessions, or matching employer requirements.',
          'Present your shortlisted profile and CV to verified international employers or overseas recruitment partners solely for recruitment evaluation.',
        ],
      },
      {
        heading: '3. Candidate Preparation Clarifications',
        paragraphs: [
          'Participation in communication assessments, interview coaching, or introductory workplace language orientation (including basic German orientation where relevant) supports employer readiness. Basic language orientation does not constitute an official government or accredited institute language certification (such as Goethe-Institut, TELC, or IELTS).',
        ],
      },
      {
        heading: '4. Withdrawal of Consent',
        paragraphs: [
          'You may withdraw your consent at any time and request removal of your profile from future recruitment consideration by emailing talent@halopay.in with the subject line "Withdraw Candidate Consent".',
        ],
      },
    ],
  },
  'recruitment-disclaimer': {
    slug: 'recruitment-disclaimer',
    title: 'Recruitment Disclaimer & Ethical Compliance',
    subtitle: 'Important compliance disclosures for international employers, recruitment partners, and Indian candidates.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Role Clarification',
        paragraphs: [
          'HaloPay Talent Resource serves as a workforce sourcing, candidate screening, workplace preparation, and recruitment coordination partner in India. We do not issue visas, work permits, or employment contracts on behalf of foreign governments or overseas employers.',
        ],
      },
      {
        heading: '2. Pipeline Figures & Market Focus',
        paragraphs: [
          'References to "150+ Candidates" represent HaloPay Talent Resource’s developing and target Indian candidate sourcing pipeline across our five European focus markets (Germany, Czech Republic, Serbia, Italy, and Malta). It must not be interpreted as a claim of completed overseas deployments, guaranteed placement rates, or active contracted vacancies.',
        ],
      },
      {
        heading: '3. Language & Visa Sponsorship Conditions',
        paragraphs: [
          'Not all international roles are English-only, and not all employers provide visa sponsorship, relocation support, or accommodation. Language proficiency expectations, work permit eligibility, salary ranges, and sponsorship terms are confirmed exclusively per employer and specific vacancy.',
        ],
      },
      {
        heading: '4. Ethical Recruitment Commitments',
        paragraphs: [
          'HaloPay Talent Resource strictly prohibits:',
        ],
        bullets: [
          'Guaranteed visa approval or guaranteed overseas job claims.',
          'Fabricated job vacancies, fake employer logos, or misleading salary projections.',
          'Unverified claims of government authorization, licensing, or accreditation.',
          'Collection of passport scans, Aadhaar, PAN, or sensitive identity documents through unsecured static web forms.',
        ],
      },
      {
        heading: '5. Statutory Compliance',
        paragraphs: [
          'All international recruitment coordination must adhere to applicable Indian emigration and overseas recruitment requirements as well as destination-country employment, labour, and immigration laws. For verification or compliance enquiries, contact partnerships@halopay.in or call +91 8074326739.',
        ],
      },
    ],
  },
};
