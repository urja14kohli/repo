import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found' }, [])
  return (
    <div className="wrap not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lead">That page doesn’t exist, or the project has moved.</p>
      <Link className="btn solid" to="/">See all projects</Link>
    </div>
  )
}
