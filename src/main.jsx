import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TobiCodesLoader from './components/TobiCodesLoader';
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <TobiCodesLoader>
    <App />
  </TobiCodesLoader>
)
