export type CountrySlug = 'germany' | 'czech-republic' | 'serbia' | 'italy' | 'malta';

export interface CountryProfile {
  slug: CountrySlug;
  name: string;
  regionLabel: string;
  image: string;
  imageAlt: string;
  targetIndustries: string[];
  introduction: string;
  industriesHiring: string[];
  commonJobCategories: {
    level: 'Skilled' | 'Semi-Skilled' | 'Entry-Level';
    roles: string[];
  }[];
  typicalCandidateRequirements: string[];
  languageExpectations: string;
  englishOpportunities: string;
  workPermitAndVisa: string;
  employerSponsoredRecruitment: string;
  candidatePreparation: string[];
  mapCoords: { x: number; y: number; labelOffsetY?: number };
}

export const COUNTRIES: CountryProfile[] = [
  {
    slug: 'germany',
    name: 'Germany',
    regionLabel: 'Western / Central Europe',
    image: './images/country-germany.jpg',
    imageAlt: 'Modern German logistics and warehousing operations facility in daylight',
    targetIndustries: [
      'Warehousing and Logistics',
      'Retail and Supermarkets',
      'Hospitality',
      'Manufacturing',
      'Food Processing',
      'General Support Roles',
    ],
    introduction:
      'Germany represents Europe’s largest industrial and logistics economy, with sustained demand for structured international workforce support across supply chain operations, retail distribution, food production, hospitality, and manufacturing environments.',
    industriesHiring: [
      'Distribution centres, e-commerce fulfilment, and supply chain logistics',
      'Supermarket chains, retail stock replenishment, and store operations',
      'Hotels, commercial kitchens, and hospitality support operations',
      'Industrial manufacturing, assembly lines, and quality support',
      'Food processing, cold-chain packaging, and hygiene-controlled facilities',
      'Facility maintenance and general operational support roles',
    ],
    commonJobCategories: [
      {
        level: 'Skilled',
        roles: ['Production Technicians (role-dependent)', 'Experienced Machine Operators', 'Hospitality & Culinary Support Specialists'],
      },
      {
        level: 'Semi-Skilled',
        roles: ['Order Pickers & Scanner Operators', 'Warehouse Associates', 'Assembly Line Workers', 'Quality Inspection Assistants'],
      },
      {
        level: 'Entry-Level',
        roles: ['Shelf Display & Stock Replenishment Assistants', 'Packing & Dispatch Assistants', 'Hotel Housekeeping & Kitchen Helpers', 'General Support Workers'],
      },
    ],
    typicalCandidateRequirements: [
      'Valid Indian passport (or application in progress) and verifiable identity/education documentation',
      'Relevant prior work experience or demonstrable aptitude for structured shift-based environments',
      'Physical readiness for standing, handling, or operational roles where applicable',
      'Clean background record and commitment to German workplace safety and punctuality standards',
      'Willingness to complete pre-departure orientation and language preparation where required',
    ],
    languageExpectations:
      'Basic German (typically A1–A2 for operational roles and B1+ for customer-facing or regulated skilled trades) is commonly expected by German employers. Exact language thresholds depend on the employer, role, and applicable visa pathway.',
    englishOpportunities:
      'Selected international logistics hubs, international hotel groups, and multilingual workplaces may accept English-speaking candidates with basic workplace German. However, English-only roles are limited and must be confirmed individually for each employer and vacancy.',
    workPermitAndVisa:
      'Employment in Germany requires appropriate legal authorization under German immigration regulations (such as Federal Employment Agency approval, recognised qualification routes, or other applicable national work permit categories). HaloPay Talent Resource is not a visa-issuing authority; eligibility and approvals are determined solely by German authorities and the hiring employer.',
    employerSponsoredRecruitment:
      'Where German employers or licensed European staffing partners recruit from India, they define contract terms, onboarding support, accommodation arrangements, and sponsorship scope on a vacancy-by-vacancy basis. Employer sponsorship is never universal and is confirmed only against specific employer mandates.',
    candidatePreparation: [
      'Structured English communication review and workplace terminology readiness',
      'Foundational German workplace orientation (greetings, safety signage, shift vocabulary — not an official Goethe/TELC certification)',
      'European CV formatting and structured video-interview preparation',
      'Orientation on German punctuality, workplace safety (Arbeitssicherheit), and shift discipline',
      'Checklist guidance on educational, experience, and employer-requested documentation',
    ],
    mapCoords: { x: 252, y: 112, labelOffsetY: -14 },
  },
  {
    slug: 'czech-republic',
    name: 'Czech Republic',
    regionLabel: 'Central Europe',
    image: './images/country-czech.jpg',
    imageAlt: 'Modern Central European precision manufacturing and technology park in the Czech Republic',
    targetIndustries: [
      'Manufacturing',
      'Automotive',
      'Warehousing',
      'Logistics',
      'Hospitality',
      'Production Operations',
    ],
    introduction:
      'Located at the industrial crossroads of Central Europe, the Czech Republic maintains one of the region’s highest concentrations of automotive supply-chain manufacturing, industrial assembly plants, and cross-border logistics distribution hubs.',
    industriesHiring: [
      'Automotive component assembly and tier-1/tier-2 manufacturing plants',
      'Industrial production lines, CNC/machine support, and quality control',
      'Central European regional warehousing and freight logistics centres',
      'Urban hospitality, hotel operations, and food service venues',
      'Packaging, material handling, and shift-based factory operations',
    ],
    commonJobCategories: [
      {
        level: 'Skilled',
        roles: ['Experienced Production Operators', 'Automotive Line Technicians', 'Maintenance Support Staff'],
      },
      {
        level: 'Semi-Skilled',
        roles: ['Assembly Line Workers', 'Warehouse Associates', 'Material Handling & Dispatch Assistants', 'Quality Inspection Assistants'],
      },
      {
        level: 'Entry-Level',
        roles: ['Packaging Assistants', 'Factory Support Workers', 'Hotel Housekeeping & Kitchen Support'],
      },
    ],
    typicalCandidateRequirements: [
      'Secondary school, ITI, diploma, or relevant practical work history matching role specifications',
      'Reliability in multi-shift industrial or warehouse rosters',
      'Ability to follow written/visual SOPs, safety guidelines, and production quality checks',
      'Basic English communication for initial screening and onboarding coordination',
      'Valid passport and complete, verifiable work history documents',
    ],
    languageExpectations:
      'Czech is the primary workplace language across domestic facilities, while international manufacturing and logistics sites often operate with bilingual supervisors or English-language SOPs. Language requirements vary strictly by employer.',
    englishOpportunities:
      'Certain multinational automotive suppliers, logistics centres, and international hospitality venues consider English-speaking Indian candidates, particularly when paired with structured on-site training. English-only availability is confirmed per vacancy.',
    workPermitAndVisa:
      'Non-EU nationals generally require a Czech Employee Card or applicable national work/residence permit tied to a registered vacancy and employer quota/program rules. All permit decisions rest with the Czech Ministry of the Interior and consular authorities.',
    employerSponsoredRecruitment:
      'Czech employers and recruitment partners typically outline contract duration, shift structure, accommodation options, and permit coordination steps during mandate intake. Sponsorship eligibility is confirmed strictly per employer requirement.',
    candidatePreparation: [
      'Preliminary technical/aptitude screening for industrial and warehouse suitability',
      'English communication assessment and interview simulation',
      'Orientation on Central European shift culture, lean manufacturing discipline, and PPE compliance',
      'Standardised European profile & CV preparation for employer review',
      'Documentation readiness guidance aligned with employer checklists',
    ],
    mapCoords: { x: 292, y: 126, labelOffsetY: -14 },
  },
  {
    slug: 'serbia',
    name: 'Serbia',
    regionLabel: 'Southeast Europe',
    image: './images/country-serbia.jpg',
    imageAlt: 'Contemporary commercial business and logistics complex in Belgrade, Serbia',
    targetIndustries: [
      'Manufacturing',
      'Construction',
      'Warehousing',
      'Hospitality',
      'Food Processing',
      'General Labour',
    ],
    introduction:
      'Serbia has emerged as an active Southeast European manufacturing, infrastructure, and logistics corridor, with growing international investment across industrial parks, commercial construction, food production, and hospitality services.',
    industriesHiring: [
      'Industrial manufacturing plants and production assembly facilities',
      'Commercial building, civil infrastructure, and site operations',
      'Warehousing, supply chain distribution, and material handling',
      'Food processing, agricultural packaging, and cold-storage operations',
      'Hotels, catering, and restaurant support services',
      'General facility and operational labour categories',
    ],
    commonJobCategories: [
      {
        level: 'Skilled',
        roles: ['Site & Maintenance Assistants (experienced)', 'Production Machine Operators'],
      },
      {
        level: 'Semi-Skilled',
        roles: ['Construction Site Support Workers', 'Food Processing Workers', 'Warehouse & Dispatch Assistants', 'Assembly & Packaging Operators'],
      },
      {
        level: 'Entry-Level',
        roles: ['General Labour & Site Helpers', 'Packing Workers', 'Kitchen & Housekeeping Assistants'],
      },
    ],
    typicalCandidateRequirements: [
      'Verifiable prior experience in industrial, construction, food handling, or operational roles (as specified by the employer)',
      'Medical and physical fitness appropriate for active workplace duties',
      'Basic functional English comprehension for safety instructions and coordination',
      'Valid Indian passport and transparent personal documentation',
      'Commitment to contract terms and local workplace conduct standards',
    ],
    languageExpectations:
      'Serbian is used widely across local workplaces, while international contractors and project-based employers frequently coordinate teams in basic English. Specific language expectations are confirmed per employer mandate.',
    englishOpportunities:
      'International project sites, export-oriented factories, and hospitality teams may accept English-speaking candidates, though not all vacancies operate exclusively in English.',
    workPermitAndVisa:
      'Foreign workers require appropriate Serbian entry visas (such as Visa D where applicable) and unified residence/work authorization processed under Serbian labour and immigration law. Final approvals remain solely under Serbian government authorities.',
    employerSponsoredRecruitment:
      'Employer-initiated recruitment mandates in Serbia typically specify work schedules, site location, accommodation/meal provisions (where offered), and permit coordination responsibilities per project and employer.',
    candidatePreparation: [
      'Structured initial screening and work-experience verification',
      'Workplace safety awareness for construction, factory, and warehouse environments',
      'Basic English safety and operational communication assessment',
      'Interview coaching and realistic briefing on living and working conditions in Serbia',
      'Document organization guidance prior to employer submission',
    ],
    mapCoords: { x: 330, y: 176, labelOffsetY: 18 },
  },
  {
    slug: 'italy',
    name: 'Italy',
    regionLabel: 'Southern Europe',
    image: './images/country-italy.jpg',
    imageAlt: 'Contemporary Northern Italian commercial and hospitality courtyard in daylight',
    targetIndustries: [
      'Hospitality',
      'Agriculture',
      'Food Processing',
      'Manufacturing',
      'Warehousing',
      'Construction',
    ],
    introduction:
      'Italy combines a major European manufacturing base in the north with globally recognised hospitality, agri-food processing, logistics, and seasonal agricultural sectors seeking dependable workforce sourcing support.',
    industriesHiring: [
      'Hotels, resorts, restaurants, and seasonal hospitality operations',
      'Commercial agriculture, greenhouses, and harvesting operations',
      'Food processing, dairy/produce packing, and agri-industrial plants',
      'Light and medium manufacturing and industrial packaging',
      'Logistics warehousing and freight distribution hubs',
      'General construction and site maintenance support',
    ],
    commonJobCategories: [
      {
        level: 'Skilled',
        roles: ['Experienced Production Operators', 'Maintenance & Technical Support Assistants'],
      },
      {
        level: 'Semi-Skilled',
        roles: ['Food Processing Workers', 'Warehouse Associates & Order Pickers', 'Construction Site Assistants', 'Kitchen Support Staff'],
      },
      {
        level: 'Entry-Level',
        roles: ['Farm & Harvesting Assistants', 'Packing Workers', 'Hotel Housekeeping & Cleaning Staff', 'Restaurant Support Assistants'],
      },
    ],
    typicalCandidateRequirements: [
      'Relevant background in hospitality, food handling, agriculture, warehousing, or construction',
      'Adherence to European food hygiene (HACCP awareness where relevant) and workplace safety norms',
      'Adaptability to seasonal or shift-based operational calendars',
      'Basic English communication and openness to learning introductory workplace Italian',
      'Valid passport and complete personal/employment records',
    ],
    languageExpectations:
      'Italian is the primary working language across most workplaces. Depending on the sector and employer, basic English may be accepted initially for back-of-house, agricultural, or warehouse teams, while guest-facing roles typically expect Italian.',
    englishOpportunities:
      'International tourist properties, export logistics hubs, and multinational operations may offer English-accessible back-of-house or operational roles, subject strictly to each employer’s requirements.',
    workPermitAndVisa:
      'Non-EU recruitment into Italy generally operates under Italy’s statutory quota system (Decreto Flussi) for seasonal and non-seasonal work authorization (Nulla Osta) and consular work visas. Quotas, timelines, and approvals are strictly governed by Italian authorities.',
    employerSponsoredRecruitment:
      'Italian employers and authorized staffing partners initiate sponsorship applications in line with Italian labour quotas and contract standards. Visa sponsorship is determined exclusively per approved employer mandate.',
    candidatePreparation: [
      'Screening for sector suitability across hospitality, agri-food, logistics, and manufacturing',
      'Workplace hygiene, hospitality etiquette, and safety readiness briefing',
      'CV standardization and employer interview preparation',
      'Country-specific orientation on Italian workplace expectations and seasonal vs. long-term schedules',
      'Checklist coordination for employer-requested personal and experience documents',
    ],
    mapCoords: { x: 274, y: 188, labelOffsetY: 18 },
  },
  {
    slug: 'malta',
    name: 'Malta',
    regionLabel: 'Mediterranean / EU',
    image: './images/country-malta.jpg',
    imageAlt: 'Contemporary Mediterranean hospitality and commercial waterfront in Valletta, Malta',
    targetIndustries: [
      'Hospitality',
      'Housekeeping',
      'Food Services',
      'Tourism',
      'Retail',
      'General Operations',
    ],
    introduction:
      'As an English-speaking European Union member state with a dynamic hospitality, tourism, food-service, and retail services economy, Malta attracts significant interest from both European operators and English-proficient Indian talent.',
    industriesHiring: [
      'Hotels, resorts, boutique accommodations, and housekeeping services',
      'Restaurants, cafés, commercial kitchens, and catering operations',
      'Tourism, leisure, and guest-service support operations',
      'Supermarkets, retail outlets, and inventory replenishment',
      'General commercial operations, cleaning, and facility support',
    ],
    commonJobCategories: [
      {
        level: 'Skilled',
        roles: ['Experienced Hospitality & Kitchen Support Specialists', 'Facility Maintenance Assistants'],
      },
      {
        level: 'Semi-Skilled',
        roles: ['Store & Retail Assistants', 'Food Service & Restaurant Support', 'Hospitality Operations Assistants'],
      },
      {
        level: 'Entry-Level',
        roles: ['Hotel Housekeeping Staff', 'Kitchen Assistants', 'Cleaning & General Operations Staff', 'Stock Replenishment Assistants'],
      },
    ],
    typicalCandidateRequirements: [
      'Clear spoken English communication suited to international hospitality and retail teams',
      'Prior hospitality, food service, housekeeping, retail, or customer-support experience preferred',
      'Professional personal presentation, service mindset, and shift flexibility',
      'Clean background record and verifiable references/work certificates',
      'Valid passport and readiness to comply with Maltese employment procedures',
    ],
    languageExpectations:
      'English is an official language of Malta alongside Maltese, making functional-to-proficient English a primary requirement across hospitality, retail, and general operations roles.',
    englishOpportunities:
      'Compared to other European markets, Malta offers broader English-speaking workplace environments across hospitality, tourism, and retail. Even so, exact English proficiency levels and role suitability are verified individually by each employer.',
    workPermitAndVisa:
      'Third-country nationals generally require a Maltese Single Permit (combining residence and employment authorization) applied for through Malta’s competent authorities, alongside applicable pre-departure hospitality/skills verification where mandated. Approvals rest solely with Maltese authorities.',
    employerSponsoredRecruitment:
      'Maltese employers and licensed recruitment partners define sponsorship terms, onboarding timelines, and workplace conditions per vacancy. Sponsorship is never guaranteed and depends on formal employer selection and regulatory approval.',
    candidatePreparation: [
      'Spoken English communication assessment tailored to hospitality and service environments',
      'Hospitality etiquette, guest-interaction standards, and workplace grooming orientation',
      'Structured CV preparation and mock employer video interviews',
      'Country orientation covering Maltese workplace standards and service expectations',
      'Documentation awareness aligned with employer and regulatory checklists',
    ],
    mapCoords: { x: 288, y: 232, labelOffsetY: 18 },
  },
];

export function getCountryBySlug(slug: string): CountryProfile | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}
