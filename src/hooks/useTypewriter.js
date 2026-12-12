import { useEffect, useState } from 'react'

export default function useTypewriter(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    let ri = 0, ci = 0, del = false, t
    const type = () => {
      const w = words[ri]
      setText(w.slice(0, ci))
      if (!del && ci++ === w.length) {
        del = true
        t = setTimeout(type, 1400)
        return
      }
      if (del && --ci < 0) {
        del = false
        ci = 0
        ri = (ri + 1) % words.length
      }
      t = setTimeout(type, del ? 40 : 80)
    }
    type()
    return () => clearTimeout(t)
  }, [words])
  return text
}
