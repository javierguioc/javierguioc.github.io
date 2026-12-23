export type Job = {
  role: string
  company: string
  /** «Mar 2022 – Present» */
  period: string
  place?: string
  /** What was built and what it changed, one line each. */
  points: string[]
}

// Newest first.
export const experience: Job[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Mercado Libre',
    period: 'Current role',
    place: 'Medellín, Colombia',
    points: ['Full-stack development with React, Node.js and the cloud.'],
  },
]
