import { useEffect, useState } from 'react'
import useInView from '../hooks/useInView'

export default function Counter({ to, suffix = '' }) {
  const [ref, seen] = useInView(0.2)
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    let n = 0
    const st = Math.max(1, to / 60)
    const iv = setInterval(() => {
      n = Math.min(to, n + st)
      setV(Math.round(n))
      if (n >= to) clearInterval(iv)
    }, 25)
    return () => clearInterval(iv)
  }, [seen, to])
  return (
    <div className="num" ref={ref}>
      {v}
      {v > 0 ? suffix : ''}
    </div>
  )
}
