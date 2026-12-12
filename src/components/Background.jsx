import { useEffect, useRef } from 'react'
import useScrollFrame from '../hooks/useScrollFrame'

/* Animated blobs + dots + cursor glow + top progress bar.
   `stage` (0-3) se background colour badalta hai.            */
export default function Background({ stage }) {
  const b1 = useRef(), b2 = useRef(), b3 = useRef(), dots = useRef(), pg = useRef(), glow = useRef()

  useScrollFrame(() => {
    const y = scrollY
    const h = document.documentElement
    const p = y / Math.max(1, h.scrollHeight - h.clientHeight)
    pg.current.style.width = p * 100 + '%'
    b1.current.style.transform = `translate(${Math.sin(p * 7) * 18}vw,${p * 70}vh) rotate(${y * 0.08}deg) scale(${1 + Math.sin(p * 9) * 0.25})`
    b2.current.style.transform = `translate(${Math.cos(p * 6) * -22}vw,${-p * 60}vh) rotate(${-y * 0.06}deg) scale(${1.1 + Math.cos(p * 8) * 0.3})`
    b3.current.style.transform = `translate(${Math.sin(p * 5) * 30}vw,${-p * 40}vh) rotate(${y * 0.05}deg) scale(${1 + Math.sin(p * 6) * 0.3})`
    dots.current.style.transform = `translateY(${-(y * 0.25) % 34}px) translateX(${(y * 0.1) % 34}px)`
  })

  useEffect(() => {
    const move = (e) => {
      glow.current.style.left = e.clientX + 'px'
      glow.current.style.top = e.clientY + 'px'
    }
    addEventListener('mousemove', move)
    return () => removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div id="bg" data-s={stage}>
        <div className="dots" ref={dots} />
        <div className="blob bl1" ref={b1} />
        <div className="blob bl2" ref={b2} />
        <div className="blob bl3" ref={b3} />
      </div>
      <div className="glow" ref={glow} />
      <div id="pg" ref={pg} />
    </>
  )
}
