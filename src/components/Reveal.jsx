import useInView from '../hooks/useInView'

/* Scroll karne par fade/slide-in animation.
   dir: 'l' (left se) | 'r' (right se) | undefined (neeche se)
   delay: 1 | 2 | 3                                              */
export default function Reveal({ as: Tag = 'div', dir, delay, className = '', children, ...rest }) {
  const [ref, seen] = useInView(0.2)
  const cls = ['rv', dir, delay && `d${delay}`, seen && 'in', className].filter(Boolean).join(' ')
  return (
    <Tag ref={ref} className={cls} {...rest}>
      {children}
    </Tag>
  )
}
