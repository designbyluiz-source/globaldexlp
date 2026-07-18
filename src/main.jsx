import React from 'react'
import ReactDOM from 'react-dom/client'

// Fontes auto-hospedadas (antes vinham do Google Fonts). Mesmos pesos de antes
// (400–700), subset "latin" — cobre todo o pt-BR (acentos, ç) sem empacotar
// subsets não usados (latin-ext/cirílico/vietnamita).
import '@fontsource/plus-jakarta-sans/latin-400.css'
import '@fontsource/plus-jakarta-sans/latin-500.css'
import '@fontsource/plus-jakarta-sans/latin-600.css'
import '@fontsource/plus-jakarta-sans/latin-700.css'
import '@fontsource/plus-jakarta-sans/latin-800.css'
import '@fontsource/unbounded/latin-400.css'
import '@fontsource/unbounded/latin-500.css'
import '@fontsource/unbounded/latin-600.css'
import '@fontsource/unbounded/latin-700.css'
import '@fontsource/unbounded/latin-800.css'

import App from './App.jsx'
import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
)
