export type ServiceIconKey =
  | 'key-round'
  | 'building-2'
  | 'repeat'
  | 'trending-up'
  | 'file-check'
  | 'landmark';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedScope: string;
  keyFocusAreas: string[];
  advisoryNote: string;
  icon: ServiceIconKey;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'property-buying',
    number: '01',
    title: 'Property Buying Assistance',
    shortDescription:
      'Structured guidance to help buyers shortlist suitable residential or commercial properties in Bengaluru aligned with their requirements and budget.',
    detailedScope:
      'We assist prospective buyers in clarifying criteria, evaluating relevant options, scheduling site inspections, and coordinating communication throughout the acquisition journey.',
    keyFocusAreas: [
      'Requirement discovery & location shortlisting',
      'Coordinated site visits and property walkthroughs',
      'Structured offer & communication support',
    ],
    advisoryNote:
      'Consultancy guidance supports informed buyer evaluation without substituting independent legal due diligence.',
    icon: 'key-round',
  },
  {
    id: 'property-selling',
    number: '02',
    title: 'Property Selling Assistance',
    shortDescription:
      'Organized representation and buyer coordination for property owners seeking a disciplined, transparent selling process.',
    detailedScope:
      'From structuring property information accurately to qualifying genuine enquiries and facilitating viewings, we help property owners manage sales professionally.',
    keyFocusAreas: [
      'Property positioning & information organization',
      'Enquiry screening and buyer coordination',
      'Guided viewing schedules & feedback updates',
    ],
    advisoryNote:
      'Market outcomes depend on prevailing property demand, location characteristics, and mutually agreed terms.',
    icon: 'building-2',
  },
  {
    id: 'property-resale',
    number: '03',
    title: 'Property Resale',
    shortDescription:
      'Dedicated coordination for secondary-market residential and commercial property transfers between existing owners and new buyers.',
    detailedScope:
      'Resale transactions require careful alignment on timelines, property records, and handover expectations. We coordinate interactions cleanly between participating parties.',
    keyFocusAreas: [
      'Secondary-market residential & plot coordination',
      'Alignment on viewing and negotiation communication',
      'Structured transition & handover planning',
    ],
    advisoryNote:
      'All resale transactions remain subject to owner verification and applicable statutory norms.',
    icon: 'repeat',
  },
  {
    id: 'property-investment',
    number: '04',
    title: 'Property Investment Consultancy',
    shortDescription:
      'Objective real-estate perspective to help clients assess property opportunities based on location context, usability, and long-term goals.',
    detailedScope:
      'We provide structured local market insights and comparative property discussions so clients can evaluate real-estate options against their personal or corporate horizon.',
    keyFocusAreas: [
      'Bengaluru micro-market context & property profiling',
      'Objective discussion of use-case and holding horizon',
      'Evaluation of residential & commercial asset categories',
    ],
    advisoryNote:
      'Property consultancy offers informational guidance only and does not guarantee appreciation, rental yields, or financial returns.',
    icon: 'trending-up',
  },
  {
    id: 'property-documentation',
    number: '05',
    title: 'Property Documentation',
    shortDescription:
      'Systematic coordination and checklist organization for property records, agreements, and supporting transaction paperwork.',
    detailedScope:
      'We assist clients in organizing essential property records, tracking document readiness between parties, and coordinating with relevant documentation professionals.',
    keyFocusAreas: [
      'Document checklist organization & readiness tracking',
      'Coordination of supporting property record collection',
      'Structured handover of compiled documentation sets',
    ],
    advisoryNote:
      'Documentation coordination is administrative and consultative in nature and does not constitute formal legal representation or legal advice.',
    icon: 'file-check',
  },
  {
    id: 'property-registration',
    number: '06',
    title: 'Property Registration Assistance',
    shortDescription:
      'End-to-end scheduling and logistical coordination to help clients navigate property registration procedures smoothly.',
    detailedScope:
      'We support buyers and sellers by coordinating registration timelines, helping organize required documentation beforehand, and assisting with procedural preparedness.',
    keyFocusAreas: [
      'Pre-registration readiness & party coordination',
      'Appointment scheduling & logistical assistance',
      'Post-registration document tracking support',
    ],
    advisoryNote:
      'Registration execution remains governed by applicable Karnataka government authorities and statutory procedures.',
    icon: 'landmark',
  },
];

export const generalConsultationService: ServiceItem = {
  id: 'general-property-consultation',
  number: '07',
  title: 'General Property Consultation',
  shortDescription:
    'Dedicated one-on-one real estate consultation for clients seeking clarity on residential or commercial property options, transaction processes, or next steps in Bengaluru.',
  detailedScope:
    'Whether you are evaluating your initial requirements, comparing localities, or planning timelines for buying, selling, or documentation, we offer calm, structured property guidance tailored to your situation.',
  keyFocusAreas: [
    'Exploratory property discussions & requirement clarification',
    'Overview of Bengaluru locality options and process timelines',
    'Guidance on choosing the right property service pathway',
  ],
  advisoryNote:
    'General property consultations provide informational guidance only and do not constitute formal legal representation.',
  icon: 'building-2',
};
