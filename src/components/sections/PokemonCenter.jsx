import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import Container from '../layout/Container'
import SectionHeading from '../ui/SectionHeading'
import SocialIcon from '../ui/SocialIcon'
import PokemonCompanion from '../pokemon/PokemonCompanion'
import { profile } from '../../data/profile'
import src from '../../assets/PokemonSprites/gardevoir-mega.webp'
import still from '../../assets/skill-stills/gardevoir.png'
import './pokemon-center.css'

const gardevoir = { name: 'Mega Gardevoir', src, still }

function EmailChannel({ href }) {
  const [status, setStatus] = useState('')
  const email = href.replace(/^mailto:/, '')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Select the email address to copy it manually.')
    }
  }
  return <div className="center-email">
    <a href={href}><Mail size={21} /><span>Email<span>{email}</span></span></a>
    <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copy} onBlur={() => setStatus('')}>
      {status === 'Copied' ? <Check size={18} /> : <Copy size={18} />}
    </button>
    <small role="status" data-success={status === 'Copied'}>{status}</small>
  </div>
}

export default function PokemonCenter() {
  const { Email, ...socials } = profile.links
  return <section id="contact" tabIndex={-1} aria-labelledby="center-heading"><Container>
    <p className="profile-eyebrow">06 / ESTABLISH CONNECTION</p>
    <SectionHeading id="center-heading" description="Every great adventure begins with a connection.">Pokémon Center</SectionHeading>
    <div className="center-terminal">
      <div className="center-channels">
        <p>Interested in collaborating, discussing technology, or building something together? I'd love to hear from you.</p>
        {Email && <EmailChannel href={Email} />}
        <div className="center-links">
          {Object.entries(socials).filter(([, url]) => url).map(([name, url]) =>
            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
              <SocialIcon name={name} />{name}<ArrowUpRight size={16} />
            </a>)}
          {profile.resume && <a href={profile.resume} download="Sanket-Mandwal.pdf">
            <Download size={18} />Download Resume
          </a>}
        </div>
      </div>
      <div className="center-scene">
        <span aria-hidden="true" className="center-lights" />
        <PokemonCompanion id="gardevoir" sprite={gardevoir} message="Thank you for visiting our world. We hope to see you again!" />
      </div>
    </div>
  </Container></section>
}
