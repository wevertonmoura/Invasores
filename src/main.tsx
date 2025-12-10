import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { RunProvider } from './context/RunContext' // <--- IMPORTANTE
import './index.css'
import App from './App.tsx'
import 'leaflet/dist/leaflet.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      {/* Agora o estado da corrida vive aqui em cima e nunca morre ao navegar */}
      <RunProvider>
        <App />
      </RunProvider>
    </BrowserRouter>
  </StrictMode>,
)