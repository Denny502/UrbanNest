import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { validateAuth } from '../utils/validation.js'

export default function SignupPopup({ onClose }) {
  const [mode, setMode] = useState('signup')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const { signup, login } = useAuth()
  const navigate = useNavigate()

  const errors = useMemo(() => validateAuth(form, mode), [form, mode])
  const isValid = Object.keys(errors).length === 0

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setTouched({ name: true, email: true, password: true })
    if (!isValid) return
    setLoading(true)
    try {
      if (mode === 'signup') await signup(form)
      else await login({ email: form.email, password: form.password })
      onClose?.()
      navigate('/agent-dashboard')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h3>{mode === 'signup' ? 'Create your agent account' : 'Sign in to your account'}</h3>
          <button className="icon-button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal-body">
          {error ? <div className="alert alert-error" role="alert">{error}</div> : null}
          <form onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input id="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, name: true }))} required />
                {touched.name && errors.name ? <p className="field-error">{errors.name}</p> : null}
              </div>
            )}
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, email: true }))} required />
              {touched.email && errors.email ? <p className="field-error">{errors.email}</p> : null}
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} onBlur={() => setTouched(t => ({ ...t, password: true }))} required minLength={6} />
              {touched.password && errors.password ? <p className="field-error">{errors.password}</p> : null}
            </div>
            <button className="button primary" type="submit" disabled={!isValid || loading}>{loading ? 'Please wait…' : (mode === 'signup' ? 'Create account' : 'Sign in')}</button>
          </form>
          <div className="muted small switch-auth">
            {mode === 'signup' ? (
              <span>Already have an account? <button className="link-button" onClick={() => setMode('signin')}>Sign in</button></span>
            ) : (
              <span>New to RentHomes? <button className="link-button" onClick={() => setMode('signup')}>Create an account</button></span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

