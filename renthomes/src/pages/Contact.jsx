import React, { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <section className="section">
      <div className="container">
        <h1>Contact Us</h1>
        {sent ? <p>Thanks! We will get back to you shortly.</p> : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="grid-2">
              <div className="form-field"><label htmlFor="name">Name</label><input id="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
              <div className="form-field"><label htmlFor="email">Email</label><input id="email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></div>
            </div>
            <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" rows={6} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} /></div>
            <button className="button primary">Send</button>
          </form>
        )}
      </div>
    </section>
  )
}

