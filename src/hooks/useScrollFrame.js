import { useEffect, useRef } from 'react'

/* Scroll par (requestAnimationFrame ke saath) callback chalata hai */
export default function useScrollFrame(cb) {
  const saved = useRef(cb)
  saved.current = cb
  useEffect(() => {
    let tick = false
    const frame = () => {
      tick = false
      saved.current()
    }
    const onScroll = () => {
      if (!tick) {
        tick = true
        requestAnimationFrame(frame)
      }
    }
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    frame()
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])
}
