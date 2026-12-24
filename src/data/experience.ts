export type Job = {
  role: string
  company: string
  period: string
  place: string
  /** What was built and what it changed, one line each. */
  points: string[]
}

export type Study = { title: string; place: string; period: string }

// Newest first.
export const experience: Job[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Mercado Libre',
    period: 'Sep 2024 – Present',
    place: 'Medellín, Colombia · Hybrid',
    points: [
      'Work on the money transfers team at Mercado Pago, on the integrations needed for its banking license, together with several engineering teams.',
      'Built a platform that manages relationships between users at massive scale, leading the team behind it.',
    ],
  },
  {
    role: 'Senior Full Stack Software Developer',
    company: 'Walmart Chile',
    period: 'Aug 2022 – Sep 2024',
    place: 'Remote · Consultant through AcercaRSE',
    points: [
      'Worked on the inventory management system, a Tier 0 service: adapted the international platform to Chilean regulations and moved it to Walmart’s cloud on Azure.',
      'Took part in the move to a multi-region architecture for high availability, which cut downtime.',
      'Automated inventory loads and deployments with Docker and CI/CD, so new versions reached production sooner.',
      'Worked with international teams, in English.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Mallplaza',
    period: 'Aug 2021 – Aug 2022',
    place: 'Colombia · Consultant through Nisum',
    points: [
      'Built the notice that tells customers their order is ready, for contactless pickup during the pandemic.',
      'Helped design, launch and improve the B2B platform, and made its interface responsive.',
      'Built microservices that brought support tickets into that platform.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'BeGo',
    period: 'Feb 2019 – Jul 2021',
    place: 'Pamplona, Colombia',
    points: [
      'Built web and mobile apps and their back ends, with integration and end-to-end tests.',
      'Automated key processes, for a 20% gain in efficiency, and cut app load times by 15%.',
      'Designed microservices and introduced CI/CD.',
    ],
  },
]

export const education: Study[] = [
  { title: 'Master’s degree in Artificial Intelligence', place: 'CEUPE – European Business School', period: 'Dec 2025 – Jun 2027, in progress' },
  { title: 'Systems Engineering degree', place: 'Universidad de Pamplona', period: '2016 – 2021' },
  { title: 'English B2, Michigan English Test', place: 'University of Michigan', period: '2024' },
]
