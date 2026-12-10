import { useEffect, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, projects, type Figure, type Links, type Section } from '../data/projects'
import Text from '../components/Text'
import NotFound from './NotFound'

const external = { target: '_blank', rel: 'noreferrer' }

function hasContent(s?: Section) {
  return !!s && !!(s.text?.length || s.bullets?.length || s.figures?.length)
}

function Figures({ items }: { items: Figure[] }) {
  return (
    <div className="figures">
      {items.map((f) => (
        <figure key={f.src}>
          <a href={f.src} {...external}>
            <img src={f.src} alt={f.caption ?? ''} loading="lazy" />
          </a>
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function Block({ id, title, section, children }: { id: string; title: string; section?: Section; children?: ReactNode }) {
  if (!hasContent(section) && !children) return null
  return (
    <section className="block" id={id}>
      <h2>{title}</h2>
      <div className="block-body">
        {section?.text?.map((t) => <p key={t}><Text>{t}</Text></p>)}
        {!!section?.bullets?.length && (
          <ul>{section.bullets.map((b) => <li key={b}><Text>{b}</Text></li>)}</ul>
        )}
        {children}
        {!!section?.figures?.length && <Figures items={section.figures} />}
      </div>
    </section>
  )
}

/** Every link a project has, in a fixed order, with labels. */
function linkList(links: Links = {}) {
  const out: { label: string; href: string; primary?: boolean }[] = []
  if (links.github) out.push({ label: 'GitHub', href: links.github, primary: true })
  if (links.report) out.push({ label: links.report.endsWith('paper.pdf') ? 'Paper (PDF)' : 'Full Report (PDF)', href: links.report })
  if (links.paper) out.push({ label: 'Paper (arXiv)', href: links.paper })
  if (links.demo) out.push({ label: 'Demo', href: links.demo, primary: !links.github })
  for (const e of links.extra ?? []) out.push(e)
  return out
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  useEffect(() => {
    if (project) document.title = `${project.title} · Urja Kohli`
  }, [project])

  if (!project) return <NotFound />

  const i = projects.indexOf(project)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const links = linkList(project.links)
  const { videos = [], images = [], results = [] } = project
  const facts = [
    ['Role', project.role],
    ['Team', project.team],
    ['Timeline', project.timeline],
  ].filter((f): f is [string, string] => !!f[1])

  return (
    <article className="wrap project">
      {/* 1. Hero */}
      <header className="hero">
        <Link to="/#projects" className="back">← All projects</Link>
        {project.kind && <p className="eyebrow">{project.kind}</p>}
        <h1>{project.title}</h1>
        <p className="lead">{project.tagline}</p>
        {!!project.tags?.length && (
          <ul className="tags">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        )}
        {links.length > 0 && (
          <div className="btns">
            {links.map((l) => (
              <a key={l.href} className={`btn ${l.primary ? 'solid' : 'ghost'}`} href={l.href} {...external}>{l.label}</a>
            ))}
          </div>
        )}
        {project.coverImage && (
          <div className="hero-media">
            <img src={project.coverImage} alt="" />
          </div>
        )}
      </header>

      {/* 2. Overview */}
      <Block id="overview" title="Overview" section={project.overview} />

      {/* 3. Role, team, timeline */}
      {facts.length > 0 && (
        <section className="block" id="team">
          <h2>Role &amp; Team</h2>
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd><Text>{v}</Text></dd></div>
            ))}
          </dl>
        </section>
      )}

      {/* 4. Design & Approach */}
      <Block id="approach" title="Design & Approach" section={project.approach} />

      {/* 5. Build / Implementation */}
      <Block id="implementation" title="Build & Implementation" section={project.implementation} />

      {/* 6. Media */}
      {(videos.length > 0 || images.length > 0) && (
        <section className="block" id="media">
          <h2>Media</h2>
          <div className="block-body">
            {videos.length > 0 && (
              <div className={`videos ${videos.length === 1 ? 'single' : ''}`}>
                {videos.map((v) => (
                  <figure key={v.src}>
                    <video controls preload="metadata" playsInline poster={v.poster}>
                      <source src={v.src} type="video/mp4" />
                    </video>
                    {v.caption && <figcaption>{v.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
            {images.length > 0 && <Figures items={images} />}
          </div>
        </section>
      )}

      {/* 7. Results */}
      {results.length > 0 && (
        <section className="block" id="results">
          <h2>Results</h2>
          <div className="block-body">
            <ul className="results">{results.map((r) => <li key={r}><Text>{r}</Text></li>)}</ul>
          </div>
        </section>
      )}

      {/* 8. Challenges & Learnings */}
      {(hasContent(project.challenges) || hasContent(project.learnings)) && (
        <section className="block" id="challenges">
          <h2>Challenges &amp; Learnings</h2>
          <div className="block-body two-col">
            {hasContent(project.challenges) && (
              <div>
                <h3>Challenges</h3>
                {project.challenges!.text?.map((t) => <p key={t}><Text>{t}</Text></p>)}
                {!!project.challenges!.bullets?.length && (
                  <ul>{project.challenges!.bullets.map((b) => <li key={b}><Text>{b}</Text></li>)}</ul>
                )}
              </div>
            )}
            {hasContent(project.learnings) && (
              <div>
                <h3>Learnings &amp; next steps</h3>
                {project.learnings!.text?.map((t) => <p key={t}><Text>{t}</Text></p>)}
                {!!project.learnings!.bullets?.length && (
                  <ul>{project.learnings!.bullets.map((b) => <li key={b}><Text>{b}</Text></li>)}</ul>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. Links */}
      {links.length > 0 && (
        <section className="block" id="links">
          <h2>Links</h2>
          <ul className="link-list">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} {...external}>{l.label} ↗</a></li>
            ))}
          </ul>
        </section>
      )}

      {/* 10. Footer nav */}
      {projects.length > 1 && (
        <nav className="project-nav" aria-label="More projects">
          <Link to={`/projects/${prev.slug}`} className="prev">
            <span>← Previous</span>
            <strong>{prev.title}</strong>
          </Link>
          <Link to="/#projects" className="all">All projects</Link>
          <Link to={`/projects/${next.slug}`} className="next">
            <span>Next →</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>
      )}
    </article>
  )
}
