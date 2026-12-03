import './web/api'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { ConfirmProvider } from './components/ConfirmProvider'
import '@fontsource-variable/manrope'
import '@fontsource-variable/unbounded'
import './styles/index.css'
import './styles/mobile.css'
import './styles/app.css'

document.documentElement.classList.add('web-app')

// Eski PWA o'rnatmalarining qoldiqlari ilovani doimiy offline ishlatmasligi uchun tozalanadi.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.getRegistrations()
      .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
      .catch(() => {})
  })
}

if ('caches' in window) {
  void caches.keys()
    .then((keys) => Promise.all(keys
      .filter((key) => key.startsWith('pdd-shell-') || key.startsWith('pdd-images-'))
      .map((key) => caches.delete(key))))
    .catch(() => {})
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ConfirmProvider>
        <App />
      </ConfirmProvider>
    </HashRouter>
  </React.StrictMode>
)
