import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, projects, type Figure, type Links, type Section, type Table, type Video } from '../data/projects'
import NotFound from './NotFound'

const external = { target: '_blank', rel: 'noreferrer' }

function hasContent(s?: Section): boolean {
  return !!s && !!(s.text?.length || s.bullets?.length || s.figures?.length || s.videos?.length || s.table || s.parts?.length)
}

function Figures({ items }: { items: Figure[] }) {
  return (
    <div className={`figures ${items.length === 1 ? 'single' : ''}`}>
      {items.map((f) => (
        <figure key={f.src} className={f.wide ? 'wide' : undefined}>
          <a href={f.src} {...external}>
            <img src={f.src} alt={f.caption ?? ''} loading="lazy" />
          </a>
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function Videos({ items }: { items: Video[] }) {
  return (
    <div className={`videos ${items.length === 1 ? 'single' : ''}`}>
      {items.map((v) => (
        <figure key={v.src} className={v.portrait ? 'portrait' : undefined}>
          <video controls preload="metadata" playsInline poster={v.poster}>
            <source src={v.src} type="video/mp4" />
          </video>
          {v.caption && <figcaption>{v.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function DataTable({ table }: { table: Table }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
      {table.caption && <p className="table-caption">{table.caption}</p>}
    </div>
  )
}

function SectionBody({ section }: { section: Section }) {
  return (
    <>
      {section.text?.map((t) => <p key={t}>{t}</p>)}
      {!!section.bullets?.length && <ul>{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      {section.table && <DataTable table={section.table} />}
      {!!section.videos?.length && <Videos items={section.videos} />}
      {!!section.figures?.length && <Figures items={section.figures} />}
      {section.parts?.map((p) => (
        <div className="part" key={p.title}>
          <h3>{p.title}</h3>
          <SectionBody section={p} />
        </div>
      ))}
    </>
  )
}

function Block({ id, title, section }: { id: string; title: string; section?: Section }) {
  if (!section || !hasContent(section)) return null
  return (
    <section className="block" id={id}>
      <h2>{title}</h2>
      <div className="block-body"><SectionBody section={section} /></div>
    </section>
  )
}

/** Every link a project has, in a fixed order, with labels. */
function linkList(links: Links = {}) {
  const out: { label: string; href: string; primary?: boolean }[] = []
  if (links.github) out.push({ label: 'GitHub', href: links.github, primary: true })
  if (links.demo) out.push({ label: links.demoLabel ?? 'Demo', href: links.demo, primary: !links.github })
  if (links.paper) out.push({ label: 'Paper (arXiv)', href: links.paper })
  if (links.report) out.push({ label: links.reportLabel ?? 'Full Report (PDF)', href: links.report })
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
  const { videos = [], images = [], highlights = [] } = project

  return (
    <article className="wrap project">
      {/* 1. Hero */}
      <header className="hero">
        <Link to="/#projects" className="back">← All projects</Link>
        {project.timeline && <p className="meta">{project.timeline}</p>}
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
        {project.coverVideo ? (
          <div className="hero-media">
            <video src={project.coverVideo} poster={project.coverImage} autoPlay muted loop playsInline preload="auto" />
          </div>
        ) : project.coverImage ? (
          <div className="hero-media"><img src={project.coverImage} alt="" /></div>
        ) : null}
        {highlights.length > 0 && (
          <dl className="highlights">
            {highlights.map((h) => (
              <div key={h.label}><dt>{h.label}</dt><dd>{h.value}</dd></div>
            ))}
          </dl>
        )}
      </header>

      {/* 2–8. Content sections, same order on every page */}
      <Block id="overview" title="Overview" section={project.overview} />
      <Block id="approach" title="Design & Approach" section={project.approach} />
      <Block id="implementation" title="Build & Implementation" section={project.implementation} />
      <Block id="results" title="Results" section={project.results} />
      {(videos.length > 0 || images.length > 0) && (
        <section className="block" id="media">
          <h2>Gallery</h2>
          <div className="block-body">
            {videos.length > 0 && <Videos items={videos} />}
            {images.length > 0 && <Figures items={images} />}
          </div>
        </section>
      )}
      {project.more && (
        <aside className="more-note">
          <p>{project.more.text}</p>
          <a className="btn ghost" href={project.more.href} target="_blank" rel="noreferrer">{project.more.label} ↗</a>
        </aside>
      )}
      <Block id="challenges" title="Challenges & Limitations" section={project.challenges} />
      <Block id="learnings" title="Learnings & Next Steps" section={project.learnings} />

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
