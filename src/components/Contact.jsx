import { useState } from 'react'

const SERVICE_ID  = 'service_f97kb4r'
const TEMPLATE_ID = 'template_vd5o91s'
const PUBLIC_KEY  = 'ZNL_BI0y1TVRh0-Xn'

const LINKS = [
  { href:'mailto:harishcodes07@gmail.com', icon:'✉',  label:'harishcodes07@gmail.com' },
  { href:'tel:+916380240413',              icon:'📱', label:'+91-6380240413' },
  { href:'https://www.linkedin.com/in/harish-a-496753305/', icon:'in', label:'linkedin.com/in/harish-a', blank:true },
  { href:'https://github.com/harishacodes',   icon:'⌥', label:'github.com/harishacodes',   blank:true },
]

export default function Contact() {
  const [form, setForm]     = useState({ from_name:'', from_email:'', subject:'', message:'' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [toast, setToast]   = useState({ show:false, type:'', msg:'' })

  const showToast = (type, msg) => {
    setToast({ show:true, type, msg })
    setTimeout(() => setToast({ show:false, type:'', msg:'' }), 4000)
  }

  const onChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.from_name.trim()) next.from_name = 'Please enter your name.'
    if (!form.from_email.trim()) {
      next.from_email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.from_email.trim())) {
      next.from_email = 'Please enter a valid email address.'
    }
    if (!form.message.trim()) next.message = 'Please enter your message.'
    return next
  }

  const onSend = async (e) => {
    e?.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return showToast('error', '⚠ Fill all required fields!')
    }

    setErrors({})
    setSending(true)

    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.from_name,
          from_email: form.from_email,
          subject: form.subject || 'Portfolio Contact',
          message: form.message,
        },
        PUBLIC_KEY
      )

      showToast('success', '✅ Message sent!')
      setForm({ from_name:'', from_email:'', subject:'', message:'' })
    } catch (error) {
      console.log(error)
      showToast('error', '❌ Failed to send')
    }

    setSending(false)
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      {/* Toast */}
      <div role="status" aria-live="polite" className={`toast${toast.show ? ` show ${toast.type}` : ''}`}>{toast.msg}</div>

      <div className="section-header">
        <span className="section-num" aria-hidden="true">07</span>
        <h2 id="contact-heading" className="section-title">Contact</h2>
        <div className="section-line" aria-hidden="true"></div>
      </div>
      <div className="contact-grid">
        {/* Left */}
        <div className="contact-info">
          <h3>Let&apos;s Build <br />Something <br /><span>Great.</span></h3>
          <p>Passionate about building scalable and user-focused web applications. Open to internships, full-time software developer roles, and exciting collaborations — feel free to reach out. Messages go directly to my inbox <span aria-hidden="true">📬</span></p>
          <div className="contact-links">
            {LINKS.map(l => (
              <a
                key={l.label}
                href={l.href}
                target={l.blank ? '_blank' : undefined}
                rel={l.blank ? 'noopener noreferrer' : undefined}
                className="c-link"
              >
                <span className="c-icon" aria-hidden="true">{l.icon}</span>{l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <form className="contact-form-wrap" onSubmit={onSend} noValidate>
          <div>
            <h3 className="form-title">Send a Message</h3>
            <div className="form-subtitle">// Delivered to harishcodes07@gmail.com</div>
          </div>
          <div className="f-row">
            <div className="f-group">
              <label htmlFor="contact-name" className="f-label">Your Name</label>
              <input
                id="contact-name"
                name="from_name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.from_name)}
                aria-describedby={errors.from_name ? 'contact-name-error' : undefined}
                value={form.from_name}
                onChange={onChange}
                className="f-input"
                placeholder="Your Name"
              />
              {errors.from_name && <span id="contact-name-error" className="f-error">{errors.from_name}</span>}
            </div>
            <div className="f-group">
              <label htmlFor="contact-email" className="f-label">Your Email</label>
              <input
                id="contact-email"
                name="from_email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(errors.from_email)}
                aria-describedby={errors.from_email ? 'contact-email-error' : undefined}
                value={form.from_email}
                onChange={onChange}
                className="f-input"
                placeholder="you@example.com"
              />
              {errors.from_email && <span id="contact-email-error" className="f-error">{errors.from_email}</span>}
            </div>
          </div>
          <div className="f-group">
            <label htmlFor="contact-subject" className="f-label">Subject</label>
            <input id="contact-subject" name="subject" type="text" value={form.subject} onChange={onChange} className="f-input" placeholder="Job Offer / Project / Collaboration" />
          </div>
          <div className="f-group">
            <label htmlFor="contact-message" className="f-label">Message</label>
            <textarea
              id="contact-message"
              name="message"
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              value={form.message}
              onChange={onChange}
              className="f-textarea"
              placeholder="Hi Harish, I'd like to..."
            />
            {errors.message && <span id="contact-message-error" className="f-error">{errors.message}</span>}
          </div>
          <button type="submit" className="btn-send" disabled={sending}>
            <span>{sending ? 'Sending...' : 'Send Message'}</span>
            <span aria-hidden="true">✈</span>
          </button>
        </form>
      </div>
    </section>
  )
}
