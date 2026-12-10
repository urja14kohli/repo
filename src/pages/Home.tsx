import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import Icon from '../components/Icon'

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    document.title = `${profile.name} · Projects`
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <div className="wrap">
      <section className="intro">
        <h1>{profile.name}</h1>
        <p className="lead">{profile.intro}</p>
        <div className="pills">
          {profile.links.map((l) => (
            <a key={l.href} className="pill" href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <Icon name={l.icon} />
              {l.label}
            </a>
          ))}
        </div>
      </section>

      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>
    </div>
  )
}
