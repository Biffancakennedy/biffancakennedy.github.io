import { useRef, useState } from 'react'
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, ChartNoAxesCombined,
  Gamepad2, Network, ScanSearch, ShoppingBag, Workflow, X, ZoomIn,
} from 'lucide-react'
import { projectPath, projects, type ProjectImage } from '../data/projects'
import { SectionHeading } from './Site'

type Project = (typeof projects)[number]
const icons = {
  pipeline: Workflow, market: ChartNoAxesCombined, retention: Activity, segments: Network,
  shopping: ShoppingBag, brands: ScanSearch, games: Gamepad2, report: BarChart3,
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const Icon = icons[project.icon]
  return <article className={'project-card' + (featured ? ' project-featured' : '')}>
    <a href={projectPath(project.slug)} className={'project-cover cover-' + project.icon} tabIndex={-1} aria-hidden="true">
      {project.icon === 'pipeline' ?
        <div className="dashboard-cover"><img src="/projects/taxi-cover.webp" alt="" width={830} height={480} loading="lazy" /></div> :
        <div className="cover-label"><Icon size={28} strokeWidth={1.5} /><span>{project.title}</span></div>}
    </a>
    <div className="project-card-body">
      <p className="project-category">{project.category} <span aria-hidden="true">/</span> {project.type}</p>
      <h3><a href={projectPath(project.slug)}>{project.title}</a></h3>
      <p>{project.description}</p>
      <ul className="tags" aria-label="Tools and methods">{project.tools.slice(0, featured ? 6 : 3).map(tool => <li key={tool}>{tool}</li>)}</ul>
      <div className="project-actions">
        <a className="text-link" href={projectPath(project.slug)} aria-label={'View case study: ' + project.title}>View case study <ArrowRight size={16} /></a>
        {featured && project.repository && <a className="text-link" href={project.repository}>GitHub repository <ArrowUpRight size={15} /></a>}
        {featured && project.decks?.map(deck => <a className="text-link" key={deck.url} href={deck.url}>{deck.label} <ArrowUpRight size={15} /></a>)}
      </div>
    </div>
  </article>
}

export function Projects() {
  const filters = ['All projects', ...new Set(projects.map(project => project.category))]
  const [filter, setFilter] = useState(filters[0])
  const visible = filter === filters[0] ? projects : projects.filter(project => project.category === filter)
  return <section id="projects" className="section projects-section">
    <div className="wrap">
      <SectionHeading eyebrow="Portfolio" title="Selected projects" description="Case studies in data engineering, business intelligence, and customer analytics." />
      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <div className="project-grid">
        {visible.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index === 0 && project.icon === 'pipeline'} />)}
      </div>
    </div>
  </section>
}

function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState(images[0])
  return <>
    <div className="gallery">
      {images.map(image => <figure key={image.src}>
        <button type="button" onClick={event => {
          opener.current = event.currentTarget
          setSelected(image)
          dialog.current?.showModal()
        }} aria-label={'Enlarge: ' + image.caption}>
          <img loading="lazy" decoding="async" src={image.src} width={image.width} height={image.height} alt={image.alt} />
          <span className="zoom-icon" aria-hidden="true"><ZoomIn size={19} /></span>
        </button>
        <figcaption>{image.caption}</figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} aria-labelledby="image-caption" onClose={() => opener.current?.focus()}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="lightbox">
        <div className="lightbox-heading"><p id="image-caption">{selected.caption}</p>
          <button type="button" className="icon-button" autoFocus aria-label="Close image" onClick={() => dialog.current?.close()}><X size={22} /></button>
        </div>
        <img src={selected.src} width={selected.width} height={selected.height} alt={selected.alt} loading="lazy" />
      </div>
    </dialog>
  </>
}

export function ProjectDetail({ project }: { project: Project }) {
  const Icon = icons[project.icon]
  return <main id="main">
    <div className="detail-hero" id="home">
      <div className="wrap">
        <a href="/#projects" className="back-link"><ArrowLeft size={17} /> Back to projects</a>
        <div className="detail-hero-grid">
          <div><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p className="detail-deck">{project.description}</p></div>
          <Icon className="detail-icon" size={136} strokeWidth={0.55} aria-hidden="true" />
        </div>
      </div>
    </div>
    <div className="wrap detail-layout">
      <aside aria-label="Project details" className="project-meta">
        <dl><dt>Project type</dt><dd>{project.type}</dd><dt>Period</dt><dd>{project.date}</dd>
          <dt>Tools & methods</dt><dd><ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></dd>
        </dl>
        {project.images && <a className="text-link" href="#project-gallery">Project visuals <ArrowDown size={16} /></a>}
      </aside>
      <article className="case-content">
        {project.steps && <section>
          <h2>Pipeline architecture</h2>
          <ol className="pipeline">{project.steps.map(step => <li key={step}>{step}</li>)}</ol>
        </section>}
        {project.sections.map(section => <section key={section.title}>
          <h2>{section.title}</h2><p>{section.text}</p>
          {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>)}
        {project.images && <section id="project-gallery"><h2>Project visuals</h2><ProjectGallery images={project.images} /></section>}
        {project.decks && project.decks.length > 0 && <section><h2>Supporting resources</h2>
          <ul className="resource-links">{project.decks.map(deck => <li key={deck.url}><a className="text-link" href={deck.url}>{deck.label} <ArrowUpRight size={16} /></a></li>)}</ul>
        </section>}
        <a href="/#projects" className="text-link"><ArrowLeft size={16} /> Back to projects</a>
      </article>
    </div>
  </main>
}
