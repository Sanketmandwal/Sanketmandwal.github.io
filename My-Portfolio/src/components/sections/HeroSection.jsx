import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import ResumeLink from '../ui/ResumeLink'
import PokemonCompanion from '../pokemon/PokemonCompanion'
import { StarField } from '../intro/StageArt'

function SocialIcon({ name }) {
  if (name === 'Email') return <Mail size={18} />
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {name === 'GitHub' && <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.73.79 1.16 1.79 1.16 3.02 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />}
    {name === 'LinkedIn' && <><rect x="2" y="2" width="20" height="20" rx="2" /><path fill="#101925" d="M5 9h3v10H5zm1.5-4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zM10 9h3v1.3c1.8-2.5 6-1.9 6 2.6V19h-3v-5.5c0-2.6-3-2.6-3 0V19h-3z" /></>}
    {name === 'LeetCode' && <path d="m15 2-9 9q-4 3 0 7l3 3q3 2 6 0l2-2M8 9l2-2q3-2 6 1l2 2m-7 5h10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />}
  </svg>
}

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
