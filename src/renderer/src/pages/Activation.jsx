import { useEffect, useState } from 'react'
import { useUi } from '../i18n'
import logoDark from '../../../logo-dark.png'
import logoLight from '../../../logo-light.png'

export default function Activation({ onActivated, notice = '' }) {
  const t = useUi()
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!notice) return
    setToast({ message: t(notice), kind: 'info' })
  }, [notice, t])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 4500)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    let active = true
    window.api.activation.getSavedCode().then((saved) => {
      if (!active) return
      if (saved.code) setCode((current) => current.trim() ? current : saved.code)
      if (saved.error) setToast({ message: saved.error, kind: 'error' })
    }).catch((loadError) => {
      console.error('[activation] Saqlangan kodni olishda xatolik:', loadError)
      if (active) setToast({ message: t('activationError'), kind: 'error' })
    })
    return () => {
      active = false
    }
  }, [t])

  async function submit(e) {
    e.preventDefault()
    if (!code.trim()) {
      setToast({ message: t('activationCodeRequired'), kind: 'error' })
      return
    }
    setLoading(true)
    setToast(null)
    try {
      const res = await window.api.activation.activate(code.trim())
      if (res.ok) {
        onActivated?.()
        setCode('')
      } else {
        setToast({ message: res.message || t('activationError'), kind: 'error' })
      }
    } catch (submitError) {
      setToast({ message: submitError.message || t('activationError'), kind: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="activation-wrap">
      <form className="glass activation-card" onSubmit={submit}>
        <img className="activation-logo brand-logo-dark" src={logoDark} alt="AZIZBEK PRAVA AKADEMIYASI" />
        <img className="activation-logo brand-logo-light" src={logoLight} alt="" aria-hidden="true" />
        <strong className="activation-brand">AZIZBEK PRAVA AKADEMIYASI</strong>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ margin: '0 0 6px' }}>{t('activationTitle')}</h2>
        </div>
        <div className="field">
          <input
            className="input code-input"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 11))}
            placeholder="000000"
            type="text"
            inputMode="numeric"
            pattern="([0-9]{6}|WEB[A-Z0-9]{8})"
            maxLength={11}
            autoFocus
          />
        </div>

        <div className="activation-actions">
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
            {loading ? t('activationChecking') : t('login')}
          </button>
        </div>
      </form>
      {toast && (
        <div className={`activation-toast ${toast.kind}`} role="alert" aria-live="assertive">
          <span>{toast.message}</span>
          <button type="button" aria-label="Yopish" onClick={() => setToast(null)}>×</button>
        </div>
      )}
    </div>
  )
}
