import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const { slug, title, tagline, coverImage, tags = [], timeline } = project
  return (
    <Link to={`/projects/${slug}`} className="card">
      <div className="card-cover">
        {coverImage ? (
          <img src={coverImage} alt="" loading="lazy" />
        ) : (
          <div className="cover-fallback" aria-hidden="true">{title.charAt(0)}</div>
        )}
      </div>
      <div className="card-body">
        <h3>{title}</h3>
        {timeline && <p className="card-meta">{timeline}</p>}
        <p className="card-tagline">{tagline}</p>
        {tags.length > 0 && (
          <ul className="tags">
            {tags.slice(0, 4).map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
      </div>
    </Link>
  )
}
