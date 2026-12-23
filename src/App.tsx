import type { ReactNode } from 'react'
import AnimatedBackground from './components/AnimatedBackground'
import ProjectCard from './components/ProjectCard'
import { education, experience } from './data/experience'
import { aiLab, moreProjects } from './data/projects'

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/javier-guio/',
  github: 'https://github.com/javierguioc',
  huggingface: 'https://huggingface.co/JavierGuio',
  email: 'mailto:hernan.guioc@gmail.com',
  closer: 'https://closer.amplify.app/?demo',
}

const NAV = [
  ['#closer', 'Closer'],
  ['#work', 'How I work'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
]

const primary =
  'inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-400'
const secondary =
  'inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-neutral-100 transition-colors hover:bg-white/5'

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 md:py-16">
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      {lead && <p className="mt-2 max-w-2xl text-neutral-300">{lead}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

/** A link to another site: it opens in a new tab. */
function Out({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

const PROOF = [
  ['83% → 100%', 'entries the AI files in the right category, on a labelled set, after the fixes it led to (95% on sentences it had never seen)'],
  ['242', 'automated tests on every push'],
  ['64 of 64', 'checks passed by a real browser on the live app, on a computer and a phone'],
  ['≈ $0.01', 'of AI per active user a month'],
]

const WORK = [
  ['I measure the AI', 'Before tuning a prompt I write labelled examples, and afterwards new ones it has never seen. The numbers decide, not a good-looking demo.'],
  ['The AI proposes, the code decides', 'The model suggests an action. The server validates every field, and nothing happens until the user confirms.'],
  ['Security lives in the data', 'Row-level policies go in before the features, so whatever is built later is private by default.'],
  ['I ship, then I look', 'Small releases to production, each followed by a script that walks the live app and checks the figures on screen.'],
]

const SKILLS = [
  ['Product', ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Three.js']],
  ['Backend and cloud', ['Node.js', 'PostgreSQL', 'AWS', 'Azure', 'Docker', 'GitHub Actions']],
  ['AI', ['Amazon Bedrock', 'LLM agents', 'Embeddings', 'AI evaluation', 'Hugging Face', 'Python']],
  ['Quality', ['Vitest', 'Playwright', 'Clean and hexagonal architecture', 'Row-level security']],
] as const

export default function App() {
  return (
    <div className="relative min-h-dvh text-neutral-100">
      <a href="#main" className="sr-only rounded-md bg-emerald-500 px-3 py-2 font-medium text-neutral-950 focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]">
        Skip to content
      </a>
      <AnimatedBackground />

      <header className="sticky top-0 z-50 border-b border-white/5 bg-neutral-950/80 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:h-16">
          <a href="#main" className="shrink-0 font-semibold tracking-tight">Javier Guio</a>
          <div className="hidden items-center gap-6 text-sm text-neutral-300 md:flex">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className="py-2 transition-colors hover:text-white">{label}</a>
            ))}
          </div>
          {/* The phone's menu works without JavaScript; choosing a section closes it. */}
          <details
            className="relative md:hidden"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) e.currentTarget.open = false
            }}
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-lg px-3 text-sm font-medium text-neutral-200 [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <div className="absolute right-0 top-12 flex w-48 flex-col rounded-xl border border-white/10 bg-neutral-900 p-2 shadow-2xl">
              {NAV.map(([href, label]) => (
                <a key={href} href={href} className="rounded-lg px-3 py-3 text-sm text-neutral-200 hover:bg-white/5">{label}</a>
              ))}
            </div>
          </details>
        </nav>
      </header>

      <main id="main" className="scroll-mt-20">
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 md:pt-20">
          <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
            <div className="max-w-2xl">
              <p className="font-medium text-emerald-400">Javier Guio · Senior Software Engineer at Mercado Libre</p>
              <h1 className="mt-3 text-balance text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">I build AI products and take them to production.</h1>
              <p className="mt-5 max-w-xl text-pretty text-lg text-neutral-300">
                From the interface to the agent behind it, and the tests that prove it works. Based in Medellín, Colombia.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Out href={LINKS.closer} className={primary}>Try my latest: Closer</Out>
                <Out href={LINKS.linkedin} className={secondary}>LinkedIn</Out>
                <Out href={LINKS.github} className={secondary}>GitHub</Out>
              </div>
            </div>
            <img src="/javier.jpg" alt="Javier Guio" width={240} height={240} className="h-28 w-28 shrink-0 rounded-2xl object-cover ring-1 ring-white/10 md:h-60 md:w-60" />
          </div>
        </section>

        <section id="closer" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 md:py-12">
          <div className="overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/70 to-neutral-900/90 p-6 md:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
              <div>
                <p className="text-sm font-medium text-emerald-400">Featured project · 2026</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Closer</h2>
                <p className="mt-3 text-lg text-neutral-200">A money app that shows how close you are to your goal, not just what you spent.</p>
                <p className="mt-3 text-neutral-300">
                  Say “lunch 14 and uber 9 on my card”, photograph a receipt or import a bank statement. An AI agent works out the rest and asks before
                  doing anything. I designed, built and launched it for the AWS “Amplify Your Ideas” competition.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Out href={LINKS.closer} className={primary}>Open the live demo</Out>
                  <Out href="https://closer.amplify.app/architecture" className={secondary}>How it is built</Out>
                  <Out href="https://github.com/javierguioc/closer" className={secondary}>Code</Out>
                </div>
                <p className="mt-6 text-sm text-neutral-400">Next.js · TypeScript · AWS Amplify Gen 3 · PostgreSQL · Amazon Bedrock</p>
              </div>
              <div className="flex justify-center gap-4">
                <img src="/closer/today.jpg" alt="Closer’s main screen: a ring at 31% of the goal and how much closer today got you" width={390} height={780} loading="lazy" className="w-1/2 max-w-[230px] rounded-2xl ring-1 ring-white/15" />
                <img src="/closer/insights.jpg" alt="Closer’s charts: spending by month and category" width={390} height={780} loading="lazy" className="mt-8 w-1/2 max-w-[230px] self-start rounded-2xl ring-1 ring-white/15" />
              </div>
            </div>
            <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROOF.map(([value, label]) => (
                <div key={value} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-neutral-300">{label}</dt>
                  <dd className="text-2xl font-bold tabular-nums text-emerald-400">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Section id="work" title="How I work">
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {WORK.map(([title, text]) => (
              <div key={title} className="border-l-2 border-emerald-500 pl-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-neutral-300">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience" lead="Building software since 2019, mostly for retail and e-commerce in Latin America.">
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.company + job.period} className="grid gap-1 md:grid-cols-[13rem_1fr] md:gap-6">
                <p className="text-sm text-neutral-400 md:pt-1">{job.period}</p>
                <div>
                  <h3 className="text-lg font-semibold">
                    {job.role} · <span className="text-emerald-400">{job.company}</span>
                  </h3>
                  <p className="text-sm text-neutral-400">{job.place}</p>
                  <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-neutral-300 marker:text-emerald-500">
                    {job.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mb-6 mt-14 text-xl font-semibold">Education</h3>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-semibold">{e.title}</p>
                <p className="text-neutral-300">{e.place}</p>
                <p className="text-sm text-neutral-400">{e.period}</p>
              </li>
            ))}
          </ul>
          <h3 className="mb-6 mt-14 text-xl font-semibold">What I work with</h3>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map(([area, names]) => (
              <div key={area}>
                <dt className="font-semibold">{area}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-300">{names.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" title="Language models, taken apart" lead="Six interactive demos on Hugging Face. They sleep when nobody uses them, so the first visit can take a minute.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aiLab.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
          <h3 className="mb-6 mt-14 text-xl font-semibold">Also built</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {moreProjects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let’s talk" lead="Building something with AI, or hiring for it? Write to me.">
          <div className="flex flex-wrap gap-3">
            <a href={LINKS.email} className={primary}>Email me</a>
            <Out href={LINKS.linkedin} className={secondary}>LinkedIn</Out>
            <Out href={LINKS.github} className={secondary}>GitHub</Out>
            <Out href={LINKS.huggingface} className={secondary}>Hugging Face</Out>
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 text-sm text-neutral-400">© 2026 Javier Guio</footer>
    </div>
  )
}
