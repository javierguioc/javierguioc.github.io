import type { CSSProperties, ReactNode } from 'react'
import LightNet from './components/LightNet'
import { FitnessDemo, JarvisDemo, WalletDemo } from './components/PersonalDemos'
import Phone from './components/Phone'
import ProposalDemo from './components/ProposalDemo'
import { education, experience, paper } from './data/experience'
import { LINKS, closer, found, method, profile, proof, skills } from './data/profile'
import { moreProjects, nlpLab, onPhones, personalApps, type Project } from './data/projects'

const NAV = [
  ['#closer', 'Closer'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
]

const DEMOS = { Wallet: WalletDemo, Jarvis: JarvisDemo, Fitness: FitnessDemo }

const button = 'inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors'
const primary = `${button} bg-mint text-night hover:bg-white`
const secondary = `${button} border border-white/30 bg-night/60 hover:border-mint hover:text-mint`
const textLink = 'inline-flex min-h-11 items-center font-semibold text-mint underline underline-offset-4 hover:text-white sm:min-h-7'

const wrap = 'mx-auto max-w-6xl px-5'

/** A link to another site: it opens in a new tab. */
function Out({ href, className, label, children }: { href: string; className: string; label?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  )
}

function ProjectItem({ project }: { project: Project }) {
  return (
    <li className="flex flex-col border-t border-line pt-4">
      <h3 className="font-bold">{project.title}</h3>
      <p className="mt-1 text-pretty text-ink-soft">{project.description}</p>
      <p className="mt-1 flex gap-5 text-sm sm:mt-2">
        {project.demoUrl && <Out href={project.demoUrl} className={textLink} label={`Demo: ${project.title}`}>Demo</Out>}
        <Out href={project.codeUrl} className={textLink} label={`Code: ${project.title}`}>Code</Out>
      </p>
    </li>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only rounded-md bg-mint px-3 py-2 font-medium text-night focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]">
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-night/90 backdrop-blur">
        <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#main" className="shrink-0 py-2 text-lg font-bold tracking-tight">{profile.name}</a>
          <div className="flex items-center gap-4 text-sm md:gap-7">
            {/* A phone has room for the one a recruiter looks for. */}
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className={`${href === '#experience' ? '' : 'hidden md:block'} py-3 text-ink-soft transition-colors hover:text-white`}>{label}</a>
            ))}
            <a href={LINKS.resume} className={secondary}>Résumé</a>
          </div>
        </nav>
      </header>

      <main id="main" className="scroll-mt-16">
        <section className="glow relative overflow-hidden border-b border-line">
          <LightNet />
          <div className={`${wrap} relative isolate grid grid-cols-1 items-center gap-10 pb-12 pt-8 md:pt-14 lg:grid-cols-[1fr_27rem] lg:gap-14`}>
            <div className="quiet">
              <div className="flex items-center gap-4">
                <img src="/javier-216.webp" alt="Javier Guio" width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover" />
                <p className="leading-snug">
                  <span className="font-semibold">{profile.role}</span>
                  <br />
                  <span className="text-ink-soft">{profile.company} · {profile.city}, {profile.country}</span>
                </p>
              </div>
              <h1 className="mt-7 text-balance text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-6xl">{profile.headline}</h1>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">{profile.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Out href={LINKS.closer} className={primary}>Try Closer</Out>
                <Out href={LINKS.linkedin} className={secondary}>LinkedIn</Out>
                <Out href={LINKS.github} className={secondary}>GitHub</Out>
              </div>
            </div>
            <ProposalDemo />
          </div>
          <div className="relative border-t border-line bg-night/70">
            <ul aria-label="Where I have worked" className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4`}>
              {experience.map((job) => (
                <li key={job.company}>
                  <span className="block text-lg font-bold">{job.company}</span>
                  <span className="text-sm text-ink-soft">{job.years}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="apps" className="scroll-mt-16 overflow-hidden border-b border-line pt-16 md:pt-20">
          <div className={wrap}>
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] md:text-4xl">Five apps I built</h2>
            <p className="mt-3 text-ink-soft">Mockups, with invented data. Pick one to read about it.</p>
          </div>
          {/* On a phone the row is swiped, and Closer comes first. */}
          <ul className="fan mx-auto flex max-w-7xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-14 pt-8 lg:items-end lg:justify-center lg:gap-7 lg:overflow-visible lg:pb-16 lg:pt-10">
            {onPhones.map((app, i) => {
              const turn = i - 2
              return (
                <li
                  key={app.name}
                  style={{ '--turn': turn } as CSSProperties}
                  className={`w-[13.5rem] shrink-0 snap-center lg:w-auto lg:min-w-0 lg:shrink ${turn === 0 ? 'order-first lg:order-none lg:flex-[1.22]' : 'lg:flex-1'}`}
                >
                  <a href={app.href} className="group block">
                    <Phone src={app.image} alt={app.alt} light={app.light} />
                    <span className="relative mt-6 block text-center">
                      <span className="block text-lg font-bold group-hover:text-mint">{app.name}</span>
                      <span className="block text-sm text-ink-soft">{app.what}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </section>

        <section id="closer" className={`${wrap} scroll-mt-16 py-16 md:py-24`}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_27rem] lg:gap-14">
            <div>
              <h2 className="text-4xl font-extrabold tracking-[-0.02em] md:text-5xl">Closer</h2>
              <p className="mt-4 max-w-xl text-pretty text-xl font-medium leading-snug md:text-2xl">{closer.what}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{closer.how}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Out href={LINKS.closer} className={primary}>Open the live demo</Out>
                <Out href={LINKS.closerArchitecture} className={secondary}>How it is built</Out>
                <Out href={LINKS.closerCode} className={secondary}>Code</Out>
              </div>
              <p className="mt-5 text-sm text-ink-soft">{closer.stack.join(', ')}</p>
              <dl className="mt-10 border-b border-line">
                {proof.map(([value, label]) => (
                  <div key={value} className="grid gap-x-6 border-t border-line py-4 sm:grid-cols-[10rem_1fr]">
                    <dt className="text-xl font-bold text-mint">{value}</dt>
                    <dd className="text-ink-soft sm:pt-0.5">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex items-start justify-center gap-4 self-center sm:gap-5">
              <Phone src="/phones/closer.webp" alt="Closer’s main screen: a ring at 31% of the goal and how much closer today got you" className="min-w-0 max-w-[15rem] flex-1" />
              <Phone src="/phones/closer-insights.webp" alt="Closer’s charts: the projection to the goal, with its 90% range" className="mt-12 min-w-0 max-w-[15rem] flex-1" />
            </div>
          </div>
          <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_27rem] lg:gap-14">
            <img src="/closer/desktop.webp" alt="Closer on a computer: the ring, the arrival date and what Alex pays every month, side by side" width={1280} height={800} loading="lazy" className="h-auto w-full rounded-xl border border-line" />
            <div>
              <h3 className="text-2xl font-bold tracking-tight">What measuring found</h3>
              <p className="mt-2 text-ink-soft">The unit tests were green when each of these was broken.</p>
              <ul className="mt-5">
                {found.map(([before, after, story]) => (
                  <li key={after} className="border-t border-line py-4">
                    <p className="text-xl font-bold">
                      <span className="text-ink-soft line-through decoration-1">{before}</span>
                      <span className="sr-only"> before, </span>
                      <span aria-hidden="true" className="px-2 text-ink-soft">→</span>
                      <span className="text-mint">{after}</span>
                      <span className="sr-only"> after</span>
                    </p>
                    <p className="mt-1 text-pretty leading-relaxed text-ink-soft">{story}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className="mt-16 text-2xl font-bold tracking-tight">How I built it</h3>
          <div className="mt-5 grid gap-8 md:grid-cols-3">
            {method.map(([title, text]) => (
              <div key={title}>
                <h4 className="font-bold">{title}</h4>
                <p className="mt-1 leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-16 border-y border-line bg-night-light">
          <div className={`${wrap} py-16 md:py-24`}>
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] md:text-4xl">Experience</h2>
            <p className="mt-3 max-w-2xl text-ink-soft">Building software since 2019, for payments, retail and e-commerce in Latin America.</p>
            <ol className="mt-10">
              {experience.map((job) => (
                <li key={job.company} className="grid gap-x-8 gap-y-3 border-t border-line py-7 md:grid-cols-[17rem_1fr]">
                  <div>
                    <h3 className="text-xl font-bold leading-snug">{job.company}</h3>
                    <p className="font-medium">{job.role}</p>
                    <p className="mt-1 text-sm text-ink-soft">{job.period}</p>
                    <p className="text-sm text-ink-soft">{job.place}</p>
                  </div>
                  <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed marker:text-mint">
                    {job.points.map((point) => (
                      <li key={point} className="text-pretty">{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold tracking-tight">What I work with</h3>
                <dl className="mt-5 space-y-3">
                  {skills.map(([area, names]) => (
                    <div key={area} className="grid gap-x-4 sm:grid-cols-[6rem_1fr]">
                      <dt className="font-bold">{area}</dt>
                      <dd className="text-ink-soft">{names.join(', ')}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight">Education</h3>
                <ul className="mt-5 space-y-4">
                  {education.map((study) => (
                    <li key={study.title}>
                      <p className="font-bold">{study.title}</p>
                      <p className="text-ink-soft">{study.place}, {study.period}</p>
                    </li>
                  ))}
                </ul>
                <h3 id="research" className="mt-10 scroll-mt-20 text-2xl font-bold tracking-tight">Published research</h3>
                <p className="mt-5 text-pretty font-bold leading-snug">
                  <Out href={paper.url} className="text-mint underline underline-offset-4 hover:text-white">{paper.title}</Out>
                </p>
                <p className="mt-2 text-pretty text-ink-soft">{paper.what}</p>
                <p className="mt-2 text-sm text-ink-soft">{paper.publisher}, {paper.year}. {paper.book}. With {paper.authors[1]}.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className={`${wrap} scroll-mt-16 py-16 md:py-24`}>
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] md:text-4xl">Apps I built for my own life</h2>
          <p className="mt-3 max-w-2xl text-pretty text-ink-soft">
            They run on my own server and hold my real data, so their code is private. Here you can try one rule of each, with invented data.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {personalApps.map((app) => {
              const Demo = DEMOS[app.title]
              return (
                <li key={app.title} id={app.title.toLowerCase()} className="scroll-mt-24">
                  <Demo />
                  <h3 className="mt-5 text-2xl font-bold tracking-tight">{app.title}</h3>
                  <p className="mt-1 text-pretty font-medium leading-snug">{app.what}</p>
                  <h4 className="mt-4 font-bold">What I learned</h4>
                  <p className="mt-1 text-pretty leading-relaxed text-ink-soft">{app.learned}</p>
                  <p className="mt-4 text-sm text-ink-soft">{app.stack.join(', ')}</p>
                </li>
              )
            })}
          </ul>

          <h2 id="nlp-lab" className="mt-20 scroll-mt-24 text-3xl font-extrabold tracking-[-0.02em] md:text-4xl">Language models, taken apart</h2>
          <p className="mt-3 max-w-2xl text-pretty text-ink-soft">{nlpLab.description} It sleeps when nobody uses it, so the first visit can take a few minutes.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Out href={nlpLab.demoUrl} className={primary}>Open the lab</Out>
            <Out href={nlpLab.codeUrl} className={secondary}>Code</Out>
          </div>
          <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {nlpLab.experiments.map(([name, what]) => (
              <div key={name} className="border-t border-line pt-4">
                <dt className="font-bold">{name}</dt>
                <dd className="mt-1 text-pretty text-ink-soft">{what}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-16 text-2xl font-bold tracking-tight">Also built</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {moreProjects.map((p) => (
              <ProjectItem key={p.title} project={p} />
            ))}
          </ul>
        </section>

        <section id="contact" className="glow relative scroll-mt-16 overflow-hidden border-t border-line">
          <LightNet />
          <div className={`${wrap} relative py-16 md:py-20`}>
            <h2 className="text-balance text-4xl font-extrabold tracking-[-0.02em] md:text-5xl">Building something with AI, or hiring for it?</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Write to me at{' '}
              <a href={LINKS.email} className="inline-block py-1 font-semibold text-mint underline underline-offset-4 hover:text-white">{profile.email}</a>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={LINKS.resume} className={primary}>Résumé (PDF)</a>
              <Out href={LINKS.linkedin} className={secondary}>LinkedIn</Out>
              <Out href={LINKS.github} className={secondary}>GitHub</Out>
              <Out href={LINKS.huggingface} className={secondary}>Hugging Face</Out>
            </div>
            <p className="mt-14 text-sm text-ink-soft">© 2026 {profile.name} ({profile.fullName})</p>
          </div>
        </section>
      </main>
    </>
  )
}
