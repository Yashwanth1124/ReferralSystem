import { useState } from 'react'

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value || '')
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard may be unavailable; ignore silently.
    }
  }

  return (
    <button type="button" className="btn btn--primary copy-btn" onClick={handleCopy}>
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function ShareReferral({ referral }) {
  const link = referral?.link || ''
  const code = referral?.code || ''

  return (
    <section className="card section" aria-label="Share referral">
      <h2 className="section__title">Refer friends and earn more</h2>

      <div className="share-grid">
        <div className="share-field">
          <label className="share-field__label" htmlFor="referral-link">
            Your Referral Link
          </label>
          <div className="share-field__row">
            <input
              id="referral-link"
              className="field__input share-field__input"
              type="text"
              value={link}
              readOnly
            />
            <CopyButton value={link} />
          </div>
        </div>

        <div className="share-field">
          <label className="share-field__label" htmlFor="referral-code">
            Your Referral Code
          </label>
          <div className="share-field__row">
            <input
              id="referral-code"
              className="field__input share-field__input"
              type="text"
              value={code}
              readOnly
            />
            <CopyButton value={code} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShareReferral
