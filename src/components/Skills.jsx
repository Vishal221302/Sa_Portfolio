import Reveal from './Reveal'
import Bar from './Bar'
import { skills, tools } from '../data'

export default function Skills() {
  return (
    <section id="skills" data-s="1">
      <div className="two">
        <Reveal dir="l">
          <h2>My <em>SEO</em> skills</h2>
          <p className="sub">What I do best</p>
          {skills.map((s) => (
            <div key={s.name}>
              <div className="row"><span>{s.name}</span><span>{s.level}%</span></div>
              <Bar level={s.level} />
            </div>
          ))}
        </Reveal>
        <Reveal dir="r">
          <h2>Tools I <em>use</em></h2>
          <p className="sub">My daily toolkit</p>
          <div className="tools">
            {tools.map((t) => <span key={t}>{t}</span>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
