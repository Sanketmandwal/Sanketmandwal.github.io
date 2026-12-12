import useNearViewport from '../../hooks/useNearViewport'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { AudioLines, ChevronRight, MessageSquare, Sparkles, X } from 'lucide-react'
import { pokemonTeam, typeColors } from '../../data/pokemonTeam'
import './pokemon-party.css'

function PartyCard({ member, slot, selected, activation, near, onSelect }) {
  const button = useRef(null)
  return <li><button type="button" className="party-card" data-ace={member.isSignaturePartner}
    style={{ '--type-accent': member.accentColor }} aria-pressed={selected} aria-controls="party-dialogue"
    ref={button} onKeyDown={e => { if (e.repeat && ['Enter', ' '].includes(e.key)) e.preventDefault() }}
    onClick={() => onSelect(member, button.current)}>
    <span className="party-slot"><span>{String(slot).padStart(2, '0')}</span>
      {member.isSignaturePartner && <span className="ace-label"><Sparkles size={11} /> ACE<span className="sr-only"> · Signature partner</span></span>}
    </span>
    <span className="party-stage">
      {member.isSignaturePartner && <span className="ace-aura" aria-hidden="true" />}
      {selected && <i key={activation} className="party-pulse" aria-hidden="true" />}
      {near && <picture><source media="(prefers-reduced-motion: reduce)" srcSet={member.stillSprite} />
        <img loading="lazy" src={member.sprite} alt={member.spriteDescription ?? ''} /></picture>}
    </span>
    <strong>{member.name}</strong>
    <span className="party-types">{member.types.map(type => <span key={type} style={{ '--badge': typeColors[type] }}>{type}</span>)}</span>
    <span className="party-role">{member.role}</span><ChevronRight className="party-arrow" size={14} aria-hidden="true" />
  </button></li>
}

function DialogueText({ text }) {
  const reduced = useReducedMotion()
  const [length, setLength] = useState(0)
  useEffect(() => {
    if (reduced) return
    let visible = 0
    const timer = setInterval(() => {
      if (document.hidden) return
      visible += 3
      setLength(visible)
      if (visible >= text.length) clearInterval(timer)
    }, 22)
    return () => clearInterval(timer)
  }, [text, reduced])
  return <p aria-hidden="true">{reduced ? text : text.slice(0, length)}</p>
}

export default function PokemonParty() {
  const [selection, setSelection] = useState({ member: null, activation: 0, aceCount: 0 })
  const [ref, near] = useNearViewport()
  const opener = useRef(null)
  const { member, activation, aceCount } = selection
  const secret = member?.isSignaturePartner && aceCount === 5
  const text = secret ? member.secretDialogue : member?.dialogue

  function select(next, button) {
    opener.current = button
    setSelection(previous => ({
      member: next, activation: previous.activation + 1,
      aceCount: previous.aceCount + Number(next.isSignaturePartner),
    }))
  }
  function dismiss() {
    setSelection(previous => ({ ...previous, member: null }))
    opener.current?.focus({ preventScroll: true })
  }
  return <section ref={ref} className="trainer-party" aria-labelledby="party-heading">
    <div className="party-heading"><div>
      <p className="profile-eyebrow">TRAINER PARTY</p><h3 id="party-heading" tabIndex={-1}>Meet My Pokémon Team</h3>
    </div><span className="party-count">PARTY: 06 / 06</span></div>
    <p className="party-intro">Every trainer has a team that reflects their journey. These six Pokémon represent the qualities that shape the way I build, learn, and evolve.</p>
    <ol className="party-grid">{pokemonTeam.map((entry, index) => <PartyCard near={near} key={entry.id}
      member={entry} slot={index + 1} selected={entry === member} activation={activation} onSelect={select} />)}</ol>
    <div id="party-dialogue" className="party-dialogue" data-secret={Boolean(secret)}>
      {member ? <><AudioLines size={21} aria-hidden="true" /><div><strong>{member.name}</strong>
        <span className="dialogue-role">{member.role}</span><DialogueText key={activation} text={text} /></div>
        <button type="button" aria-label="Dismiss party dialogue" onClick={dismiss}><X size={17} /></button></>
        : <><MessageSquare size={18} aria-hidden="true" /><p>Select a Pokémon to hear from your team.</p></>}
    </div>
    <span className="sr-only" role="status">{member && `${member.name}. ${member.role}. ${text}`}</span>
  </section>
}
