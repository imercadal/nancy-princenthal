'use client'

import { useState } from 'react'

type Fields = {
  firstName: string
  lastName: string
  email: string
  comments: string
}

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    firstName: '',
    lastName: '',
    email: '',
    comments: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong. Please try again.')
      } else {
        setSubmitted(true)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (submitted) {
    return (
      <p style={{ color: '#474747', marginTop: '20px' }}>
        Thank you for your message. We&apos;ll be in touch soon.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '560px' }}>
      <div style={{ marginBottom: '14px' }}>
        <label htmlFor="firstName" style={{ display: 'block', marginBottom: '4px' }}>
          First Name
        </label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          required
          value={fields.firstName}
          onChange={handleChange}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #aaa', background: '#fff' }}
        />
      </div>

      <div style={{ marginBottom: '14px' }}>
        <label htmlFor="lastName" style={{ display: 'block', marginBottom: '4px' }}>
          Last Name
        </label>
        <input
          id="lastName"
          name="lastName"
          type="text"
          required
          value={fields.lastName}
          onChange={handleChange}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #aaa', background: '#fff' }}
        />
      </div>

      <div style={{ marginBottom: '14px' }}>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '4px' }}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={fields.email}
          onChange={handleChange}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #aaa', background: '#fff' }}
        />
      </div>

      <div style={{ marginBottom: '14px' }}>
        <label htmlFor="comments" style={{ display: 'block', marginBottom: '4px' }}>
          Comments
        </label>
        <textarea
          id="comments"
          name="comments"
          required
          rows={6}
          value={fields.comments}
          onChange={handleChange}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #aaa', background: '#fff' }}
        />
      </div>

      {error && (
        <p style={{ color: '#c0392b', marginBottom: '12px' }}>{error}</p>
      )}
      <button type="submit" className="btn" disabled={sending}>
        {sending ? 'Sending…' : 'Submit the form'}
      </button>
    </form>
  )
}
