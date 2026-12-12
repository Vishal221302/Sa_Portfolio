import useInView from '../hooks/useInView'

export default function Bar({ level }) {
  const [ref, seen] = useInView(0.2)
  return (
    <div className="bar" ref={ref}>
      <i style={{ width: seen ? level + '%' : 0 }} />
    </div>
  )
}
