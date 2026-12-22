export type FaqCategoryId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface FaqItem {
  number: number;
  categoryId: FaqCategoryId;
  question: string;
  paragraphs: string[];
  bullets?: string[];
  closingParagraph?: string;
}

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  shortLabel: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: 'A', label: 'A. General Information', shortLabel: 'General' },
  { id: 'B', label: 'B. Candidate Registration & Eligibility', shortLabel: 'Registration & Eligibility' },
  { id: 'C', label: 'C. Language & Candidate Preparation', shortLabel: 'Language & Preparation' },
  { id: 'D', label: 'D. Jobs, Salaries & Visa Information', shortLabel: 'Jobs, Salaries & Visas' },
  { id: 'E', label: 'E. Recruitment Process, Safety & Documentation', shortLabel: 'Process, Safety & Docs' },
];

export const FAQ_ITEMS: FaqItem[] = [
  // A. General Information
  {
    number: 1,
    categoryId: 'A',
    question: 'What is HaloPay Talent Resource?',
    paragraphs: [
      'HaloPay Talent Resource is an India-based international workforce sourcing and recruitment initiative focused on connecting Indian candidates with overseas employment opportunities. We work towards building relationships with international employers and recruitment agencies through candidate sourcing, preliminary screening, assessment, preparation, and recruitment coordination.',
    ],
  },
  {
    number: 2,
    categoryId: 'A',
    question: 'Which countries does HaloPay Talent Resource focus on?',
    paragraphs: ['Our initial international recruitment focus includes five European markets:'],
    bullets: ['Germany', 'Czech Republic', 'Serbia', 'Italy', 'Malta'],
    closingParagraph:
      'Our recruitment coverage and opportunities depend on employer requirements, applicable immigration regulations, and available vacancies.',
  },
  {
    number: 3,
    categoryId: 'A',
    question: 'What industries do you recruit for?',
    paragraphs: ['We focus on multiple employment sectors, including:'],
    bullets: [
      'Retail and supermarkets',
      'Warehousing and logistics',
      'Hospitality and tourism',
      'Manufacturing and production',
      'Food processing',
      'Agriculture',
      'Construction and general operations',
    ],
    closingParagraph: 'Specific recruitment categories depend on employer requirements.',
  },
  {
    number: 4,
    categoryId: 'A',
    question: 'Does HaloPay work directly with international employers?',
    paragraphs: [
      'We aim to establish partnerships with international employers, staffing companies, recruitment agencies, and workforce outsourcing organizations. Our services focus on candidate sourcing, screening, preparation, and recruitment coordination.',
    ],
  },
  {
    number: 5,
    categoryId: 'A',
    question: 'How can an international recruitment agency partner with HaloPay?',
    paragraphs: [
      'International recruitment agencies can contact our partnership team at partnerships@halopay.in. Please share your company information, recruitment requirements, target positions, destination country, and expected candidate qualifications. Our team can review the requirements and discuss potential collaboration.',
    ],
  },

  // B. Candidate Registration & Eligibility
  {
    number: 6,
    categoryId: 'B',
    question: 'Who can register with HaloPay Talent Resource?',
    paragraphs: [
      'Indian citizens who are interested in exploring international employment opportunities may register their profiles. Candidates from different educational backgrounds and professional experience levels can express interest, depending on the requirements of individual vacancies.',
    ],
  },
  {
    number: 7,
    categoryId: 'B',
    question: 'Do I need previous international work experience?',
    paragraphs: [
      'No. International work experience is not universally mandatory. Some employers consider candidates with relevant Indian work experience, while certain entry-level positions may accept candidates without previous international employment experience.',
    ],
  },
  {
    number: 8,
    categoryId: 'B',
    question: 'Can freshers apply for overseas jobs?',
    paragraphs: [
      'Yes, depending on the vacancy. Some employers consider freshers for entry-level positions in hospitality, warehousing, retail, production, and support operations. Selection depends on the employer’s eligibility criteria.',
    ],
  },
  {
    number: 9,
    categoryId: 'B',
    question: 'Is a passport mandatory to register?',
    paragraphs: [
      'A valid passport is generally necessary for international travel and employment-related immigration procedures. However, candidates may initially submit their profiles without a passport if the relevant registration process permits it. A passport will be required at the appropriate stage of recruitment and visa processing.',
    ],
  },
  {
    number: 10,
    categoryId: 'B',
    question: 'How do I register as a candidate?',
    paragraphs: [
      'You can register through the Candidate Registration section on our website. Submit your basic details, educational background, work experience, preferred destination, and updated resume. Our recruitment team can review your profile against relevant requirements.',
    ],
  },

  // C. Language & Candidate Preparation
  {
    number: 11,
    categoryId: 'C',
    question: 'Is English mandatory for overseas employment?',
    paragraphs: [
      'Language requirements vary by employer and position. Some employers accept candidates with basic English communication skills, while others require stronger proficiency. The specific language requirements will be communicated for each vacancy.',
    ],
  },
  {
    number: 12,
    categoryId: 'C',
    question: 'Is German mandatory to work in Germany?',
    paragraphs: [
      'Not every position has the same language requirements. Some international workplaces may consider English-speaking candidates, while many customer-facing, retail, healthcare, and operational roles require German proficiency. Candidates should check the specific job requirements before applying.',
    ],
  },
  {
    number: 13,
    categoryId: 'C',
    question: 'Do I need to know Czech, Italian, Serbian, or Maltese?',
    paragraphs: [
      'Language requirements depend on the destination country, job category, and employer. English may be sufficient for certain international workplaces, while local-language knowledge can be necessary or advantageous for other positions.',
    ],
  },
  {
    number: 14,
    categoryId: 'C',
    question: 'Does HaloPay provide language training?',
    paragraphs: [
      'HaloPay aims to support candidate preparation through basic language orientation, English communication practice, workplace vocabulary, and country-specific awareness. The availability and scope of training depend on the recruitment program. Such preparation does not constitute an official language certification.',
    ],
  },
  {
    number: 15,
    categoryId: 'C',
    question: 'How does HaloPay prepare candidates for international employment?',
    paragraphs: ['Our proposed candidate preparation process includes:'],
    bullets: [
      'Resume and profile preparation.',
      'Preliminary communication assessment.',
      'Interview preparation.',
      'Workplace etiquette orientation.',
      'Country-specific employment awareness.',
      'Basic language exposure where applicable.',
      'Role-specific readiness guidance.',
    ],
    closingParagraph:
      'The objective is to help candidates understand international workplace expectations before employer interviews.',
  },

  // D. Jobs, Salaries & Visa Information
  {
    number: 16,
    categoryId: 'D',
    question: 'Does HaloPay guarantee overseas employment?',
    paragraphs: [
      'No. Employment is subject to employer selection, interview performance, qualification verification, and vacancy availability. We do not guarantee job offers or employment outcomes.',
    ],
  },
  {
    number: 17,
    categoryId: 'D',
    question: 'Does HaloPay provide visa sponsorship?',
    paragraphs: [
      'Visa sponsorship depends on the employer, the job position, and the immigration rules of the destination country. Where an employer offers sponsorship or work-permit support, the relevant conditions will be communicated during the recruitment process.',
    ],
  },
  {
    number: 18,
    categoryId: 'D',
    question: 'Does HaloPay arrange work permits and employment visas?',
    paragraphs: [
      'HaloPay’s recruitment activities focus on candidate sourcing, preparation, and recruitment coordination. Work permits and immigration approvals are handled by the appropriate employers, authorized representatives, and government authorities, as applicable. We do not issue visas or independently guarantee immigration approval.',
    ],
  },
  {
    number: 19,
    categoryId: 'D',
    question: 'What salary can I expect in Germany, Czech Republic, Serbia, Italy, or Malta?',
    paragraphs: [
      'Salary depends on the destination country, employer, position, experience, working hours, and applicable employment regulations. Specific compensation details should be reviewed in the employer’s written job offer or employment contract. Candidates should also understand deductions, accommodation arrangements, overtime, and living expenses before accepting an offer.',
    ],
  },
  {
    number: 20,
    categoryId: 'D',
    question: 'Are accommodation and food provided by employers?',
    paragraphs: [
      'This depends entirely on the employer and the employment agreement. Some employers may provide accommodation, subsidized meals, or other benefits, while others do not. Candidates should verify these details before accepting an employment offer.',
    ],
  },

  // E. Recruitment Process, Safety & Documentation
  {
    number: 21,
    categoryId: 'E',
    question: 'How long does the overseas recruitment process take?',
    paragraphs: [
      'Recruitment timelines vary depending on employer requirements, candidate availability, interviews, document verification, work-permit procedures, and visa processing. There is no universal processing timeline. Candidates will be informed of relevant timelines when specific vacancies and employer processes are confirmed.',
    ],
  },
  {
    number: 22,
    categoryId: 'E',
    question: 'What documents are required for overseas recruitment?',
    paragraphs: [
      'Depending on the vacancy and destination country, candidates may be asked to provide:',
    ],
    bullets: [
      'Updated resume.',
      'Valid passport.',
      'Educational certificates.',
      'Previous employment records.',
      'Relevant professional certificates.',
      'Experience letters, where applicable.',
      'Other documents requested by the employer or authorized immigration authorities.',
    ],
    closingParagraph:
      'Sensitive documents should only be submitted through verified and secure channels when required.',
  },
  {
    number: 23,
    categoryId: 'E',
    question: 'Does HaloPay charge candidates for registration or recruitment?',
    paragraphs: [
      'Any applicable candidate charges, if permitted by law, must be disclosed transparently before the relevant service is provided. Registration, training, recruitment, and other services must have clearly communicated terms. No candidate should make payments to an unverified individual or account.',
    ],
  },
  {
    number: 24,
    categoryId: 'E',
    question: 'How can candidates verify the authenticity of an overseas job opportunity?',
    paragraphs: ['Candidates should:'],
    bullets: [
      'Verify the identity of the employer.',
      'Review the official job description.',
      'Confirm salary and employment conditions in writing.',
      'Understand work-permit and visa requirements.',
      'Check the recruitment intermediary’s authorization where applicable.',
      'Avoid making payments based on verbal promises.',
      'Never travel for employment without appropriate authorization.',
    ],
    closingParagraph:
      'Candidates can contact HaloPay through its official business email addresses for clarification.',
  },
  {
    number: 25,
    categoryId: 'E',
    question: 'How can I contact HaloPay Talent Resource?',
    paragraphs: [
      'For international recruitment partnerships, employer enquiries, and candidate registration assistance, contact us through the following official channels:',
    ],
    bullets: [
      'Contact Person: Santosh T',
      'Phone: +91 8019542500',
      'International Partnerships: partnerships@halopay.in',
      'Candidate Recruitment: talent@halopay.in',
      'Website: https://talent.halopay.in',
    ],
    closingParagraph:
      'We welcome enquiries from international employers, recruitment agencies, staffing organizations, and Indian candidates interested in exploring overseas career opportunities.',
  },
];

export const FAQ_DISCLAIMER =
  'The information on this website is for general recruitment guidance. Job availability, eligibility, compensation, language requirements, employer sponsorship, recruitment charges, and immigration procedures vary by vacancy and destination country. All employment and immigration decisions remain subject to the relevant employers and competent authorities. HaloPay Talent Resource does not guarantee employment or visa approval.';
