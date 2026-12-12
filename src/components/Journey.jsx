import { useRef } from 'react'
import Reveal from './Reveal'
import useScrollFrame from '../hooks/useScrollFrame'
import { journey } from '../data'

export default function Journey() {
  const tl = useRef()

  /* scroll ke saath timeline line fill hoti hai */
  useScrollFrame(() => {
    const el = tl.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const p = Math.max(0, Math.min(100, ((innerHeight * 0.6 - r.top) / r.height) * 100))
    el.style.setProperty('--tp', p + '%')
  })

  return (
    <section id="exp" data-s="3">
      <Reveal as="h2">My <em>journey</em></Reveal>
      <Reveal as="p" className="sub">From trainee to SEO Executive, 3 years of growth</Reveal>
      <div className="jr" id="tl" ref={tl}>
        {journey.map((j, i) => (
          <Reveal key={j.title} className="it" dir={i % 2 === 0 ? 'l' : 'r'}>
            <div className="nd">{j.icon}</div>
            <div className={'cd' + (j.next ? ' nx' : '')}>
              <span className="yr">{j.year}</span>
              <small>{j.period}</small>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
              <div className="ch">
                {j.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
