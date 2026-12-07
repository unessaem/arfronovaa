import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import '@fontsource/oswald/500.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/400-italic.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/500-italic.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700-italic.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/600.css'
import '@fontsource/figtree/700.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import './index.css'
import App from './App.jsx'
import { LangProvider } from './i18n/index.jsx'

// Certains aperçus intégrés (iframe en bac à sable) bloquent l'API History.
// On bascule alors sur un routeur en mémoire pour que la navigation marche partout.
function canUseHistory() {
  try {
    window.history.replaceState(window.history.state, '', window.location.href)
    return true
  } catch {
    return false
  }
}
const Router = canUseHistory() ? HashRouter : MemoryRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <Router>
        <App />
      </Router>
    </LangProvider>
  </StrictMode>,
)
