import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Flag, MapPin } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import { education } from '../../data/education'
import { journey } from '../../data/journey'
import './evolution-journey.css'

const anchors = { project: 'projects', badge: 'achievements', skill: 'skills' }
const currentStage = education.find(item => item.status === 'Pursuing')
const formatDate = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function AcademicEvolution() {
  const [selected, setSelected] = useState(() => education.find(stage => stage.id === new URLSearchParams(location.search).get('education')) ?? currentStage)
  const route = useRef(null)
  const inView = useInView(route, { once: true, amount: 'some' })
  const reduced = useReducedMotion()
  return <>
    <h3 className="journey-subheading">Academic evolution</h3>
    <ol className="evo-route" ref={route} data-entered={inView}>
      {education.map((item, index) => <motion.li key={item.id}
        initial={reduced ? false : { y: 6 }} animate={{ y: inView ? 0 : 6 }}
        transition={{ delay: reduced ? 0 : index * .05, duration: reduced ? 0 : .25 }}>
        <button type="button" className="evo-card" data-current={item === currentStage}
          aria-pressed={selected === item} aria-controls="education-detail" onClick={() => setSelected(item)}>
          <span className="evo-top"><span>0{index + 1} / {item.stage}</span><span className="evo-state">{item === currentStage ? 'Current stage' : item.status}</span></span>
          <span className="evo-portrait"><picture><source media="(prefers-reduced-motion: reduce)" srcSet={item.still} />
            <img loading="lazy" src={item.sprite} alt={item.pokemon} /></picture><span>{item.pokemon}</span></span>
          <strong>{item.label}</strong><span className="evo-institution">{item.institution}</span>
          <span className="evo-score"><b>{item.result}</b><span>{item.resultLabel}</span></span>
        </button>
        {index < education.length - 1 && <span className="evo-arrow" aria-hidden="true"><ArrowRight size={15} /></span>}
      </motion.li>)}
    </ol>
    <div className="evo-detail" id="education-detail" aria-live="polite">
      <div><h4>{selected.qualification}</h4><p>{selected.description}</p>
        <p className="evo-location"><MapPin size={14} aria-hidden="true" />{selected.location}</p></div>
      <dl><div><dt>Institution</dt><dd>{selected.institution}</dd></div>
        {selected.parentInstitution && <div><dt>Parent institution</dt><dd>{selected.parentInstitution}</dd></div>}
        <div><dt>Status</dt><dd>{selected.status}</dd></div>
        {selected.startYear && <div><dt>Academic years</dt><dd>{selected.startYear}–{selected.expectedGraduation} (expected)</dd></div>}
        {selected.website && <div><dd><a href={selected.website} target="_blank" rel="noopener noreferrer">Institution website <ArrowUpRight size={14} /></a></dd></div>}
      </dl>
    </div>
    <p className="evo-next"><Flag size={15} aria-hidden="true" /> Next Milestone: Graduation {currentStage.expectedGraduation}</p>
  </>
}

export default function EvolutionJourney({ onProjectLink, onBadgeLink, onSkillLink }) {
  const open = { project: onProjectLink, badge: onBadgeLink, skill: onSkillLink }
  return <section id="journey" className="evolution-journey" tabIndex={-1} aria-labelledby="journey-heading"><Container>
    <p className="profile-eyebrow">05 / THE ROAD SO FAR</p>
    <SectionHeading id="journey-heading" description="Every evolution begins with a single step.">Evolution Journey</SectionHeading>
    <AcademicEvolution />
    <h3 className="journey-subheading">The Adventure Continues</h3>
    <ol className="adventure-log">{journey.map(item => <li key={item.id} data-status={item.status}>
      <div className="log-state">{item.status}{item.date && <time dateTime={item.date}>{item.date.length === 4 ? item.date : formatDate.format(new Date(item.date))}</time>}</div>
      <div><h4>{item.title}</h4><p>{item.description}</p></div>
      <div className="log-links">{item.links.map(link => <a key={link.type + link.id} href={`?${link.type}=${link.id}#${anchors[link.type]}`}
        onClick={e => open[link.type](e, link.id)}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}</div>
    </li>)}</ol>
  </Container></section>
}
