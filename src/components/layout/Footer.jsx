import { ArrowUp, RotateCcw } from 'lucide-react'
import { profile } from '../../data/profile'
import Container from './Container'
import SocialIcon from '../ui/SocialIcon'
import './footer.css'

export default function Footer({ replay, restore }) {
  return <footer className="folio-footer"><Container>
    <div className="footer-row">
      <div>
        <a className="folio-brand" href="#home"><i aria-hidden="true" />PokéFolio</a>
        <p>Designed and developed by {profile.name}.</p>
      </div>
      <nav aria-label="Professional links">
        {Object.entries(profile.links).filter(([, href]) => href).map(([name, href]) =>
          <a key={name} aria-label={name} title={name} href={href} target={name === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">
            <SocialIcon name={name} />
          </a>)}
      </nav>
    </div>
    <div className="footer-row">
      <div><strong>Until the next adventure...</strong><p>{profile.about.philosophy}</p></div>
      <div className="footer-actions">
        {restore}
        <button onClick={replay}><RotateCcw size={15} />Replay Intro</button>
        <a href="#home">Back to Top<ArrowUp size={15} /></a>
      </div>
    </div>
    <div className="footer-row footer-legal">
      <span>© {new Date().getFullYear()} <a href="https://smcodes.me/">smcodes.me</a></span>
      <p>Unofficial Pokémon-inspired fan portfolio. Unaffiliated with Nintendo, Game Freak or The Pokémon Company.</p>
    </div>
  </Container></footer>
}
