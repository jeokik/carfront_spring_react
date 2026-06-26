import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App'
//import CarFront from './CarFront'
import CarSecond from './CarSecond'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CarSecond />
  </StrictMode>,
)
