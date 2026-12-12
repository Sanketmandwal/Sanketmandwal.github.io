import { useState } from 'react'
import { ArrowUpRight, BookOpen, Boxes, Braces, Check, ChevronRight, CodeXml, Coffee, Cpu, Database, GitBranch, KeyRound, Layers, Network, Route, Search, Send, Server, Sparkles, Star, Table2, Terminal, Workflow } from 'lucide-react'
import reactLogo from '../../assets/react.svg'
import viteLogo from '../../assets/vite.svg'
import { skills, skillCategories } from '../../data/skills'
import { projects } from '../../data/projects'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import PokemonCompanion from '../pokemon/PokemonCompanion'
import './developer-move-set.css'

const symbols = { code: CodeXml, braces: Braces, coffee: Coffee, terminal: Terminal, query: Database, layers: Layers, server: Server,
  route: Route, network: Network, key: KeyRound, workflow: Workflow, search: Search, database: Database, table: Table2,
  boxes: Boxes, cpu: Cpu, check: Check, branch: GitBranch, book: BookOpen, send: Send, spark: Sparkles }
const categories = Object.keys(skillCategories).filter(category => skills.some(skill => skill.category === category))

function SkillIcon({ skill }) {
  if (skill.icon === 'react' || skill.icon === 'vite') return <img alt="" src={skill.icon === 'react' ? reactLogo : viteLogo} />
  const Icon = symbols[skill.icon] ?? CodeXml
  return <Icon aria-hidden="true" />
}

function SkillTile({ skill, selected, select }) {
  return <button className="move-tile" type="button" style={{ '--move-accent': skill.accentColor }}
    aria-pressed={selected} aria-controls="move-detail" onClick={() => select(skill)}>
    <span className="move-symbol"><SkillIcon skill={skill} /></span>
    <span><strong>{skill.name}</strong><small>{skill.favouriteLanguage ? 'Favourite Language' : skill.category}</small></span>
    {skill.favouriteLanguage ? <Star className="move-arrow" size={13} /> : <ChevronRight className="move-arrow" size={14} />}
  </button>
}

export default function DeveloperMoveSet({ onProjectLink }) {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(() => {
    const id = new URLSearchParams(location.search).get('skill')
    return skills.find(skill => skill.id === id) ?? skills[0]
  })
  const eligible = skills.filter(skill => category === 'All' || skill.category === category)
  const established = eligible.filter(skill => skill.category !== 'Learning')
  const training = eligible.filter(skill => skill.category === 'Learning')
  const current = eligible.includes(selected) ? selected : eligible[0]
  const group = current && skillCategories[current.category]
  const tile = skill => <SkillTile key={skill.id} skill={skill} selected={current === skill} select={setSelected} />

  return <section id="skills" tabIndex={-1} className="move-set" aria-labelledby="skills-heading"><Container>
    <p className="profile-eyebrow">03 / TECHNICAL ABILITIES</p>
    <SectionHeading id="skills-heading" description="The technologies, tools, and abilities behind my developer adventure.">Developer Move Set</SectionHeading>
    <div className="move-header"><div className="move-filters" role="group" aria-label="Filter skills by category">
      {['All', ...categories].map(name => <button type="button" key={name} aria-pressed={category === name}
        onClick={() => setCategory(name)}>{name}</button>)}
    </div></div>
    <div className="move-columns">
      <div className="move-library">
        {established.length > 0 && <><h3>{category === 'All' ? 'Skill library' : skillCategories[category].name}</h3>
          <div key={category} className="move-grid" role="group" aria-label="Technical skills">{established.map(tile)}</div></>}
        {training.length > 0 && <div className="move-training"><h3>Moves in Training</h3><p>There's always another ability to master.</p>{training.map(tile)}</div>}
        {!eligible.length && <p>No skills in this category.</p>}
      </div>
      {current && <article id="move-detail" className="move-detail" aria-label="Selected skill" style={{ '--move-accent': current.accentColor }}>
        <div key={current.id} className="move-readout">
          <p className="move-label">{group.move}</p><div className="move-detail-title"><span className="move-symbol"><SkillIcon skill={current} /></span><h3>{current.name}</h3></div>
          <p className="move-category">{group.name}</p>
          {current.favouriteLanguage && <span className="move-fav"><Star size={13} />Favourite Language</span>}
          <p className="move-description">{current.description}</p>
          <h4>Related concepts</h4><ul className="move-concepts">{current.relatedConcepts.map(concept => <li key={concept}>{concept}</li>)}</ul>
          {current.relatedProjectIds.length > 0 && <><h4>Projects</h4><div className="move-projects">{projects.filter(p => current.relatedProjectIds.includes(p.id)).map(project =>
            <a href={`?project=${project.id}#projects`} key={project.id} onClick={e => onProjectLink(e, project.id)}>{project.name}<ArrowUpRight size={14} /></a>)}</div></>}
          <p className="move-status"><span />{current.learningStatus}</p>
        </div>
        <div className="move-companion"><span>Skill partner</span>
          <PokemonCompanion key={current.id} id={current.id} sprite={current.partner} message={current.partner.message} />
        </div>
      </article>}
    </div>
    <span className="sr-only" role="status">{current && `Selected ${current.name}. ${current.learningStatus}. ${current.description}`}</span>
  </Container></section>
}
