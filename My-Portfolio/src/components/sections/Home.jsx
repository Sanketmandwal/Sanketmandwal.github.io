import { useLayoutEffect, useRef, useState } from 'react'
import { BookOpen, Compass, Flag, MapPin, GraduationCap, Crosshair } from 'lucide-react'
import Navbar from '../layout/Navbar'
import Container from '../layout/Container'
import HeroSection from './HeroSection'
import TrainerProfile from './TrainerProfile'
import ProjectPokedex from './ProjectPokedex'
import DeveloperMoveSet from './DeveloperMoveSet'
import GymBadges from './GymBadges'
import EvolutionJourney from './EvolutionJourney'
import RotomAssistant from '../rotom/RotomAssistant'
import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'

const status = [
  [BookOpen, 'Trainer class', profile.trainerClass], [MapPin, 'Region', profile.region],
  [GraduationCap, 'Graduation', profile.graduation], [Flag, 'Current quest', profile.quest],
]

export default function Home({ replay }) {
  const main = useRef(null)
  const [pokedexVisit, setPokedexVisit] = useState(0)
  const [skillVisit, setSkillVisit] = useState(0)
  const [badgeVisit, setBadgeVisit] = useState(0)
  function openRelatedEntry(event, id, param, anchor, resetView) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    // Preserve native fragment navigation while resetting the destination filters.
    const url = new URL(location.href)
    url.searchParams.set(param, id)
    history.replaceState(history.state, '', url)
    event.currentTarget.href = url.pathname + url.search + anchor
    resetView(visit => visit + 1)
  }
  const openRelatedProject = (event, id) => openRelatedEntry(event, id, 'project', '#projects', setPokedexVisit)
  const openRelatedSkill = (event, id) => openRelatedEntry(event, id, 'skill', '#skills', setSkillVisit)
  const openRelatedBadge = (event, id) => openRelatedEntry(event, id, 'badge', '#achievements', setBadgeVisit)
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    const focusTarget = target ?? main.current
    focusTarget.focus({ preventScroll: true })
  }, [])
  return <div className="portfolio">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar replay={replay} />
    <main ref={main} id="main" tabIndex={-1}>
      <HeroSection />
      <dl className="trainer-status" id="trainer-status" tabIndex={-1} aria-label="Trainer status">
        {status.map(([Icon, label, value]) => <div key={label}><Icon size={20} aria-hidden="true" /><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <TrainerProfile />
      <ProjectPokedex key={`projects-${pokedexVisit}`} />
      <DeveloperMoveSet key={`skills-${skillVisit}`} onProjectLink={openRelatedProject} />
      <GymBadges key={`badges-${badgeVisit}`} onProjectLink={openRelatedProject} onSkillLink={openRelatedSkill} />
      <EvolutionJourney onProjectLink={openRelatedProject} onSkillLink={openRelatedSkill} onBadgeLink={openRelatedBadge} />
      <Container className="atlas">
        <h2><Compass aria-hidden="true" /> Region guide</h2>
        <div className="atlas-list">{navigation.filter(item => item.destination && !item.available).map(({ id, destination }) =>
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-heading`}>
            <Crosshair size={16} aria-hidden="true" /><h3 id={`${id}-heading`}>{destination}</h3><span>Upcoming</span>
          </section>)}</div>
      </Container>
    </main>
    <RotomAssistant onProjectLink={openRelatedProject} />
  </div>
}
