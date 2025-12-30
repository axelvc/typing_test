import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import GlobalStyles from './globalStyles'
import App from './App'

const root = createRoot(document.getElementById('root') as HTMLElement)
root.render(
  <StrictMode>
    <GlobalStyles />
    <App />
  </StrictMode>,
)
