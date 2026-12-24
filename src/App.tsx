import type { ReactNode } from 'react'
import ProposalDemo from './components/ProposalDemo'
import { education, experience } from './data/experience'
import { LINKS, closer, method, profile, proof, skills } from './data/profile'
import { aiLab, moreProjects, type Project } from './data/projects'

const NAV = [
  ['#closer', 'Closer'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#contact', 'Contact'],
]

const button = 'inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors'
const onPine = {
  primary: `${button} bg-mint text-pine hover:bg-white`,
  secondary: `${button} border border-white/30 text-white hover:bg-white/10`,
}
const onPaper = {
  primary: `${button} bg-leaf text-white hover:bg-leaf-dark`,
  secondary: `${button} border border-ink/25 hover:bg-mint-pale`,
}
const textLink = 'inline-flex min-h-11 items-center font-semibold text-leaf underline underline-offset-4 hover:text-leaf-dark sm:min-h-7'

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
        <Out href={project.demoUrl} className={textLink} label={`${project.demoLabel ?? 'Demo'}: ${project.title}`}>{project.demoLabel ?? 'Demo'}</Out>
        <Out href={project.codeUrl} className={textLink} label={`Code: ${project.title}`}>Code</Out>
      </p>
    </li>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only rounded-md bg-mint px-3 py-2 font-medium text-pine focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]">
        Skip to content
      </a>

      <header className="on-pine sticky top-0 z-50 bg-pine text-white">
        <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#main" className="shrink-0 py-2 text-lg font-bold tracking-tight">{profile.name}</a>
          <div className="flex items-center gap-4 text-sm md:gap-7">
            {/* A phone has room for the one a recruiter looks for. */}
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className={`${href === '#experience' ? '' : 'hidden md:block'} py-3 text-white/80 transition-colors hover:text-white`}>{label}</a>
            ))}
            <a href={LINKS.resume} className={onPine.secondary}>Résumé</a>
          </div>
        </nav>
      </header>

      <main id="main" className="scroll-mt-16">
        <section className="on-pine bg-pine text-white">
          <div className={`${wrap} grid grid-cols-1 items-center gap-10 pb-12 pt-8 md:pt-14 lg:grid-cols-[1fr_27rem] lg:gap-14`}>
            <div>
              <div className="flex items-center gap-4">
                <img src="/javier.jpg" alt="Javier Guio" width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover" />
                <p className="leading-snug">
                  <span className="font-semibold">{profile.role}</span>
                  <br />
                  <span className="text-white/75">{profile.company} · {profile.city}, {profile.country}</span>
                </p>
              </div>
              <h1 className="mt-7 text-balance text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-6xl">{profile.headline}</h1>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/80">{profile.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Out href={LINKS.closer} className={onPine.primary}>Try Closer</Out>
                <Out href={LINKS.linkedin} className={onPine.secondary}>LinkedIn</Out>
                <Out href={LINKS.github} className={onPine.secondary}>GitHub</Out>
              </div>
            </div>
            <ProposalDemo />
          </div>
          <div className="border-t border-white/15">
            <ul aria-label="Where I have worked" className={`${wrap} grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4`}>
              {experience.map((job) => (
                <li key={job.company}>
                  <span className="block text-lg font-bold">{job.company}</span>
                  <span className="text-sm text-white/75">{job.years}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="closer" className={`${wrap} scroll-mt-16 py-16 md:py-24`}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_27rem] lg:gap-14">
            <div>
              <h2 className="text-4xl font-extrabold tracking-[-0.02em] md:text-5xl">Closer</h2>
              <p className="mt-4 max-w-xl text-pretty text-xl font-medium leading-snug md:text-2xl">{closer.what}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{closer.how}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Out href={LINKS.closer} className={onPaper.primary}>Open the live demo</Out>
                <Out href={LINKS.closerArchitecture} className={onPaper.secondary}>How it is built</Out>
                <Out href={LINKS.closerCode} className={onPaper.secondary}>Code</Out>
              </div>
              <p className="mt-5 text-sm text-ink-soft">{closer.stack.join(', ')}</p>
              <dl className="mt-10 border-b border-line">
                {proof.map(([value, label]) => (
                  <div key={value} className="grid gap-x-6 border-t border-line py-4 sm:grid-cols-[10rem_1fr]">
                    <dt className="text-xl font-bold">{value}</dt>
                    <dd className="text-ink-soft sm:pt-0.5">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex items-start justify-center gap-4 self-center sm:gap-5">
              <img src="/closer/today.jpg" alt="Closer’s main screen: a ring at 31% of the goal and how much closer today got you" width={390} height={780} loading="lazy" className="h-auto min-w-0 max-w-[15rem] flex-1 rounded-3xl border-4 border-pine" />
              <img src="/closer/insights.jpg" alt="Closer’s charts: spending by month and category" width={390} height={780} loading="lazy" className="mt-12 h-auto min-w-0 max-w-[15rem] flex-1 rounded-3xl border-4 border-pine" />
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

        <section id="experience" className="scroll-mt-16 bg-white">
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
                  <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed marker:text-leaf">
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
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className={`${wrap} scroll-mt-16 py-16 md:py-24`}>
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] md:text-4xl">Language models, taken apart</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">Six interactive demos on Hugging Face. They sleep when nobody uses them, so the first visit can take a minute.</p>
          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {aiLab.map((p) => (
              <ProjectItem key={p.title} project={p} />
            ))}
          </ul>
          <h2 className="mt-16 text-2xl font-bold tracking-tight">Also built</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {moreProjects.map((p) => (
              <ProjectItem key={p.title} project={p} />
            ))}
          </ul>
        </section>

        <section id="contact" className="on-pine scroll-mt-16 bg-pine text-white">
          <div className={`${wrap} py-16 md:py-20`}>
            <h2 className="text-balance text-4xl font-extrabold tracking-[-0.02em] md:text-5xl">Building something with AI, or hiring for it?</h2>
            <p className="mt-4 text-lg text-white/80">
              Write to me at{' '}
              <a href={LINKS.email} className="inline-block py-1 font-semibold text-mint underline underline-offset-4 hover:text-white">{profile.email}</a>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={LINKS.resume} className={onPine.primary}>Résumé (PDF)</a>
              <Out href={LINKS.linkedin} className={onPine.secondary}>LinkedIn</Out>
              <Out href={LINKS.github} className={onPine.secondary}>GitHub</Out>
              <Out href={LINKS.huggingface} className={onPine.secondary}>Hugging Face</Out>
            </div>
            <p className="mt-14 text-sm text-white/75">© 2026 {profile.name}</p>
          </div>
        </section>
      </main>
    </>
  )
}
