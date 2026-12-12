import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Minus, Radio, Send, Trash2, X } from 'lucide-react'
import rotom from '../../assets/PokemonSprites/rotom-dex.webp'
import { entryRoutes, resolveAction } from '../../../shared/rotomActions'
import { projects } from '../../data/projects'
import { skills } from '../../data/skills'
import { education } from '../../data/education'
import { achievements } from '../../data/achievements'
import { profile } from '../../data/profile'
import { suggestedQuestions } from '../../data/rotomConfig'
import useRotomChat from '../../hooks/useRotomChat'
import RotomCompanion from './RotomCompanion'
import './rotom.css'

function Avatar({ state }) {
  return <span className="rotom-avatar" data-state={state} aria-hidden="true"><img src={rotom} alt="" /></span>
}

const records = { projects, skills, education, achievements }
const prefsKey = 'pokefolio:rotom-preferences'
function readPreferences() {
  try {
    const prefs = JSON.parse(localStorage.getItem(prefsKey))
    return { paused: prefs?.paused === true, hidden: prefs?.hidden === true }
  } catch { return { paused: false, hidden: false } }
}

function ChatMessage({ item, navigate }) {
  return <div className="rotom-message" data-role={item.role}>
    <strong>{item.role === 'user' ? 'You' : 'Rotom'}</strong>
    <p>{item.message}</p>
    {item.source && <small>{item.source}</small>}
    {item.suggestedActions?.map(raw => {
      const action = resolveAction(raw.type, raw.targetId, records)
      if (!action) return null
      const { type, targetId, label } = action
      if (type === 'view_resume') return <a key={type} href={profile.resume} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={14} /></a>
      const route = entryRoutes[type]
      const href = route ? `?${route.param}=${encodeURIComponent(targetId)}#${route.section}` : '#' + targetId
      return <a key={type + targetId} href={href} onClick={e => navigate(e, action)}>{label}<ArrowUpRight size={14} /></a>
    })}
  </div>
}

export default function RotomAssistant({ openEntry, renderFooter }) {
  const { messages, submit, clear } = useRotomChat()
  const [view, setView] = useState('closed')
  const [showTopics, setTopics] = useState(true)
  const [draft, setDraft] = useState('')
  const [preferences, setPreferences] = useState(readPreferences)
  const restore = useRef(null)
  const returnFocus = useRef(false)
  const dialog = useRef(null)
  const launcher = useRef(null)
  const transcript = useRef(null)
  const input = useRef(null)
  const open = view === 'open'
  const last = messages.at(-1)
  const state = last.id ? 'responding' : 'idle'
  function prefer(change) {
    const next = { ...preferences, ...change }
    setPreferences(next)
    try { localStorage.setItem(prefsKey, JSON.stringify(next)) } catch { /* In-memory preferences still apply. */ }
  }
  useLayoutEffect(() => {
    if (!open && returnFocus.current) {
      returnFocus.current = false
      const target = preferences.hidden ? restore.current : launcher.current
      let frame
      const previous = document.activeElement
      function focusWhenVisible() {
        if (!target?.isConnected || document.activeElement !== previous) return
        if (getComputedStyle(target).visibility === 'visible') target.focus({ preventScroll: true })
        else frame = requestAnimationFrame(focusWhenVisible)
      }
      frame = requestAnimationFrame(focusWhenVisible)
      return () => cancelAnimationFrame(frame)
    }
  }, [open, preferences.hidden])

  useLayoutEffect(() => {
    if (!open) return
    const panel = dialog.current
    panel.showModal()
    const viewport = window.visualViewport
    function fit() {
      panel.style.setProperty('--rotom-vh', (viewport?.height ?? innerHeight) + 'px')
      panel.style.setProperty('--rotom-top', (viewport?.offsetTop ?? 0) + 'px')
    }
    fit()
    viewport?.addEventListener('resize', fit)
    viewport?.addEventListener('scroll', fit)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      viewport?.removeEventListener('resize', fit)
      viewport?.removeEventListener('scroll', fit)
      document.body.style.overflow = previous
      panel.close()
    }
  }, [open])

  useEffect(() => {
    if (open) transcript.current.scrollTop = messages.length === 1 ? 0 : transcript.current.scrollHeight
  }, [open, messages, showTopics])

  function hide(next) {
    returnFocus.current = true
    dialog.current.close()
    setView(next)
  }
  function send(text) {
    if (!text.trim()) return
    setTopics(false)
    setDraft('')
    submit(text)
    input.current.focus({ preventScroll: true })
  }
  function navigate(event, action) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    hide('minimized')
    returnFocus.current = false
    const route = entryRoutes[action.type]
    if (route) openEntry[action.type](event, action.targetId)
    const section = route?.section ?? action.targetId
    requestAnimationFrame(() => document.getElementById(section)?.focus({ preventScroll: true }))
  }
  function restoreRotom() {
    returnFocus.current = true
    prefer({ hidden: false })
  }
  return <>
    {renderFooter(preferences.hidden && <button onClick={restoreRotom}><Radio size={15} />Restore Rotom</button>)}
    {preferences.hidden ? <button type="button" ref={restore} className="rotom-restore"
      onClick={restoreRotom}>Restore Rotom</button>
      : <RotomCompanion launcher={launcher} open={open} paused={preferences.paused}
        minimized={view === 'minimized'} onAsk={() => setView('open')} />}
    <dialog id="rotom-panel" ref={dialog} className="rotom-panel" aria-labelledby="rotom-title" aria-describedby="guide-description"
      onCancel={e => { e.preventDefault(); hide('minimized') }}>
      <header className="rotom-head"><Avatar state={state} key={last.id} /><div><h2 id="rotom-title">Rotom Dex</h2><p id="guide-description">Your interactive adventure guide</p></div>
        <button type="button" aria-label="Minimize chat" onClick={() => hide('minimized')}><Minus size={18} /></button>
        <button type="button" aria-label="Close chat" onClick={() => hide('closed')}><X size={18} /></button>
      </header>
      <div className="rotom-toolbar">
        <button type="button" aria-expanded={showTopics} aria-controls={showTopics ? "rotom-topics" : undefined} onClick={() => setTopics(!showTopics)}><Radio size={14} />Quick actions</button>
        <button type="button" onClick={() => { clear(); setTopics(true); setDraft(''); input.current.focus() }} disabled={messages.length === 1 && !draft}><Trash2 size={13} />Clear chat</button>
      </div>
      <div className="rotom-scroll" ref={transcript}>
        <div role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions">
          {messages.map(item => <ChatMessage key={item.id} item={item} navigate={navigate} />)}
        </div>
        {showTopics && <div id="rotom-topics" className="rotom-prompts" role="group" aria-label="Suggested questions">{suggestedQuestions.map(q =>
          <button type="button" key={q} onClick={() => send(q)}>{q}<ArrowUpRight size={13} /></button>)}</div>}
      </div>
      <form className="rotom-compose" onSubmit={e => { e.preventDefault(); send(draft) }}>
        <input ref={input} aria-label="Message Rotom" placeholder="Search projects, skills, badges..." value={draft} maxLength={1200} onChange={e => setDraft(e.target.value)} />
        <button type="submit" aria-label="Send message" disabled={!draft.trim()}><Send size={17} /></button>
      </form>
      <div className="rotom-preferences" role="group" aria-label="Companion preferences">
        <button type="button" onClick={() => prefer({ paused: !preferences.paused })}>{preferences.paused ? 'Resume wandering' : 'Pause wandering'}</button>
        <button type="button" onClick={() => { hide('closed'); prefer({ hidden: true }) }}>Hide Rotom</button>
      </div>
    </dialog>
  </>
}
