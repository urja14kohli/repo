import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link to="/" className="brand">{profile.name}</Link>
        <nav>
          <Link to="/#projects">Projects</Link>
        </nav>
      </div>
    </header>
  )
}
