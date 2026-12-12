import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Search, Star } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import ProjectDetails from '../projects/ProjectDetails'
import { projects } from '../../data/projects'
import './project-pokedex.css'

const categories = [...new Set(projects.map(project => project.category))]
const initialId = () => new URLSearchParams(location.search).get('project') ?? projects[0]?.id

export default function ProjectPokedex() {
  const [selectedId, setSelectedId] = useState(initialId)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const reduced = useReducedMotion()
  const query = search.trim().toLowerCase()
  const matches = projects.filter(project => (!category || project.category === category) &&
    [project.name, project.category, ...project.technologies].some(value => value.toLowerCase().includes(query)))
  const current = matches.find(project => project.id === selectedId) ?? matches[0]
  const index = matches.indexOf(current)

  function select(project) {
    setSelectedId(project.id)
    const url = new URL(location.href)
    url.searchParams.set('project', project.id)
    history.replaceState(history.state, '', url)
  }
  function clear() { setSearch(''); setCategory('') }

  return <section id="projects" tabIndex={-1} className="project-dex" aria-labelledby="projects-heading"><Container>
    <p className="profile-eyebrow">02 / PROJECT DISCOVERY</p>
    <SectionHeading id="projects-heading" description="Discover the projects I've built throughout my developer adventure.">Project Pokédex</SectionHeading>
    <div className="dex-device">
      <div className="dex-rail" aria-hidden="true"><i className="dex-lens" key={current?.id} /><i /><i /><i /><span /></div>
      <div className="dex-body">
        <div className="dex-index">
          <h3>Project index</h3>
          <label className="dex-search"><Search size={16} aria-hidden="true" /><input type="search" aria-label="Search projects by name, category or technology"
            placeholder="Search projects" value={search} onChange={e => setSearch(e.target.value)} /></label>
          <label className="dex-category">Category<select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
          {(search || category) && <button className="dex-clear" onClick={clear}>Clear filters</button>}
          <p className="sr-only" role="status">{matches.length} matching projects. {current && `Selected ${current.name}.`}</p>
          <ul className="dex-list">{matches.map(project => <li key={project.id}><button aria-pressed={project === current}
            onClick={() => select(project)}><span>#{project.entryNumber}</span><strong>{project.name}</strong>
            <small>{project.category}</small>{project.featured && <Star size={14} aria-label="Featured" />}</button></li>)}</ul>
          <div className="dex-step"><button aria-label="Previous project" disabled={index <= 0} onClick={() => select(matches[index - 1])}><ChevronLeft size={18} /></button>
            <span>{matches.length ? index + 1 : 0} / {matches.length}</span><button aria-label="Next project" disabled={index < 0 || index === matches.length - 1}
              onClick={() => select(matches[index + 1])}><ChevronRight size={18} /></button></div>
        </div>
        {current ? <motion.article className="dex-entry" key={current.id} id={`project-${current.id}`}
          initial={reduced ? false : { opacity: .6 }} animate={{ opacity: 1 }} transition={{ duration: .18 }}>
          <ProjectDetails project={current} /></motion.article> : <div className="dex-empty"><Search aria-hidden="true" /><h3>No matching projects</h3><p>Try another name, category, or technology.</p><button onClick={clear}>Show all projects</button></div>}
      </div>
    </div>
  </Container></section>
}
