import Reveal from './Reveal'
import Card from './Card'
import Counter from './Counter'
import { stats, statsSubtitle } from '../data'

export default function Results() {
  return (
    <section id="results" data-s="1">
      <Reveal as="h2">Numbers that <em>speak</em></Reveal>
      <Reveal as="p" className="sub">{statsSubtitle}</Reveal>
      <div className="grid">
        {stats.map((s, i) => (
          <Card key={s.label} delay={(i % 3) + 1}>
            <Counter to={s.to} suffix={s.suffix} />
            <p>{s.label}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
