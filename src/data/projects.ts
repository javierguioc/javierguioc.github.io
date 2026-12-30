export type Project = {
  title: string
  description: string
  codeUrl: string
  demoUrl?: string
}

/** The apps of my own life. Their code is private, so there is no link to it. */
export type PersonalApp = { title: 'Wallet' | 'Jarvis' | 'Fitness'; what: string; learned: string; stack: string[] }

export const personalApps: PersonalApp[] = [
  {
    title: 'Wallet',
    what: 'My own ledger: what goes in and out, and who owes whom after a dinner or a trip.',
    learned:
      'I wrote the first version by hand in 2023, to practice hexagonal architecture, domain-driven design and acceptance tests. Since 2026 I grow it with AI coding agents, and that taught me to direct them on code I know well.',
    stack: ['TypeScript', 'Node.js', 'React', 'SQLite', 'LangGraph', 'Docker'],
  },
  {
    title: 'Jarvis',
    what: 'My assistant, by chat and by voice: it remembers, runs errands, and asks before anything that matters.',
    learned:
      'How to keep an AI agent safe: each specialist sees only its own data, each tool has a permission level, and text from outside never gives orders. And not to depend on one AI: any model can be swapped in the configuration.',
    stack: ['Python', 'SQLite', 'MCP', 'React', 'React Native', 'Docker'],
  },
  {
    title: 'Fitness',
    what: 'My workouts, nutrition and sleep, with an AI coach that knows my history.',
    learned:
      'What I study in my master’s, on data I produce: it predicts strength with gradient boosting, and with something simpler while there is little data. Also, how to never lose a set when the gym has no signal.',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'React', 'TypeScript', 'Apple Health'],
  },
]

/** The apps side by side, each in its phone. Mockups: the screens hold invented data. */
export type OnPhone = { name: string; href: string; what: string; image: string; alt: string; light?: boolean }
export const onPhones: OnPhone[] = [
  { name: 'Fitness', href: '#fitness', what: 'Workouts, food and sleep', image: '/phones/fitness.webp', alt: 'Fitness: today’s push workout with five exercises, supplements, steps, sleep and water' },
  { name: 'Jarvis', href: '#jarvis', what: 'Asks before it acts', image: '/phones/jarvis.webp', alt: 'Jarvis: a chat where it writes an email to Ana and waits for a yes before sending it' },
  { name: 'Closer', href: '#closer', what: 'One goal, and how close it is', image: '/phones/closer.webp', alt: 'Closer: a ring at 31% of the goal and how much closer today got you' },
  { name: 'NLP Lab', href: '#nlp-lab', what: 'Inside language models', image: '/phones/nlp.webp', alt: 'NLP Lab: a sentence about a gift, read as joy with 87%' },
  { name: 'Wallet', href: '#wallet', what: 'Who owes whom', image: '/phones/wallet.webp', alt: 'Wallet: a list of friends with what each one owes or is owed', light: true },
]

/** Six experiments with language models, in one app. */
export const nlpLab = {
  title: 'NLP Lab',
  description: 'Six interactive experiments that show how language models work, in one app on Hugging Face.',
  demoUrl: 'https://huggingface.co/spaces/JavierGuio/nlp-lab',
  codeUrl: 'https://huggingface.co/spaces/JavierGuio/nlp-lab/tree/main',
  experiments: [
    ['Attention', 'Which words a transformer looks at, layer by layer and head by head, inside DistilGPT-2.'],
    ['Emotions', 'Reads the emotion in a sentence twice, to show what adjusting a model is worth.'],
    ['Names', 'Finds people, places and companies with a model that learned in English and one that knows ten languages.'],
    ['Writing', 'How greedy, beam, top-k and nucleus sampling change what the same model writes.'],
    ['Summaries', 'Puts sentences picked with TF-IDF next to a summary written by DistilBART, BART or T5.'],
    ['Questions', 'Finds the answer inside a text with DistilBERT, highlights it and says how sure it is.'],
  ] as [string, string][],
}

export const moreProjects: Project[] = [
  {
    title: 'Mateo Escape Room',
    description: 'A 3D escape room in the browser, to walk through and adjust the room before building it. Three.js; original concept by Mateo.',
    codeUrl: 'https://github.com/javierguioc/mateos-forest',
    demoUrl: 'https://javierguioc.github.io/mateos-forest/',
  },
  {
    title: 'ShopSync',
    description: 'A shopping cart with hexagonal architecture: business logic, infrastructure and adapters kept apart. Next.js and Node.js.',
    codeUrl: 'https://github.com/javierguioc/shopSync',
  },
]
