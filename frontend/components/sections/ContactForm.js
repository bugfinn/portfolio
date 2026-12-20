'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

export default function ContactForm() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '', website: '', turnstileToken: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const widgetIdRef  = useRef(null)
  const containerRef = useRef(null)

  const renderTurnstile = useCallback(() => {
    if (!window.turnstile || !containerRef.current) return

    if (widgetIdRef.current !== null) {
      try {
        window.turnstile.remove(widgetIdRef.current)
      } catch {}
      widgetIdRef.current = null
    }

    containerRef.current.innerHTML = ''

    const isDark = document.documentElement.classList.contains('dark')

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
      theme: isDark ? 'dark' : 'light',
      callback: (token) => setForm((prev) => ({ ...prev, turnstileToken: token })),
      'expired-callback': () => setForm((prev) => ({ ...prev, turnstileToken: '' })),
    })
  }, [])

  const turnstileRef = useCallback((node) => {
    containerRef.current = node
    if (node) {
      renderTurnstile()
    } else if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.remove(widgetIdRef.current)
      } catch {}
      widgetIdRef.current = null
    }
  }, [renderTurnstile])

  useEffect(() => {
    const scriptId = 'cf-turnstile-script'
    let script = document.getElementById(scriptId)

    if (window.turnstile) {
      renderTurnstile()
    } else if (!script) {
      script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.onload = renderTurnstile
      document.body.appendChild(script)
    } else {
      script.addEventListener('load', renderTurnstile)
    }

    // Re-render Turnstile automatically if the user toggles dark/light mode on this page
    const observer = new MutationObserver(() => {
      if (window.turnstile && containerRef.current) {
        renderTurnstile()
      }
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => {
      observer.disconnect()
      if (script) script.removeEventListener('load', renderTurnstile)
    }
  }, [renderTurnstile])

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const { postContact } = await import('@/lib/api')
      const result = await postContact(form.name, form.email, form.message, form.website, form.turnstileToken)
      if (result.success) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '', website: '', turnstileToken: '' })
        setTimeout(() => {
          setStatus('idle')
        }, 5000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'error') {
    return (
      <div role="alert" className="mt-6 rounded-lg border border-red-300/60 bg-red-50/50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
        <p className="mb-2 text-[var(--text-1)]">Something went wrong. Please try again or email me directly.</p>
        <button type="button" onClick={() => setStatus('idle')} className="s-link">
          Try again
        </button>
      </div>
    )
  }

  if (status === 'sent') {
    return (
      <div role="status" className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
        <p className="mb-2 text-[var(--text-1)]">Message sent. Thanks for reaching out, I’ll get back to you soon.</p>
        <button type="button" onClick={() => setStatus('idle')} className="s-link">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="relative mt-6 space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            className="field"
          />
        </div>

        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            className="field"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="field-label">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Ask a question or share an opportunity..."
          value={form.message}
          onChange={handleChange}
          className="field resize-y"
        />
      </div>

      {/* Honeypot: placed below real fields & named '_gotcha_hp' so browser Autofill never touches it */}
      <div
        aria-hidden="true"
        style={{
          position:      'absolute',
          left:          '-9999px',
          top:           'auto',
          width:         '1px',
          height:        '1px',
          overflow:      'hidden',
          opacity:       0,
          pointerEvents: 'none',
        }}
      >
        <input
          type="text"
          name="_gotcha_hp"
          value={form.website}
          onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
          tabIndex={-1}
          autoComplete="new-password"
          data-1p-ignore="true"
          data-lpignore="true"
          data-bwignore="true"
          data-form-type="other"
        />
      </div>

      {/* Turnstile widget + Submit button aligned cleanly */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div ref={turnstileRef} />

        <button type="submit" disabled={status === 'sending'} className="btn">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}
