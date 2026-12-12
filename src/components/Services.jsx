import Reveal from './Reveal'
import Card from './Card'
import { services, steps } from '../data'

export default function Services() {
  return (
    <section id="services" data-s="2">
      <Reveal as="h2">What I <em>offer</em></Reveal>
      <Reveal as="p" className="sub">End-to-end SEO services</Reveal>
      <div className="grid">
        {services.map((s, i) => (
          <Card key={s.title} delay={(i % 3) + 1}>
            <span className="ico">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Card>
        ))}
      </div>

      <Reveal as="h2" style={{ marginTop: 40 }}>My <em>process</em></Reveal>
      <Reveal as="p" className="sub">How I grow your rankings</Reveal>
      <div className="grid steps">
        {steps.map((s, i) => (
          <Card key={s.title} delay={(i % 3) + 1}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
