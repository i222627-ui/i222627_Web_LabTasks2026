import { useState, useEffect, useMemo, useCallback } from 'react'
import { COUNTRIES, getCountry } from './countryData.js'
import './lab2.css'

const STORAGE_KEY = 'traveler-onboarding-v1'
const TEMP_EMAIL_DOMAINS = [
  'tempmail.com',
  'guerrillamail.com',
  '10minutemail.com',
  'mailinator.com',
  'yopmail.com',
  'throwaway.email',
]
const PROFESSIONS = ['Engineer', 'Teacher', 'Researcher', 'Student', 'Healthcare', 'Other']
const RESERVED_USERNAMES = new Set(['admin', 'root', 'test', 'user', 'traveler', 'support'])

const initialForm = () => ({
  firstName: '',
  lastName: '',
  email: '',
  dateOfBirth: '',
  passportPhoto: null,
  emergencyPhone: '',
  secondaryPhone: '',
  address1: '',
  address2: '',
  city: '',
  country: 'US',
  region: '',
  postalCode: '',
  profession: '',
  professionOther: '',
  intlTrips: '',
  languages: [],
  languageInput: '',
  linkedin: '',
  website: '',
  username: '',
  password: '',
  confirmPassword: '',
  notifyFlight: false,
  notifyVisa: false,
  notifyPromo: false,
  terms: false,
  privacy: false,
})

function nameValid(s) {
  if (!s || s.length < 2 || s.length > 50) return false
  return /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(s.trim())
}

function emailValid(email) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false
  const domain = email.split('@')[1]?.toLowerCase() || ''
  return !TEMP_EMAIL_DOMAINS.some((d) => domain === d || domain.endsWith(`.${d}`))
}

function parseAgeYears(dobStr) {
  const d = new Date(dobStr)
  if (Number.isNaN(d.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - d.getFullYear()
  const m = today.getMonth() - d.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age -= 1
  return age
}

function linkedInValid(url) {
  if (!url.trim()) return true
  try {
    const u = new URL(url.startsWith('http') ? url : `https://${url}`)
    return /linkedin\.com\/(in|pub|company)\//i.test(u.href)
  } catch {
    return false
  }
}

function websiteValid(url) {
  if (!url.trim()) return true
  try {
    // eslint-disable-next-line no-new
    new URL(url.startsWith('http') ? url : `https://${url}`)
    return true
  } catch {
    return false
  }
}

function usernameValid(u) {
  return /^[A-Za-z0-9_]{5,20}$/.test(u)
}

function passwordValid(p) {
  return (
    p.length >= 8 &&
    /[A-Z]/.test(p) &&
    /[a-z]/.test(p) &&
    /\d/.test(p) &&
    /[^A-Za-z0-9]/.test(p)
  )
}

function validateStep1(f) {
  const e = {}
  if (!nameValid(f.firstName)) e.firstName = '2–50 letters only; spaces between words allowed.'
  if (!nameValid(f.lastName)) e.lastName = '2–50 letters only; spaces between words allowed.'
  if (!f.email.trim()) e.email = 'Email is required.'
  else if (!emailValid(f.email)) e.email = 'Valid email required; temporary domains are not allowed.'
  if (!f.dateOfBirth) e.dateOfBirth = 'Date of birth is required.'
  else {
    const dob = new Date(f.dateOfBirth)
    const today = new Date()
    if (dob > today) e.dateOfBirth = 'Cannot be a future date.'
    else if (parseAgeYears(f.dateOfBirth) < 18) e.dateOfBirth = 'Traveler must be at least 18 years old.'
  }
  if (!f.passportPhoto) e.passportPhoto = 'Passport photo (JPG/PNG, max 5MB) is required.'
  else {
    const file = f.passportPhoto.file
    if (!file || typeof file.size !== 'number') {
      e.passportPhoto = 'Passport photo (JPG/PNG, max 5MB) is required.'
    } else {
      const okType = ['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)
      const okSize = file.size <= 5 * 1024 * 1024
      if (!okType) e.passportPhoto = 'Only JPG or PNG images.'
      else if (!okSize) e.passportPhoto = 'File must be 5MB or smaller.'
    }
  }
  return e
}

function validateStep2(f) {
  const e = {}
  const c = getCountry(f.country)
  if (!f.emergencyPhone.trim()) e.emergencyPhone = 'Emergency contact number is required.'
  else if (!c.phoneTest(f.emergencyPhone)) e.emergencyPhone = `Use the format example for ${c.name}.`
  if (f.secondaryPhone.trim() && !c.phoneTest(f.secondaryPhone)) {
    e.secondaryPhone = `Use the format example for ${c.name}.`
  }
  if (!f.address1.trim() || f.address1.trim().length < 5) {
    e.address1 = 'Address line 1 is required (min 5 characters).'
  }
  if (!f.city.trim()) e.city = 'City is required.'
  else if (/\d/.test(f.city)) e.city = 'City cannot contain numbers.'
  if (!f.region) e.region = 'State/Province is required.'
  if (!f.postalCode.trim()) e.postalCode = 'Postal code is required.'
  else if (!c.postalTest(f.postalCode)) e.postalCode = `Invalid postal code for ${c.name}. Example: ${c.postalExample}.`
  return e
}

function maxTripsForForm(f) {
  if (!f.dateOfBirth) return 0
  const birthYear = new Date(f.dateOfBirth).getFullYear()
  const y = new Date().getFullYear()
  return Math.max(0, y - birthYear - 18)
}

function validateStep3(f) {
  const e = {}
  if (!f.profession) e.profession = 'Select a profession.'
  if (f.profession === 'Other' && !f.professionOther.trim()) {
    e.professionOther = 'Please specify your profession.'
  }
  const maxT = maxTripsForForm(f)
  const trips = f.intlTrips === '' ? NaN : Number(f.intlTrips)
  if (f.intlTrips === '' || Number.isNaN(trips) || trips < 0) {
    e.intlTrips = 'Enter a non-negative number.'
  } else if (trips > maxT) {
    e.intlTrips = `Cannot exceed ${maxT} (based on your age).`
  }
  if (!Array.isArray(f.languages) || f.languages.length < 2) {
    e.languages = 'Select or add at least 2 languages.'
  } else if (f.languages.length > 10) {
    e.languages = 'Maximum 10 languages.'
  }
  if (!linkedinValid(f.linkedin)) e.linkedin = 'Must be a valid LinkedIn profile or company URL.'
  if (!websiteValid(f.website)) e.website = 'Must be a valid URL.'
  return e
}

function validateStep4(f) {
  const e = {}
  if (!usernameValid(f.username)) {
    e.username = '5–20 characters: letters, numbers, underscores only.'
  } else if (RESERVED_USERNAMES.has(f.username.toLowerCase())) {
    e.username = 'This username is already taken.'
  }
  if (!passwordValid(f.password)) {
    e.password = 'Min 8 chars with upper, lower, number, and special character.'
  }
  if (f.password !== f.confirmPassword) e.confirmPassword = 'Passwords must match.'
  if (!f.terms) e.terms = 'You must accept the travel terms.'
  if (!f.privacy) e.privacy = 'You must consent to data processing.'
  return e
}

function completionFraction(form) {
  const s1 = validateStep1(form)
  const s2 = validateStep2(form)
  const s3 = validateStep3(form)
  const s4 = validateStep4(form)
  const weights = [1, 1, 1, 1]
  const ok = [
    Object.keys(s1).length === 0,
    Object.keys(s2).length === 0,
    Object.keys(s3).length === 0,
    Object.keys(s4).length === 0,
  ]
  let filled = 0
  for (let i = 0; i < 4; i += 1) {
    if (ok[i]) filled += weights[i]
  }
  const partial = [
    1 - Math.min(Object.keys(s1).length / 6, 1),
    1 - Math.min(Object.keys(s2).length / 7, 1),
    1 - Math.min(Object.keys(s3).length / 6, 1),
    1 - Math.min(Object.keys(s4).length / 6, 1),
  ]
  const blend =
    ((partial[0] + partial[1] + partial[2] + partial[3]) / 4) * 0.35 +
    (filled / 4) * 0.65
  return Math.min(100, Math.round(blend * 100))
}

function progressHueClass(pct) {
  if (pct <= 25) return 'lab2-progress--red'
  if (pct <= 50) return 'lab2-progress--yellow'
  if (pct <= 75) return 'lab2-progress--blue'
  return 'lab2-progress--green'
}

function TravelerOnboarding({ onDirtyChange }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [submitAttempt, setSubmitAttempt] = useState(false)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [dirty, setDirty] = useState(false)
  /** Prevents localStorage save from running before restore has been applied (avoids wiping saved data). */
  const [storageReady, setStorageReady] = useState(false)

  const stepErrors = useMemo(() => {
    if (step === 1) return validateStep1(form)
    if (step === 2) return validateStep2(form)
    if (step === 3) return validateStep3(form)
    return validateStep4(form)
  }, [form, step])

  const showErr = (key) => (dirty || submitAttempt) && stepErrors[key]
  const nextDisabled = Object.keys(stepErrors).length > 0

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const data = JSON.parse(raw)
        if (data.form) {
          setForm((prev) => ({ ...prev, ...data.form, passportPhoto: null }))
          if (typeof data.step === 'number') setStep(data.step)
        }
      }
    } catch {
      /* ignore */
    }
    setStorageReady(true)
  }, [])

  useEffect(() => {
    if (!storageReady) return
    const payload = { step, form: { ...form, passportPhoto: undefined } }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      /* ignore */
    }
  }, [step, form, storageReady])

  useEffect(() => {
    onDirtyChange?.(dirty)
  }, [dirty, onDirtyChange])

  useEffect(() => {
    const onBeforeUnload = (ev) => {
      if (dirty) {
        ev.preventDefault()
        ev.returnValue = ''
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])

  const progressPct = useMemo(() => completionFraction(form), [form])
  const progressClass = progressHueClass(progressPct)

  const setField = useCallback((key, value) => {
    setDirty(true)
    setForm((prev) => ({ ...prev, [key]: value }))
  }, [])

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
    window.setTimeout(() => setToast(null), 4000)
  }

  const handleNext = () => {
    if (Object.keys(stepErrors).length > 0) {
      showToast('Please fix the highlighted fields.', 'error')
      return
    }
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setStep((x) => Math.min(4, x + 1))
      showToast('Step saved.', 'success')
    }, 600)
  }

  const handlePrev = () => {
    setStep((x) => Math.max(1, x - 1))
  }

  const handleSubmit = () => {
    setSubmitAttempt(true)
    if (Object.keys(stepErrors).length > 0) {
      showToast('Review the error summary below.', 'error')
      return
    }
    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      showToast('Registration submitted successfully!', 'success')
      localStorage.removeItem(STORAGE_KEY)
      setDirty(false)
      setForm(initialForm())
      setStep(1)
    }, 900)
  }

  const handleFile = (ev) => {
    const file = ev.target.files?.[0]
    if (!file) {
      setField('passportPhoto', null)
      return
    }
    setDirty(true)
    setForm((prev) => ({ ...prev, passportPhoto: { file, name: file.name } }))
  }

  const addLanguage = (tag) => {
    const t = tag.trim()
    if (!t) return
    setForm((prev) => {
      if (prev.languages.includes(t) || prev.languages.length >= 10) return prev
      return { ...prev, languages: [...prev.languages, t], languageInput: '' }
    })
    setDirty(true)
  }

  const removeLanguage = (tag) => {
    setForm((prev) => ({
      ...prev,
      languages: prev.languages.filter((x) => x !== tag),
    }))
    setDirty(true)
  }

  const clearAll = () => {
    if (!window.confirm('Clear all saved data? This cannot be undone.')) return
    localStorage.removeItem(STORAGE_KEY)
    setForm(initialForm())
    setStep(1)
    setDirty(false)
    setSubmitAttempt(false)
    showToast('Form cleared.', 'info')
  }

  const country = getCountry(form.country)
  const maxTrips = maxTripsForForm(form)

  const errorSummary =
    submitAttempt && step === 4 && Object.keys(stepErrors).length > 0 ? (
      <div className="lab2-error-summary" role="alert">
        <strong>Please fix:</strong>
        <ul>
          {Object.entries(stepErrors).map(([k, v]) => (
            <li key={k}>
              {k}: {v}
            </li>
          ))}
        </ul>
      </div>
    ) : null

  return (
    <div className="lab2">
      {toast && (
        <div className={`lab2-toast lab2-toast--${toast.type}`} role="status">
          {toast.message}
        </div>
      )}

      <header className="lab2-header">
        <h1>Traveler Onboarding</h1>
        <p className="lab2-lead">Multi-step international trip registration</p>
        <div className="lab2-progress-wrap">
          <div className="lab2-progress-label">
            <span>Journey completion</span>
            <span>{progressPct}%</span>
          </div>
          <div className={`lab2-progress-bar ${progressClass}`}>
            <div
              className="lab2-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
        <div className="lab2-step-tabs" role="tablist" aria-label="Registration steps">
          {[1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className={`lab2-step-pill ${step === n ? 'lab2-step-pill--active' : ''}`}
              role="tab"
              aria-selected={step === n}
            >
              Step {n}
            </span>
          ))}
        </div>
      </header>

      {loading && (
        <div className="lab2-loading-overlay" aria-busy="true" aria-live="polite">
          <p>Loading…</p>
        </div>
      )}

      <form
        className="lab2-form"
        onSubmit={(ev) => {
          ev.preventDefault()
          if (step < 4) handleNext()
          else handleSubmit()
        }}
      >
        {step === 1 && (
          <section className="lab2-panel">
            <h2>Step 1 — Identity</h2>
            <label className="lab2-field">
              <span>First name</span>
              <input
                value={form.firstName}
                onChange={(e) => setField('firstName', e.target.value)}
                autoComplete="given-name"
              />
              {showErr('firstName') && <span className="lab2-err">{stepErrors.firstName}</span>}
            </label>
            <label className="lab2-field">
              <span>Last name</span>
              <input
                value={form.lastName}
                onChange={(e) => setField('lastName', e.target.value)}
                autoComplete="family-name"
              />
              {showErr('lastName') && <span className="lab2-err">{stepErrors.lastName}</span>}
            </label>
            <label className="lab2-field">
              <span>Contact email</span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                autoComplete="email"
              />
              {showErr('email') && <span className="lab2-err">{stepErrors.email}</span>}
            </label>
            <label className="lab2-field">
              <span>Date of birth</span>
              <input
                type="date"
                value={form.dateOfBirth}
                onChange={(e) => setField('dateOfBirth', e.target.value)}
              />
              {showErr('dateOfBirth') && <span className="lab2-err">{stepErrors.dateOfBirth}</span>}
            </label>
            <label className="lab2-field">
              <span>Passport photo (JPG/PNG, max 5MB)</span>
              <input type="file" accept="image/jpeg,image/png,.jpg,.jpeg" onChange={handleFile} />
              {form.passportPhoto && (
                <span className="lab2-file-name">{form.passportPhoto.name}</span>
              )}
              {showErr('passportPhoto') && <span className="lab2-err">{stepErrors.passportPhoto}</span>}
            </label>
          </section>
        )}

        {step === 2 && (
          <section className="lab2-panel">
            <h2>Step 2 — Contact &amp; origin</h2>
            <label className="lab2-field">
              <span>Country</span>
              <select
                value={form.country}
                onChange={(e) => {
                  setField('country', e.target.value)
                  setField('region', '')
                }}
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="lab2-field">
              <span>Emergency phone ({country.phoneExample})</span>
              <input
                type="tel"
                value={form.emergencyPhone}
                onChange={(e) => setField('emergencyPhone', e.target.value)}
                placeholder={country.phoneExample}
              />
              {showErr('emergencyPhone') && (
                <span className="lab2-err">{stepErrors.emergencyPhone}</span>
              )}
            </label>
            <label className="lab2-field">
              <span>Secondary contact (optional)</span>
              <input
                type="tel"
                value={form.secondaryPhone}
                onChange={(e) => setField('secondaryPhone', e.target.value)}
              />
              {showErr('secondaryPhone') && (
                <span className="lab2-err">{stepErrors.secondaryPhone}</span>
              )}
            </label>
            <label className="lab2-field">
              <span>Address line 1</span>
              <input value={form.address1} onChange={(e) => setField('address1', e.target.value)} />
              {showErr('address1') && <span className="lab2-err">{stepErrors.address1}</span>}
            </label>
            <label className="lab2-field">
              <span>Address line 2 (optional)</span>
              <input value={form.address2} onChange={(e) => setField('address2', e.target.value)} />
            </label>
            <label className="lab2-field">
              <span>City</span>
              <input value={form.city} onChange={(e) => setField('city', e.target.value)} />
              {showErr('city') && <span className="lab2-err">{stepErrors.city}</span>}
            </label>
            <label className="lab2-field">
              <span>State / Province</span>
              <select value={form.region} onChange={(e) => setField('region', e.target.value)}>
                <option value="">Select…</option>
                {country.regions.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              {showErr('region') && <span className="lab2-err">{stepErrors.region}</span>}
            </label>
            <label className="lab2-field">
              <span>Postal code ({country.postalExample})</span>
              <input
                value={form.postalCode}
                onChange={(e) => setField('postalCode', e.target.value)}
                placeholder={country.postalExample}
              />
              {showErr('postalCode') && <span className="lab2-err">{stepErrors.postalCode}</span>}
            </label>
          </section>
        )}

        {step === 3 && (
          <section className="lab2-panel">
            <h2>Step 3 — Travel background</h2>
            <label className="lab2-field">
              <span>Profession</span>
              <select value={form.profession} onChange={(e) => setField('profession', e.target.value)}>
                <option value="">Select…</option>
                {PROFESSIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              {showErr('profession') && <span className="lab2-err">{stepErrors.profession}</span>}
            </label>
            {form.profession === 'Other' && (
              <label className="lab2-field">
                <span>Specify profession</span>
                <input
                  value={form.professionOther}
                  onChange={(e) => setField('professionOther', e.target.value)}
                />
                {showErr('professionOther') && (
                  <span className="lab2-err">{stepErrors.professionOther}</span>
                )}
              </label>
            )}
            <label className="lab2-field">
              <span>International trips (max {maxTrips})</span>
              <input
                type="number"
                min={0}
                max={maxTrips}
                value={form.intlTrips}
                onChange={(e) => setField('intlTrips', e.target.value)}
              />
              {showErr('intlTrips') && <span className="lab2-err">{stepErrors.intlTrips}</span>}
            </label>
            <div className="lab2-field">
              <span>Languages (2–10) — type and press Enter</span>
              <div className="lab2-tags">
                {form.languages.map((lang) => (
                  <button
                    type="button"
                    key={lang}
                    className="lab2-tag"
                    onClick={() => removeLanguage(lang)}
                  >
                    {lang} ×
                  </button>
                ))}
              </div>
              <input
                value={form.languageInput}
                onChange={(e) => setField('languageInput', e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addLanguage(form.languageInput)
                  }
                }}
                placeholder="e.g. English"
              />
              {showErr('languages') && <span className="lab2-err">{stepErrors.languages}</span>}
            </div>
            <label className="lab2-field">
              <span>LinkedIn URL (optional)</span>
              <input
                value={form.linkedin}
                onChange={(e) => setField('linkedin', e.target.value)}
                placeholder="https://www.linkedin.com/in/yourprofile"
              />
              {showErr('linkedin') && <span className="lab2-err">{stepErrors.linkedin}</span>}
            </label>
            <label className="lab2-field">
              <span>Website (optional)</span>
              <input
                value={form.website}
                onChange={(e) => setField('website', e.target.value)}
                placeholder="https://example.com"
              />
              {showErr('website') && <span className="lab2-err">{stepErrors.website}</span>}
            </label>
          </section>
        )}

        {step === 4 && (
          <section className="lab2-panel">
            <h2>Step 4 — Account</h2>
            <label className="lab2-field">
              <span>Portal username (unique)</span>
              <input
                autoComplete="username"
                value={form.username}
                onChange={(e) => setField('username', e.target.value)}
              />
              {showErr('username') && <span className="lab2-err">{stepErrors.username}</span>}
            </label>
            <label className="lab2-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setField('password', e.target.value)}
              />
              {showErr('password') && <span className="lab2-err">{stepErrors.password}</span>}
            </label>
            <label className="lab2-field">
              <span>Confirm password</span>
              <input
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={(e) => setField('confirmPassword', e.target.value)}
              />
              {showErr('confirmPassword') && (
                <span className="lab2-err">{stepErrors.confirmPassword}</span>
              )}
            </label>
            <fieldset className="lab2-field lab2-checks">
              <legend>Travel notifications</legend>
              <label>
                <input
                  type="checkbox"
                  checked={form.notifyFlight}
                  onChange={(e) => setField('notifyFlight', e.target.checked)}
                />{' '}
                Flight updates
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={form.notifyVisa}
                  onChange={(e) => setField('notifyVisa', e.target.checked)}
                />{' '}
                Visa updates
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={form.notifyPromo}
                  onChange={(e) => setField('notifyPromo', e.target.checked)}
                />{' '}
                Promotional offers
              </label>
            </fieldset>
            <label className="lab2-field lab2-check">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => setField('terms', e.target.checked)}
              />{' '}
              I accept the travel terms
              {showErr('terms') && <span className="lab2-err">{stepErrors.terms}</span>}
            </label>
            <label className="lab2-field lab2-check">
              <input
                type="checkbox"
                checked={form.privacy}
                onChange={(e) => setField('privacy', e.target.checked)}
              />{' '}
              I consent to data privacy processing
              {showErr('privacy') && <span className="lab2-err">{stepErrors.privacy}</span>}
            </label>
            {errorSummary}
          </section>
        )}

        <div className="lab2-actions">
          <button type="button" className="lab2-btn lab2-btn--ghost" onClick={handlePrev} disabled={step === 1}>
            Previous
          </button>
          <button type="button" className="lab2-btn lab2-btn--ghost" onClick={clearAll}>
            Clear saved
          </button>
          {step < 4 ? (
            <button
              type="button"
              className="lab2-btn lab2-btn--primary"
              onClick={handleNext}
              disabled={nextDisabled}
            >
              Next
            </button>
          ) : (
            <button type="submit" className="lab2-btn lab2-btn--primary" disabled={nextDisabled}>
              Submit registration
            </button>
          )}
          {nextDisabled && (
            <p className="lab2-next-hint">
              Complete every required field on this step (with valid formats) to enable{' '}
              {step < 4 ? 'Next' : 'Submit'}.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default TravelerOnboarding
