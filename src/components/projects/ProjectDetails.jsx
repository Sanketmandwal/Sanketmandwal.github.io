import useNearViewport from '../../hooks/useNearViewport'
import { useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, Expand, FileImage, X } from 'lucide-react'
import Button from '../ui/Button'

function ProjectLinks({ project }) {
  return <div className="dex-links">{[[project.githubUrl, 'Source code'], [project.demoUrl, 'Live demo']].map(([url, label]) =>
    url && <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} ${label} (opens in a new tab)`}>{label}<ArrowUpRight size={15} /></a>
  )}</div>
}

function Gallery({ project }) {
  const [index, setIndex] = useState(0)
  const [gallery, near] = useNearViewport()
  const lightbox = useRef(null)
  const images = project.screenshots
  const current = images[index]
  if (!current) return <div className="dex-cover"><FileImage size={33} aria-hidden="true" />
    <strong>{project.name}</strong><span>{project.category} · Screenshot unavailable</span></div>
  return <div ref={gallery} className="dex-gallery">
    <div className="dex-screen">{near && <img src={current.src} alt={current.alt} loading="lazy" />}
      <button aria-label="Enlarge screenshot" onClick={() => lightbox.current.showModal()}><Expand size={17} /></button>
    </div>
    <div className="dex-gallery-controls">
      <button aria-label="Previous screenshot" disabled={index === 0} onClick={() => setIndex(index - 1)}><ChevronLeft size={16} /></button>
      <div className="dex-thumbs">{images.map((image, i) => <button key={image.src} onClick={() => setIndex(i)}
        aria-label={`Show ${image.label} screenshot`} aria-pressed={index === i}><img alt="" src={near ? image.src : undefined} loading="lazy" /></button>)}</div>
      <button aria-label="Next screenshot" disabled={index === images.length - 1} onClick={() => setIndex(index + 1)}><ChevronRight size={16} /></button>
    </div>
    <dialog ref={lightbox} className="dex-lightbox" aria-label={`${project.name} screenshot`}>
      <header><strong>{current.label}</strong><button aria-label="Close screenshot" onClick={() => lightbox.current.close()}><X size={19} /></button></header>
      {near && <img src={current.src} alt={current.alt} loading="lazy" />}
    </dialog>
  </div>
}

function CaseStudy({ project, dialog }) {
  const sections = [
    ['Overview', project.fullDescription], ['Problem statement', project.problemStatement], ['Proposed solution', project.solution],
    ['Key features', project.features], ['Technology stack', project.technologies.join(' · ')], ['System architecture', project.architecture],
    ['Technical decisions', project.technicalDecisions], ['Development challenges', project.challenges], ['Lessons learned', project.learnings],
  ]
  return <dialog ref={dialog} className="dex-case" id={`case-${project.id}`} aria-labelledby="case-title">
    <header><div><span className="dex-label">Case study / {project.entryNumber}</span><h3 id="case-title">{project.name}</h3></div>
      <button aria-label="Close case study" onClick={() => dialog.current.close()}><X size={19} /></button></header>
    {sections.map(([title, value]) => value?.length > 0 && <section key={title}><h4>{title}</h4>
      {Array.isArray(value) ? <ul>{value.map(item => <li key={item}>{item}</li>)}</ul> : <p>{value}</p>}</section>)}
    <ProjectLinks project={project} />
  </dialog>
}

export default function ProjectDetails({ project }) {
  const dialog = useRef(null)
  return <>
    <Gallery project={project} />
    <div className="dex-copy"><p className="dex-label">Entry {project.entryNumber} / {project.category}</p>
      <h3>{project.name}</h3><p className="dex-tagline">{project.tagline}</p><p>{project.shortDescription}</p>
      <ul className="dex-tags" aria-label="Technology stack">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
      {project.features.length > 0 && <><h4>Key features</h4><ul className="dex-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></>}
      <div className="dex-actions"><Button id={`open-case-${project.id}`} aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>View Case Study <ArrowDownRight size={16} /></Button>
        <ProjectLinks project={project} /></div>
    </div><CaseStudy project={project} dialog={dialog} />
  </>
}
