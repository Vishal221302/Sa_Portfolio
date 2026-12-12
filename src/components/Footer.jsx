import { Socials } from './Contact'
import { profile, socials } from '../data'

export default function Footer() {
  return (
    <footer>
      <Socials list={socials.slice(0, 5)} style={{ justifyContent: 'center', marginBottom: 12 }} />
      {profile.footer}
    </footer>
  )
}
