// What machines read, written from the same data as the page so the two never disagree:
// the structured data (JSON-LD), llms.txt and the résumé that becomes the PDF.
import { education, experience, paper } from './data/experience.ts'
import { LINKS, SITE, closer, found, method, profile, proof, skills } from './data/profile.ts'
import { moreProjects, nlpLab, personalApps } from './data/projects.ts'

const current = experience[0]

export function jsonLd(today: string): string {
  const person = `${SITE}/#javier`
  const graph = [
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: profile.name, inLanguage: 'en', publisher: { '@id': person } },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}/#page`,
      url: `${SITE}/`,
      name: `${profile.name}, ${profile.role}`,
      dateModified: today,
      isPartOf: { '@id': `${SITE}/#site` },
      mainEntity: { '@id': person },
    },
    {
      '@type': 'Person',
      '@id': person,
      name: profile.name,
      alternateName: profile.fullName,
      description: profile.summary,
      url: `${SITE}/`,
      image: `${SITE}/javier.jpg`,
      email: LINKS.email,
      jobTitle: current.role,
      worksFor: { '@type': 'Organization', name: current.company },
      hasOccupation: experience.map((job) => ({
        '@type': 'Role',
        roleName: `${job.role}, ${job.company}`,
        startDate: job.start,
        ...(job.end && { endDate: job.end }),
        hasOccupation: { '@type': 'Occupation', name: job.role, description: job.points.join(' ') },
      })),
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de Pamplona' },
      hasCredential: education.slice(1).map((e) => ({ '@type': 'EducationalOccupationalCredential', name: e.title, recognizedBy: { '@type': 'Organization', name: e.place } })),
      knowsLanguage: ['es', 'en'],
      knowsAbout: skills.flatMap(([, names]) => names),
      address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: 'CO' },
      sameAs: [LINKS.linkedin, LINKS.github, LINKS.huggingface, LINKS.x, LINKS.builder],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Closer',
      description: closer.what,
      url: LINKS.closerSite,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      author: { '@id': person },
    },
    {
      '@type': 'ScholarlyArticle',
      headline: paper.title,
      description: paper.what,
      author: [{ '@id': person }, { '@type': 'Person', name: paper.authors[1] }],
      datePublished: paper.published,
      isPartOf: { '@type': 'Book', name: paper.series },
      publisher: { '@type': 'Organization', name: paper.publisher },
      pagination: paper.pages,
      identifier: `doi:${paper.doi}`,
      url: paper.url,
    },
    { '@type': 'SoftwareSourceCode', name: 'Closer', codeRepository: LINKS.closerCode, programmingLanguage: 'TypeScript', author: { '@id': person } },
  ]
  // «<» is escaped so no text can close the script element.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

const list = (items: string[]) => items.map((x) => `- ${x}`).join('\n')

export const llmsTxt = () => `# ${profile.name}

> ${profile.role} at ${profile.company}, in ${profile.city}, ${profile.country}. ${profile.headline}

${profile.summary}

- [Résumé (PDF)](${SITE}${LINKS.resume})
- [LinkedIn](${LINKS.linkedin})
- [GitHub](${LINKS.github})
- [Hugging Face](${LINKS.huggingface})
- Email: ${profile.email}

## Experience

${experience.map((job) => `### ${job.role}, ${job.company}\n\n${job.period}. ${job.place}.\n\n${list(job.points)}`).join('\n\n')}

## Closer

${closer.what} ${closer.how}

Built with ${closer.stack.join(', ')}. [Live demo](${LINKS.closer}), [architecture](${LINKS.closerArchitecture}), [code](${LINKS.closerCode}).

${list(proof.map(([value, label]) => `${value}: ${label}`))}

How it was built:

${list(method.map(([title, text]) => `${title}. ${text}`))}

What measuring found:

${list(found.map(([before, after, story]) => `${before} → ${after}. ${story}`))}

## Apps built for his own life

Their code is private: they hold real data. The page has a small demo of each, with invented data.

${personalApps.map((app) => `### ${app.title}\n\n${app.what}\n\nWhat he learned: ${app.learned}\n\nBuilt with ${app.stack.join(', ')}.`).join('\n\n')}

## Other projects

- [${nlpLab.title}](${nlpLab.demoUrl}): ${nlpLab.description} [Code](${nlpLab.codeUrl})
${nlpLab.experiments.map(([name, what]) => `  - ${name}: ${what}`).join('\n')}
${list(moreProjects.map((p) => `[${p.title}](${p.demoUrl ?? p.codeUrl}): ${p.description} [Code](${p.codeUrl})`))}

## Skills

${list(skills.map(([area, names]) => `${area}: ${names.join(', ')}`))}

## Education

${list(education.map((e) => `${e.title}, ${e.place}, ${e.period}`))}

## Published research

- [${paper.title}](${paper.url}). ${paper.authors.join(' and ')}. ${paper.book}, ${paper.series}, pp. ${paper.pages}. ${paper.publisher}, ${paper.year}. ${paper.what}

## Languages

- Spanish, native
- English, B2
`

const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
const link = (url: string) => `<a href="${url}">${bare(url)}</a>`

/** One column, real text and standard headings: what applicant tracking systems read best. */
export const resumeHtml = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${profile.name} - ${profile.role} - Résumé</title>
<style>
  @page { size: A4; margin: 8mm 14mm; }
  body { margin: 0; font: 9.2pt/1.3 "Segoe UI", "Helvetica Neue", Arial, sans-serif; color: #10211a; }
  h1 { margin: 0; font-size: 20pt; line-height: 1.1; }
  h2 { margin: 5pt 0 2pt; padding-bottom: 2pt; border-bottom: 1pt solid #0b6b45; font-size: 12pt; color: #0b6b45; break-after: avoid; }
  h3 { margin: 4pt 0 0; font-size: 10pt; break-after: avoid; }
  p { margin: 1pt 0; }
  ul { margin: 2pt 0 0; padding-left: 14pt; }
  li { margin: 0; }
  a { color: inherit; }
  .muted { color: #46574f; }
  article { break-inside: avoid; }
</style>
</head>
<body>
<h1>${profile.name}</h1>
<p><strong>${profile.role}</strong></p>
<p class="muted">${profile.city}, ${profile.country} | <a href="${LINKS.email}">${profile.email}</a> | ${[LINKS.linkedin, LINKS.github, SITE].map(link).join(' | ')}</p>
<h2>Summary</h2>
<p>${esc(profile.role)} building software since 2019, for payments, retail and e-commerce in Latin America. ${esc(profile.summary)}</p>
<h2>Experience</h2>
${experience
  .map(
    (job) => `<article><h3>${esc(job.role)}, ${esc(job.company)}</h3>
<p class="muted">${esc(job.period)} | ${esc(job.place)}</p>
<ul>${job.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`,
  )
  .join('\n')}
<h2>Projects</h2>
<article><h3>Closer, an AI money app on AWS</h3>
<p class="muted">Dec 2026 – Present | ${link(LINKS.closerSite)} | ${link(LINKS.closerCode)}</p>
<ul>
<li>${esc(closer.what)} Designed, built and launched for the AWS “Amplify Your Ideas” competition.</li>
<li>An AI agent proposes, the user confirms, and the server validates every action.</li>
<li>Category accuracy measured on a labelled set: from 83% to 98% after the fixes it led to, and 95% on sentences it had never seen.</li>
<li>400+ automated tests, 150 live browser checks. ${esc(closer.stack.join(', '))}.</li>
</ul></article>
<article><h3>Other projects</h3>
<ul>
<li>Jarvis, Wallet and Fitness, the apps of my own life: an AI assistant with a permission level for every tool, a finance app and a training app. Python, TypeScript, React, SQLite.</li>
<li>NLP Lab, six language model experiments with Transformers: ${link(nlpLab.demoUrl)}</li>
</ul></article>
<h2>Skills</h2>
${skills.map(([area, names]) => `<p><strong>${esc(area)}:</strong> ${esc(names.join(', '))}</p>`).join('\n')}
<p><strong>Languages:</strong> Spanish (native), English (B2)</p>
<h2>Education</h2>
${education.map((e) => `<p><strong>${esc(e.title)}</strong>, ${esc(e.place)}, ${esc(e.period)}</p>`).join('\n')}
<h2>Published research</h2>
<p><strong>${esc(paper.title)}</strong>. ${esc(paper.publisher)}, ${paper.year}. ${link(paper.url)}</p>
</body>
</html>
`
