import { Fragment } from 'react'
import { marquee } from '../data'

export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="mq">
      <div>
        <span>★</span>
        {items.map((t, i) => (
          <Fragment key={i}>
            {t}
            <span>★</span>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
