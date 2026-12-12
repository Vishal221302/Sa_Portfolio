import { useEffect, useState } from 'react'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Results from './components/Results'
import Skills from './components/Skills'
import Services from './components/Services'
import Journey from './components/Journey'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [stage, setStage] = useState(0)

  /* jis section par ho uske hisaab se background colour badalta hai (data-s) */
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setStage(e.target.dataset.s)),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    document.querySelectorAll('section[data-s]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Background stage={stage} />
      <Navbar />
      <Hero />
      <Marquee />
      <Results />
      <Skills />
      <Services />
      <Journey />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}
