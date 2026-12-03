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

// PWA/APK o'rnatmalari saytning faollashtirilgan APK versiyasi deb hisoblanmasligi uchun bloklanadi.
const standaloneMode =
  window.matchMedia?.('(display-mode: standalone)').matches ||
  window.matchMedia?.('(display-mode: fullscreen)').matches ||
  window.matchMedia?.('(display-mode: minimal-ui)').matches ||
  window.navigator.standalone === true

if (standaloneMode) {
  document.documentElement.classList.add('standalone-app-blocked')
  document.body.innerHTML = `
    <main style="min-height:100vh;display:grid;place-items:center;padding:24px;
      box-sizing:border-box;background:#07152b;color:#fff;font-family:system-ui,sans-serif;text-align:center">
      <div style="max-width:420px">
        <strong style="display:block;font-size:22px;margin-bottom:12px">Bu ilova faqat sayt orqali ishlaydi</strong>
        <p style="margin:0 0 18px;line-height:1.6">
          O'rnatilgan PWA/APK versiyasi ishlatilmaydi. Brauzer orqali saytni oching.
        </p>
        <button type="button" id="close-blocked-app"
          style="border:0;border-radius:10px;padding:12px 18px;background:#2563eb;color:#fff;font-weight:700">
          O'rnatilgan ilovani yopish
        </button>
      </div>
    </main>
  `
  document.getElementById('close-blocked-app')?.addEventListener('click', () => window.close())
  throw new Error('PWA_APK_DISABLED')
}

// Eski PWA o'rnatmalari uchun bir martalik tozalovchi service worker.
// Cleanup worker o'zini o'chirib, PDD keshlari va eski worker'ni tozalaydi.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {})
  })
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
