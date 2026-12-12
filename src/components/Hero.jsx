import { useEffect, useRef, useState } from 'react'
import useTypewriter from '../hooks/useTypewriter'
import useScrollFrame from '../hooks/useScrollFrame'
import { profile, roles } from '../data'

export default function Hero() {
  const typed = useTypewriter(roles)
  const stage = useRef()

  /* rank #10 -> #1 */
  const [rank, setRank] = useState(10)
  useEffect(() => {
    let iv
    const t = setTimeout(() => {
      let rk = 10
      iv = setInterval(() => {
        setRank(--rk)
        if (rk <= 1) clearInterval(iv)
      }, 320)
    }, 1000)
    return () => {
      clearTimeout(t)
      clearInterval(iv)
    }
  }, [])

  /* parallax */
  useScrollFrame(() => {
    const el = stage.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.transform = `translateY(${(r.top - innerHeight / 2) * -0.05}px)`
  })

  return (
    <section className="hero" data-s="0">
      <div>
        <span className="tag"><i /> {profile.badge}</span>
        <h1>
          <span className="w" style={{ animationDelay: '.1s' }}>Hi,</span>{' '}
          <span className="w" style={{ animationDelay: '.25s' }}>I’m</span>
          <br />
          <span className="w grad" style={{ animationDelay: '.4s' }}>{profile.name}</span>
        </h1>
        <div className="role">
          SEO Executive · <b>{typed}</b>
          <span className="caret" />
        </div>
        <p className="d">{profile.intro}</p>
        <div className="btns">
          <a className="btn p" href="#contact">Hire Me ↗</a>
          <a className="btn s" href="#work">See My Work</a>
        </div>
      </div>

      <div className="stage" ref={stage}>
        {/* Photo lagani ho to is line ko  <img className="ph" src="/me.jpg" alt="Shabnam" />  se replace karo */}
        <div className="ph">
          {profile.photoText}
          <br />600 × 600
        </div>
        <span className="chip c1">📈 Organic Traffic</span>
        <span className="chip c2">🔑 Keywords</span>
        <span className="chip c3">🔗 Backlinks</span>
        <span className="chip c4">⚙️ Tech SEO</span>
        <div className="serp">
          <span className="rk">#<span>{rank}</span></span>
          <small>{profile.serpDomain}</small>
          <strong>{profile.serpTitle}</strong>
          <small>Ranking climbs…</small>
          <svg viewBox="0 0 200 44">
            <path d="M4 40 C30 38 40 30 62 28 S100 22 120 14 S170 8 196 4" />
          </svg>
        </div>
      </div>
    </section>
  )
}
