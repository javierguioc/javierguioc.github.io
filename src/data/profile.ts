export const SITE = 'https://javierguioc.github.io'

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/javier-guio/',
  github: 'https://github.com/javierguioc',
  huggingface: 'https://huggingface.co/JavierGuio',
  x: 'https://x.com/javierguioc',
  youtube: 'https://www.youtube.com/@Javierguioc',
  builder: 'https://builder.aws.com/community/@javierguiolabs',
  email: 'mailto:hernan.guioc@gmail.com',
  resume: '/Javier-Guio-Resume.pdf',
  closer: 'https://closer.amplify.app/?demo',
  closerSite: 'https://closer.amplify.app',
  closerCode: 'https://github.com/javierguioc/closer',
  closerArchitecture: 'https://closer.amplify.app/architecture',
}

export const profile = {
  name: 'Javier Guio',
  fullName: 'Hernán Javier Guio Carrillo',
  role: 'Senior Software Engineer',
  company: 'Mercado Libre',
  city: 'Medellín',
  country: 'Colombia',
  email: 'hernan.guioc@gmail.com',
  headline: 'I build AI products and take them to production.',
  summary:
    'I work on money transfers and banking integrations at Mercado Pago, part of Mercado Libre. I also designed, built and launched Closer, an AI money app that runs on AWS.',
}

export const closer = {
  what: 'A money app that shows how close you are to your goal, not just what you spent.',
  how: 'Say “lunch 14 and uber 9 on my card”, photograph a receipt or import a bank statement. An AI agent works out the rest and asks before doing anything. I designed, built and launched it for the AWS “Amplify Your Ideas” competition.',
  stack: ['Next.js', 'TypeScript', 'AWS Amplify Gen 3', 'PostgreSQL', 'Amazon Bedrock'],
}

export const proof: [value: string, label: string][] = [
  ['83% → 98%', 'of entries filed in the right category on a labelled set, after the fixes it led to. On sentences it had never seen, 95%.'],
  ['400+', 'automated tests on every push.'],
  ['124 of 124', 'checks passed by a real browser on the live app, on a computer and a phone.'],
  ['≈ $0.01', 'of AI per active user a month.'],
]

/** Bugs that only showed once something was measured on the live app. */
export const found: [before: string, after: string, story: string][] = [
  ['$1,750', '$17.50', 'The first live run read a receipt a hundred times too high. The instructions now spell out cents and thousands, and that same receipt is read again on every live check.'],
  ['3 of 8', '40 of 40', 'Times the agent offered its Confirm button for the same sentence. The model was closing its JSON with the wrong bracket.'],
  ['Silent', 'Heard', 'Logging by voice passed its unit tests and had never worked live: my own security header blocked the microphone. Now a recording is played to the live app on every check.'],
]

export const method: [title: string, text: string][] = [
  ['I measure the AI', 'I write labelled examples before tuning a prompt, and new ones it has never seen afterwards. The numbers decide.'],
  ['Security lives in the data', 'Row-level policies go in before the features, so whatever is built later is private by default.'],
  ['I ship, then I look', 'Small releases, each followed by a script that walks the live app and checks the figures on screen.'],
]

export const skills: [area: string, names: string[]][] = [
  ['Product', ['TypeScript', 'JavaScript', 'React', 'Next.js', 'React Native', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Java', 'Python', 'PostgreSQL', 'MongoDB', 'Apache Kafka', 'Microservices', 'GraphQL']],
  ['Cloud', ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD']],
  ['AI', ['LLM agents', 'Amazon Bedrock', 'Embeddings', 'AI evaluation', 'NLP', 'Hugging Face']],
  ['Quality', ['Vitest', 'Playwright', 'Clean and hexagonal architecture', 'Row-level security']],
]
