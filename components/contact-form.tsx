'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Send } from 'lucide-react'

const interests = [
  'IT and network services',
  'Payment and connectivity solutions',
  'Partnership',
  'Vendor registration',
  'Something else',
]

type FieldErrors = {
  name?: string
  email?: string
  details?: string
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const company = String(data.get('company') ?? '').trim()
    const interest = String(data.get('interest') ?? '').trim()
    const details = String(data.get('details') ?? '').trim()

    const nextErrors: FieldErrors = {}
    if (!name) nextErrors.name = 'Please enter your name.'
    if (!email) nextErrors.email = 'Please enter your work email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) nextErrors.email = 'Please enter a valid email address.'
    if (!details) nextErrors.details = 'Please tell us a little about your requirement.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const firstInvalid = Object.keys(nextErrors)[0]
      const field = form.elements.namedItem(firstInvalid)
      if (field instanceof HTMLElement) field.focus()
      return
    }

    const subject = encodeURIComponent(`Enquiry from ${name}${company ? ` (${company})` : ''}`)
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Work email: ${email}`,
        company ? `Company: ${company}` : null,
        interest ? `Interested in: ${interest}` : null,
        '',
        details,
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    )
    window.location.href = `mailto:Info@ilsindia.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  const clearError = (field: keyof FieldErrors) => {
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }))
  }

  if (submitted) {
    return (
      <div className="contact-form-card">
        <div className="contact-form-success" role="status">
          <span className="contact-form-success-icon">
            <Check aria-hidden="true" />
          </span>
          <h3>Your email is ready.</h3>
          <p>
            Your email app should have opened with your message addressed to Info@ilsindia.com. If it did not
            open, write to us directly at <a href="mailto:Info@ilsindia.com">Info@ilsindia.com</a>.
          </p>
          <button
            type="button"
            className="contact-form-reset"
            onClick={() => {
              setErrors({})
              setSubmitted(false)
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="contact-form-card">
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-form-head">
          <span className="home-eyebrow">Send an enquiry</span>
          <h3>Tell us what you need</h3>
          <p>
            Fields marked with * are required. Submitting opens your email app with the message ready to send
            to Info@ilsindia.com.
          </p>
        </div>

        <div className="contact-form-grid">
          <div className="contact-field">
            <label htmlFor="contact-name">
              Your name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Full name"
              required
              aria-invalid={Boolean(errors.name) || undefined}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              onChange={() => clearError('name')}
            />
            {errors.name && (
              <p className="contact-field-error" id="contact-name-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">
              Work email <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              required
              aria-invalid={Boolean(errors.email) || undefined}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              onChange={() => clearError('email')}
            />
            {errors.email && (
              <p className="contact-field-error" id="contact-email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Organisation name"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-interest">Interested in</label>
            <select id="contact-interest" name="interest" defaultValue={interests[0]}>
              {interests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="contact-field contact-field-wide">
          <label htmlFor="contact-details">
            Your requirement <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={5}
            placeholder="Share the service or solution involved, the devices or systems in scope, and any relevant network or operational context."
            required
            aria-invalid={Boolean(errors.details) || undefined}
            aria-describedby={errors.details ? 'contact-details-error' : 'contact-details-hint'}
            onChange={() => clearError('details')}
          />
          {errors.details ? (
            <p className="contact-field-error" id="contact-details-error">
              {errors.details}
            </p>
          ) : (
            <p className="contact-field-hint" id="contact-details-hint">
              Please do not include passwords, payment card details, or other sensitive credentials.
            </p>
          )}
        </div>

        <button type="submit" className="button-primary contact-submit">
          Send enquiry <Send aria-hidden="true" />
        </button>
      </form>
    </div>
  )
}
