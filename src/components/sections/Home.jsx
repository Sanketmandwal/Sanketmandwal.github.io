import { useLayoutEffect, useRef, useState } from 'react'
import { BookOpen, Flag, MapPin, GraduationCap } from 'lucide-react'
import Navbar from '../layout/Navbar'
import Footer from '../layout/Footer'
import PokemonCenter from './PokemonCenter'
import HeroSection from './HeroSection'
import TrainerProfile from './TrainerProfile'
import ProjectPokedex from './ProjectPokedex'
import DeveloperMoveSet from './DeveloperMoveSet'
import GymBadges from './GymBadges'
import EvolutionJourney from './EvolutionJourney'
import RotomAssistant from '../rotom/RotomAssistant'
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
  const [educationVisit, setEducationVisit] = useState(0)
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
  const openEducation = (event, id) => openRelatedEntry(event, id, 'education', '#journey', setEducationVisit)
  useLayoutEffect(() => {
    const animated = document.querySelectorAll('.forest-hero, .trainer-party')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('offscreen', !entry.isIntersecting)
    })
    animated.forEach(node => observer.observe(node))
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    const focusTarget = target ?? main.current
    focusTarget.focus({ preventScroll: true })
    return () => observer.disconnect()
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
      <EvolutionJourney key={educationVisit} onProjectLink={openRelatedProject} onSkillLink={openRelatedSkill} onBadgeLink={openRelatedBadge} />
      <PokemonCenter />
    </main>
    <RotomAssistant renderFooter={restore => <Footer replay={replay} restore={restore} />} openEntry={{ open_project:openRelatedProject, open_skill:openRelatedSkill, open_achievement:openRelatedBadge, open_education_stage:openEducation }} />
  </div>
}
