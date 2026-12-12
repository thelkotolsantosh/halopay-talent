export type SkillCategory = 'Skilled' | 'Semi-Skilled' | 'Entry-Level';

export interface IndustryRole {
  title: string;
  level: SkillCategory;
}

export interface IndustryProfile {
  id: string;
  name: string;
  iconName: 'Store' | 'Package' | 'Hotel' | 'Factory' | 'Sprout' | 'HardHat';
  description: string;
  skillRange: SkillCategory[];
  roles: IndustryRole[];
  keyMarkets: string[];
}

export const SKILL_TIERS: {
  category: SkillCategory;
  summary: string;
  criteria: string;
}[] = [
  {
    category: 'Skilled',
    summary: 'Trade-experienced or technically trained personnel',
    criteria: 'Verifiable multi-year role experience, technical/vocational qualification (ITI/Diploma/Trade), and role-specific operational competence.',
  },
  {
    category: 'Semi-Skilled',
    summary: 'Process-familiar operational & equipment-assisted staff',
    criteria: 'Prior experience in warehousing, assembly lines, food processing, commercial kitchens, or retail operations with safety/SOP familiarity.',
  },
  {
    category: 'Entry-Level',
    summary: 'Structured support & foundational operational roles',
    criteria: 'Motivated candidates screened for communication, physical readiness, shift discipline, and pre-departure workplace orientation.',
  },
];

export const INDUSTRIES: IndustryProfile[] = [
  {
    id: 'retail-supermarkets',
    name: 'Retail & Supermarkets',
    iconName: 'Store',
    description:
      'Reliable store-floor, stockroom, and inventory personnel prepared for fast-paced European retail chains and supermarket distribution environments.',
    skillRange: ['Semi-Skilled', 'Entry-Level'],
    roles: [
      { title: 'Shelf Display Assistants', level: 'Entry-Level' },
      { title: 'Store Assistants', level: 'Semi-Skilled' },
      { title: 'Stock Replenishment', level: 'Entry-Level' },
      { title: 'Warehouse Assistants', level: 'Semi-Skilled' },
      { title: 'Inventory Support', level: 'Semi-Skilled' },
    ],
    keyMarkets: ['Germany', 'Malta'],
  },
  {
    id: 'warehousing-logistics',
    name: 'Warehousing & Logistics',
    iconName: 'Package',
    description:
      'Structured supply-chain personnel screened for accuracy, shift reliability, safety compliance, and high-volume fulfilment operations.',
    skillRange: ['Semi-Skilled', 'Entry-Level'],
    roles: [
      { title: 'Warehouse Associates', level: 'Semi-Skilled' },
      { title: 'Packing Assistants', level: 'Entry-Level' },
      { title: 'Order Pickers', level: 'Semi-Skilled' },
      { title: 'Dispatch Assistants', level: 'Semi-Skilled' },
      { title: 'Material Handling Support', level: 'Entry-Level' },
    ],
    keyMarkets: ['Germany', 'Czech Republic', 'Serbia', 'Italy'],
  },
  {
    id: 'hospitality-tourism',
    name: 'Hospitality & Tourism',
    iconName: 'Hotel',
    description:
      'Service-oriented hospitality candidates prepared in workplace hygiene, guest etiquette, and back-of-house operational standards.',
    skillRange: ['Semi-Skilled', 'Entry-Level'],
    roles: [
      { title: 'Hotel Housekeeping', level: 'Entry-Level' },
      { title: 'Kitchen Assistants', level: 'Semi-Skilled' },
      { title: 'Restaurant Support', level: 'Semi-Skilled' },
      { title: 'Cleaning Staff', level: 'Entry-Level' },
      { title: 'Hospitality Assistants', level: 'Entry-Level' },
    ],
    keyMarkets: ['Germany', 'Czech Republic', 'Serbia', 'Italy', 'Malta'],
  },
  {
    id: 'manufacturing-production',
    name: 'Manufacturing & Production',
    iconName: 'Factory',
    description:
      'Disciplined factory and production-floor candidates evaluated for quality adherence, assembly precision, and multi-shift consistency.',
    skillRange: ['Skilled', 'Semi-Skilled', 'Entry-Level'],
    roles: [
      { title: 'Production Operators', level: 'Skilled' },
      { title: 'Assembly Line Workers', level: 'Semi-Skilled' },
      { title: 'Packaging Assistants', level: 'Entry-Level' },
      { title: 'Quality Inspection Assistants', level: 'Semi-Skilled' },
      { title: 'Factory Support Workers', level: 'Entry-Level' },
    ],
    keyMarkets: ['Germany', 'Czech Republic', 'Serbia', 'Italy'],
  },
  {
    id: 'agriculture-food-processing',
    name: 'Agriculture & Food Processing',
    iconName: 'Sprout',
    description:
      'Dependable workforce candidates suited for seasonal agricultural operations, cold-chain packing, and hygiene-controlled food processing lines.',
    skillRange: ['Semi-Skilled', 'Entry-Level'],
    roles: [
      { title: 'Farm Assistants', level: 'Entry-Level' },
      { title: 'Food Processing Workers', level: 'Semi-Skilled' },
      { title: 'Packing Workers', level: 'Entry-Level' },
      { title: 'Harvesting Assistants', level: 'Entry-Level' },
    ],
    keyMarkets: ['Germany', 'Serbia', 'Italy'],
  },
  {
    id: 'construction-general-operations',
    name: 'Construction & General Operations',
    iconName: 'HardHat',
    description:
      'Safety-conscious site, maintenance, and operational support staff vetted for practical experience and project-environment readiness.',
    skillRange: ['Skilled', 'Semi-Skilled', 'Entry-Level'],
    roles: [
      { title: 'General Construction Assistants', level: 'Entry-Level' },
      { title: 'Site Support Workers', level: 'Semi-Skilled' },
      { title: 'Maintenance Assistants', level: 'Skilled' },
    ],
    keyMarkets: ['Serbia', 'Italy', 'Malta'],
  },
];
