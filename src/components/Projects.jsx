import Reveal from './Reveal'
import Card from './Card'
import { projects, projectsSubtitle, searchConsole } from '../data'

/* image diya ho to <img>, warna demo SVG */
function Media({ image, svg, alt }) {
  return (
    <div className="img has">
      {image ? <img src={image} alt={alt} loading="lazy" /> : <div dangerouslySetInnerHTML={{ __html: svg }} />}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="work" data-s="3">
      <Reveal as="h2">Projects &amp; <em>case studies</em></Reveal>
      <Reveal as="p" className="sub">{projectsSubtitle}</Reveal>
      <div className="grid">
        {projects.map((p, i) => (
          <Card key={p.title} className="proj" delay={(i % 3) + 1}>
            <Media image={p.image} svg={p.svg} alt={p.title} />
            <span className="tagp">{p.tag}</span>
            <h3>{p.title}</h3>
            <div className="pn">{p.big}</div>
            <p>{p.label}</p>
            <p className="ex">{p.extra}</p>
          </Card>
        ))}
      </div>
      <Card className="proj" style={{ marginTop: 20 }}>
        <div className="img has" style={{ margin: 0 }}>
          {searchConsole.image ? (
            <img src={searchConsole.image} alt="Search Console performance" />
          ) : (
            <div dangerouslySetInnerHTML={{ __html: searchConsole.svg }} />
          )}
        </div>
      </Card>
    </section>
  )
}
