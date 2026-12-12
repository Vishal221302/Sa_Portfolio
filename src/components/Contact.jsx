import { useState } from 'react'
import Reveal from './Reveal'
import Card from './Card'
import { profile, socials, formServices } from '../data'

export function Socials({ list = socials, style }) {
  return (
    <div className="soc" style={style}>
      {list.map((s) => (
        <a key={s.title} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title}>
          {s.short}
        </a>
      ))}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: formServices[0], message: '' })
  const [msg, setMsg] = useState({ text: '', color: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const send = () => {
    const name = form.name.trim(), email = form.email.trim(), message = form.message.trim()
    if (!name || !/\S+@\S+\.\S+/.test(email) || !message) {
      setMsg({ text: 'Please fill your name, a valid email and a message.', color: '#ffb3bf' })
      return
    }
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${form.service}\n\n${message}`)
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry: ' + form.service)}&body=${body}`
    setMsg({ text: `Thank you ${name}! Your email app is opening to send the message.`, color: '#ffd76a' })
  }

  return (
    <section id="contact" data-s="0">
      <Reveal className="cta">
        <h2>Let’s get you to <em>#1</em></h2>
        <p className="sub">Open for SEO Executive roles and freelance projects. Send me a message!</p>
        <div className="two" style={{ textAlign: 'left', gap: 30 }}>
          <div>
            <div className="card" style={{ marginBottom: 14 }}><h3>📧 Email</h3><p>{profile.email}</p></div>
            <div className="card" style={{ marginBottom: 14 }}><h3>📞 Phone / WhatsApp</h3><p>{profile.phone}</p></div>
            <div className="card"><h3>🌐 Follow me</h3><Socials /></div>
          </div>
          <div className="card fm">
            <h3>✉️ Contact form</h3>
            <label>Your name<input type="text" placeholder="Enter your name" value={form.name} onChange={set('name')} /></label>
            <label>Email<input type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} /></label>
            <label>Service needed
              <select value={form.service} onChange={set('service')}>
                {formServices.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Message<textarea rows="4" placeholder="Tell me about your website or role" value={form.message} onChange={set('message')} /></label>
            <button className="btn p" type="button" onClick={send} style={{ border: 0, cursor: 'pointer', width: '100%' }}>Send Message ↗</button>
            <p style={{ marginTop: 10, fontSize: '.88rem', color: msg.color }}>{msg.text}</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
