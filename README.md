# javierguioc.github.io

My portfolio: **https://javierguioc.github.io**

React, TypeScript, Vite and Tailwind CSS. The page is rendered to HTML at build time, so it reads well
without JavaScript, and GitHub Actions checks, builds and publishes every push to `main`.

```bash
npm ci
npm run dev      # http://localhost:5173
npm test         # the rules of the demo on the first screen
npm run build    # types, build, prerendered HTML, structured data, llms.txt and sitemap in dist/
npm run assets   # rewrites the résumé's PDF and the link preview's image (needs Chrome)
```

| To change | Edit |
| --- | --- |
| Headline, summary, links, skills, Closer | `src/data/profile.ts` |
| Jobs and studies | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| The demo and its rules | `src/components/ProposalDemo.tsx`, `src/lib/proposal.ts` |
| The three small demos of my own apps | `src/components/PersonalDemos.tsx`, `src/lib/personal.ts` |
| The net of lights | `src/components/LightNet.tsx` |
| Layout | `src/App.tsx` |
| My other profiles, and what each one still needs | [`profiles/`](profiles) |

The page, the résumé, `llms.txt` and the structured data are written from the same files in `src/data`,
so they always say the same. After changing them, run `npm run assets` and commit the new PDF.
