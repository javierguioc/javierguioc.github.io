import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export { jsonLd, llmsTxt } from './machine.ts'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
