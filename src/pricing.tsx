import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Pricing from './pages/Pricing.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Pricing />
  </StrictMode>,
)
