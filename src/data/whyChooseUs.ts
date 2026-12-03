export interface TrustPillar {
  number: string;
  title: string;
  description: string;
}

export const whyChooseUsData = {
  eyebrow: 'Why Choose ZS',
  title: 'Measured Guidance Built on Accountability',
  description:
    'Clients engage ZS Property Consultants for steady, informed support rather than aggressive sales pitches. Every mandate is guided by six foundational commitments.',
  pillars: [
    {
      number: '01',
      title: 'Professional Guidance',
      description:
        'Structured, calm advisory tailored to your specific property goals—whether buying, selling, or evaluating options.',
    },
    {
      number: '02',
      title: 'Transparent Communication',
      description:
        'Honest updates, clear scope boundaries, and straightforward discussions at every stage of the engagement.',
    },
    {
      number: '03',
      title: 'Client-Focused Approach',
      description:
        'Recommendations and site visits are shaped around your practical requirements, timelines, and priorities.',
    },
    {
      number: '04',
      title: 'Local Property Market Understanding',
      description:
        'Grounded familiarity with Bengaluru residential corridors, commercial pockets, and local transaction workflows.',
    },
    {
      number: '05',
      title: 'Service-Oriented Operations',
      description:
        'Disciplined follow-through across enquiries, viewings, stakeholder alignment, and administrative coordination.',
    },
    {
      number: '06',
      title: 'End-to-End Coordination',
      description:
        'Cohesive support from initial consultation through documentation readiness and registration coordination where applicable.',
    },
  ] as TrustPillar[],
};
