import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    const onResize = () => innerWidth > 820 && close()
    document.addEventListener('click', close)
    addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('click', close)
      removeEventListener('resize', onResize)
    }
  }, [])

  const toggleTheme = () => {
    const r = document.documentElement
    const dark = r.dataset.theme === 'dark' || (!r.dataset.theme && matchMedia('(prefers-color-scheme:dark)').matches)
    r.dataset.theme = dark ? 'light' : 'dark'
  }

  return (
    <nav>
      <span className="logo">
        {profile.name}
        <span>{profile.logoSuffix}</span>
      </span>
      <div id="links" className={open ? 'open' : ''} onClick={(e) => e.stopPropagation()}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
      <div className="act">
        <button id="theme" aria-label="Toggle theme" onClick={toggleTheme}>◐</button>
        <button
          id="menu"
          className={open ? 'open' : ''}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation()
            setOpen((o) => !o)
          }}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
