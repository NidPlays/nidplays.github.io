import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './resume/viewer.css'
import Resume from './resume/Resume.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Resume />
  </StrictMode>,
)
