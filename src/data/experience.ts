export type Job = {
  role: string
  company: string
  /** ISO year and month, for machines; `end` is absent in the current job. */
  start: string
  end?: string
  period: string
  /** Years only, for the strip under the headline. */
  years: string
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
    start: '2024-09',
    period: 'Sep 2024 – Present',
    years: '2024 – now',
    place: 'Medellín, Colombia · Hybrid',
    points: [
      'Work on the money transfers team at Mercado Pago, on the integrations needed for its banking license, together with several engineering teams.',
      'Built a platform that manages relationships between users at massive scale, leading the team behind it.',
    ],
  },
  {
    role: 'Senior Full Stack Software Developer',
    company: 'Walmart Chile',
    start: '2022-08',
    end: '2024-09',
    period: 'Aug 2022 – Sep 2024',
    years: '2022 – 2024',
    place: 'Remote · Consultant through AcercaRSE',
    points: [
      'Helped adapt Walmart’s international inventory system, a Tier 0 service, to Chilean regulations and move it to Azure.',
      'Took part in the move to a multi-region architecture, which cut downtime.',
      'Automated inventory loads and deployments with Docker and CI/CD.',
      'Improved response times with better data loading and Data Lake storage.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Mallplaza',
    start: '2021-08',
    end: '2022-08',
    period: 'Aug 2021 – Aug 2022',
    years: '2021 – 2022',
    place: 'Colombia · Consultant through Nisum',
    points: [
      'Built the “your order is ready” notice for contactless pickup during the pandemic.',
      'Helped design, launch and improve the B2B platform, including its support tickets.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'BeGo',
    start: '2019-02',
    end: '2021-07',
    period: 'Feb 2019 – Jul 2021',
    years: '2019 – 2021',
    place: 'Pamplona, Colombia',
    points: [
      'Built web and mobile apps, back ends and microservices, with automated tests and CI/CD.',
      'Automated key processes, for a 20% gain in efficiency, and cut load times by 15%.',
    ],
  },
]

export const education: Study[] = [
  { title: 'Master’s degree in Artificial Intelligence', place: 'CEUPE – European Business School', period: 'Dec 2025 – Jun 2027, in progress' },
  { title: 'Systems Engineering degree', place: 'Universidad de Pamplona', period: '2016 – 2021' },
  { title: 'English B2, Michigan English Test', place: 'University of Michigan', period: '2024' },
]

/** Peer-reviewed work, as its publisher records it. */
export const paper = {
  title: 'Application of the Watershed Segmentation Method in the Separation and Identification of Individual Leaves in Potato Crops',
  authors: ['Hernán Javier Guio Carrillo', 'Adriana Lucia Villamizar Fuentes'],
  what: 'Computer vision for farmers: it separates each leaf in a picture of the crop, and a neural network looks for the ones with signs of pests.',
  book: '2nd Latin American Congress on Automation and Robotics, 2019',
  series: 'Advances in Automation and Robotics Research, Lecture Notes in Networks and Systems, vol. 112',
  publisher: 'Springer',
  published: '2020-01-30',
  year: '2020',
  pages: '172–184',
  doi: '10.1007/978-3-030-40309-6_17',
  url: 'https://doi.org/10.1007/978-3-030-40309-6_17',
}
