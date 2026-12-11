import { useState } from 'react'

/**
 * Campo password con pulsante "occhio" per mostrare/nascondere il testo.
 * Accetta le stesse props di un <input>; il tipo viene gestito qui.
 */
export function PasswordInput({ className = '', disabled, ...props }) {
  const [visible, setVisible] = useState(false)
  const label = visible ? 'Nascondi password' : 'Mostra password'

  return (
    <span className={`password-field ${className}`.trim()}>
      <input {...props} disabled={disabled} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="password-toggle"
        onClick={() => setVisible((current) => !current)}
        aria-label={label}
        aria-pressed={visible}
        title={label}
        disabled={disabled}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {visible && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </span>
  )
}
