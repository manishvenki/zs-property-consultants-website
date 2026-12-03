export type ManagementIconKey =
  | 'users'
  | 'inbox'
  | 'folder-kanban'
  | 'map-pin'
  | 'message-square'
  | 'clipboard-check';

export interface ManagementArea {
  id: string;
  title: string;
  description: string;
  scopeDetail: string;
  icon: ManagementIconKey;
}

export const managementData = {
  eyebrow: 'What We Manage',
  title: 'Operational Precision Across Every Stage',
  description:
    'Behind every smooth property engagement lies attentive coordination. ZS Property Consultants manages the day-to-day operational workflows that keep clients informed and transactions organized.',
  image: '/images/commercial-consultancy-space.jpg',
  imageAlt:
    'Sophisticated modern Bengaluru corporate property consultancy lounge with charcoal stone and teak furnishings',
  areas: [
    {
      id: 'client-coordination',
      title: 'Property-Related Client Coordination',
      description:
        'Aligning buyers, sellers, and stakeholders with clear timelines, respectful follow-ups, and single-point communication.',
      scopeDetail: 'Dedicated engagement tracking',
      icon: 'users',
    },
    {
      id: 'enquiry-lead-management',
      title: 'Property Enquiries & Lead Management',
      description:
        'Receiving, categorizing, and responding to property enquiries methodically so genuine opportunities receive timely attention.',
      scopeDetail: 'Structured enquiry workflows',
      icon: 'inbox',
    },
    {
      id: 'info-documentation-coord',
      title: 'Property Information & Documentation Coordination',
      description:
        'Organizing property specifications, supporting records, and checklist milestones for transparent review.',
      scopeDetail: 'Verified record organization',
      icon: 'folder-kanban',
    },
    {
      id: 'site-visit-coordination',
      title: 'Site Visit Coordination',
      description:
        'Planning and scheduling accompanied property visits across Bengaluru with clear preparation and context.',
      scopeDetail: 'Scheduled on-ground visits',
      icon: 'map-pin',
    },
    {
      id: 'client-communication',
      title: 'Client Communication',
      description:
        'Maintaining consistent, factual updates throughout discussions so clients always know the current status and next step.',
      scopeDetail: 'Clear status transparency',
      icon: 'message-square',
    },
    {
      id: 'consultation-transaction-support',
      title: 'Consultation & Transaction Support',
      description:
        'Assisting clients from initial exploratory conversations through documentation readiness and registration coordination.',
      scopeDetail: 'Coordinated step-by-step support',
      icon: 'clipboard-check',
    },
  ] as ManagementArea[],
};
