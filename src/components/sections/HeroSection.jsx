import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'
import ResumeLink from '../ui/ResumeLink'
import PokemonCompanion from '../pokemon/PokemonCompanion'
import { StarField } from '../intro/StageArt'

import SocialIcon from '../ui/SocialIcon'

export default function HeroSection() {
  return <section className="forest-hero" id="home" tabIndex={-1} aria-labelledby="trainer-name">
    <div className="forest-art" aria-hidden="true" /><StarField />
    <div className="hero-copy">
      <p className="trainer-eyebrow"><i aria-hidden="true" />Welcome, Fellow Trainer</p>
      <h1 id="trainer-name">{profile.name}</h1>
      <h2>Building. Learning. <em>Evolving.</em></h2>
      <p className="hero-description">{profile.description}</p>
      <div className="hero-actions"><a className="project-link" href="#projects">Explore Projects <ArrowUpRight size={18} /></a>
        <ResumeLink>View Resume</ResumeLink></div>
      <div className="social-links" aria-label="Trainer links">{Object.entries(profile.links).map(([name, url]) => {
        return url ? <a href={url} key={name} aria-label={name} title={name}><SocialIcon name={name} /></a>
          : <button disabled key={name} aria-label={`${name} unavailable`} title={`${name} unavailable`}><SocialIcon name={name} /></button>
      })}</div>
    </div>
    <div className="companion-ground">
      <PokemonCompanion id="rayquaza" message="Even the sky isn't the limit!" />
      <a href="#trainer-status" className="scroll-cue" aria-label="Scroll to trainer status"><ArrowDown size={16} /></a>
      <PokemonCompanion id="charizard" message="Ready for the next challenge!" />
    </div>
  </section>
}
