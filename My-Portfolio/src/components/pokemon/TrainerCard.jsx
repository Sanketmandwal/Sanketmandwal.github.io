import { useState } from 'react'
import { ArrowUpRight, ContactRound, RotateCw } from 'lucide-react'
import { profile } from '../../data/profile'
import { sprites } from '../../data/intro'
import hilbert from '../../assets/PokemonSprites/hilbert.webp'
import hilbertStill from '../../assets/intro-stills/hilbert.png'

const avatars = [sprites.trainer, { name: 'Hilbert', src: hilbert, still: hilbertStill }, sprites.guide]
const { trainer, about } = profile

export default function TrainerCard() {
  const [avatar, setAvatar] = useState(avatars[0])
  const [flipped, setFlipped] = useState(false)
  return <article className="id-wallet" aria-label="Trainer identification card">
    <div className="id-binding"><ContactRound size={19} aria-hidden="true" /><strong>Trainer identification</strong><span>{trainer.id}</span></div>
    <div className="id-perspective">
      <div id="trainer-card-faces" className="id-faces" data-flipped={flipped}>
        <div className="id-face id-front" inert={flipped} aria-hidden={flipped}>
          <div className="id-identity">
            <div className="id-portrait">
              <picture key={avatar.name}>
                <source media="(prefers-reduced-motion: reduce)" srcSet={avatar.still} />
                <img src={avatar.src} alt={`${avatar.name} trainer avatar`} />
              </picture>
            </div>
            <div><h3>{profile.name}</h3><p>{trainer.role}</p><span>{profile.region}</span></div>
          </div>
          <fieldset className="avatar-options"><legend>Trainer avatar</legend>
            {avatars.map(option => <label key={option.name}>
              <input type="radio" name="trainer-avatar" value={option.name} checked={option === avatar} onChange={() => setAvatar(option)} />
              <span>{option.name}</span>
            </label>)}
          </fieldset>
          <dl className="id-academy"><div><dt>Academy</dt><dd>{trainer.academy}</dd></div><div><dt>Graduation</dt><dd>{profile.graduation}</dd></div></dl>
          <h4>Specialties</h4><ul className="id-specialties">{trainer.specialties.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="id-face id-back" inert={!flipped} aria-hidden={!flipped}>
          <span className="id-emblem" aria-hidden="true" />
          <h3>Developer interests</h3><p>{about.interests.join(' · ')}</p>
          <h4>Personal philosophy</h4><blockquote>{about.philosophy}</blockquote>
          <h4>Professional links</h4><div className="id-links">
            {Object.entries(profile.links).filter(([, url]) => url).map(([name, url]) =>
              <a key={name} href={url}>{name}<ArrowUpRight size={15} /></a>)}
            {profile.resume && <a href={profile.resume}>Résumé<ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </div>
    </div>
    <button className="id-flip" aria-controls="trainer-card-faces" onClick={() => setFlipped(!flipped)}>
      <RotateCw size={16} aria-hidden="true" />{flipped ? 'Flip to front' : 'Flip to back'}
    </button>
  </article>
}
