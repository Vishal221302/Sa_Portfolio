import useInView from '../hooks/useInView'

/* Glass card: reveal animation + 3D tilt on mouse hover */
export default function Card({ dir, delay, className = '', children, style }) {
  const [ref, seen] = useInView(0.2)
  const cls = ['card', 'rv', dir, delay && `d${delay}`, seen && 'in', className].filter(Boolean).join(' ')

  const onMove = (e) => {
    const c = ref.current
    const r = c.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    c.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-6px)`
  }
  const onLeave = () => {
    ref.current.style.transform = ''
  }

  return (
    <div ref={ref} className={cls} style={style} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  )
}
