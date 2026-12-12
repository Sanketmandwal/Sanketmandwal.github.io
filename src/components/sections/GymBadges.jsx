import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Award } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import BadgeArtwork from '../achievements/BadgeArtwork'
import PokemonCompanion from '../pokemon/PokemonCompanion'
import { achievements } from '../../data/achievements'
import { projects } from '../../data/projects'
import { skills } from '../../data/skills'
import scizor from '../../assets/PokemonSprites/scizor-mega.gif'
import scizorStill from '../../assets/skill-stills/scizor-mega.png'
import './gym-badges.css'

const companion = { name: 'Mega Scizor', src: scizor, still: scizorStill }
const categories = [...new Set(achievements.map(a => a.category))]
const dateFormat = new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export default function GymBadges({ onProjectLink, onSkillLink }) {
  const [category, setCategory] = useState('All')
  const [id, setId] = useState(() => new URLSearchParams(location.search).get('badge') ?? achievements.find(a => a.featured)?.id)
  const reduced = useReducedMotion()
  const matches = achievements.filter(a => category === 'All' || a.category === category)
  const active = matches.find(a => a.id === id) ?? matches[0]
  function choose(next) {
    setId(next.id)
    const url = new URL(location.href)
    url.searchParams.set('badge', next.id)
    history.replaceState(history.state, '', url)
  }
  function filter(next) {
    setCategory(next)
    const first = achievements.find(a => next === 'All' || a.category === next)
    if (first && (!active || (next !== 'All' && active.category !== next))) choose(first)
  }
  return <section className="gym-section" id="achievements" tabIndex={-1} aria-labelledby="gym-heading"><Container>
    <div className="gym-heading"><div><p className="profile-eyebrow">04 / EARNED THROUGH THE JOURNEY</p>
      <SectionHeading id="gym-heading" description="Every badge tells a story of effort, growth, and perseverance.">Gym Badges</SectionHeading></div>
      <PokemonCompanion id="gym-scizor" sprite={companion} message="Every badge is earned, never given." />
    </div>
    <div className="gym-case">
      <header className="gym-rail"><Award size={20} aria-hidden="true" /><h3>Badge case</h3><span>{achievements.length} earned</span><i aria-hidden="true" /></header>
      <div className="gym-filters" role="group" aria-label="Filter achievements">{['All', ...categories].map(name =>
        <button key={name} aria-pressed={name === category} onClick={() => filter(name)}>{name}</button>)}</div>
      <ul className="gym-tray" aria-label="Earned badges">
        {matches.map(a => <li key={a.id}><button className="gym-token" style={{ '--enamel': a.accentColor }}
          aria-pressed={active?.id === a.id} aria-controls="gym-detail" onClick={() => choose(a)}>
          <span className="gym-number">{String(achievements.indexOf(a) + 1).padStart(2, '0')}</span>
          <BadgeArtwork achievement={a} /><strong>{a.badgeName}</strong></button></li>)}
      </ul>
      {active ? <motion.article id="gym-detail" className="gym-detail" key={active.id} style={{ '--enamel': active.accentColor }}
        initial={reduced ? false : { opacity: .8, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .2 }}>
        <div className="gym-medallion"><BadgeArtwork achievement={active} /><span>{active.badgeName}</span></div>
        <div className="gym-record"><p className="gym-kind">{active.category}</p><h4>{active.title}</h4>
          <p>{active.fullDescription}</p>
          <dl>{[['Status', active.status], ['Organization', active.organization], ['Institution', active.institution],
            ['CGPA', active.cgpa], ['Graduation year', active.graduationYear],
            active.date?.length === 4 ? ['Year', active.date] : ['Date', active.date && dateFormat.format(new Date(active.date))]].map(([label,value]) =>
            value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className="gym-links">
            {active.verificationUrl && <a href={active.verificationUrl} target="_blank" rel="noopener noreferrer">{active.verificationLabel ?? 'Verification'} <ArrowUpRight size={14} /></a>}
            {projects.filter(p => active.relatedProjectIds.includes(p.id)).map(p => <a key={p.id} href={`?project=${p.id}#projects`} onClick={e => onProjectLink(e,p.id)}>{p.name} <ArrowUpRight size={14} /></a>)}
            {skills.filter(s => active.relatedSkillIds.includes(s.id)).map(s => <a key={s.id} href={`?skill=${s.id}#skills`} onClick={e => onSkillLink(e,s.id)}>{s.name} <ArrowUpRight size={14} /></a>)}
          </div>
        </div>
      </motion.article> : <p className="gym-record">No achievements in this category.</p>}
      <span className="sr-only" role="status">{active && [...new Set([active.badgeName, active.title, active.status])].join('. ')}</span>
    </div>
  </Container></section>
}
