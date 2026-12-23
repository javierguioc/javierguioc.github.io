# javierguioc.github.io

My portfolio: **https://javierguioc.github.io**

React, TypeScript, Vite and Tailwind CSS. The page is rendered to HTML at build time, so it reads well
without JavaScript, and GitHub Actions publishes every push to `main`.

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # types, build and prerendered HTML in dist/
```

| To change | Edit |
| --- | --- |
| Jobs and studies | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Everything else | `src/App.tsx` |
