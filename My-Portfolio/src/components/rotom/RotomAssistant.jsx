import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Minus, Radio, RotateCcw, Send, Trash2, X } from 'lucide-react'
import rotom from '../../assets/PokemonSprites/rotom-dex.png'
import { profile } from '../../data/profile'
import { suggestedQuestions } from '../../data/rotomConfig'
import useRotomChat from '../../hooks/useRotomChat'
import RotomCompanion from './RotomCompanion'
import './rotom.css'

function Avatar({ state }) {
  return <span className="rotom-avatar" data-state={state} aria-hidden="true"><img src={rotom} alt="" /></span>
}

const destinations = new Set(['projects', 'skills', 'achievements', 'journey', 'party-heading'])
const prefsKey = 'pokefolio:rotom-preferences'
function readPreferences() {
  try {
    const prefs = JSON.parse(localStorage.getItem(prefsKey))
    return { paused: prefs?.paused === true, hidden: prefs?.hidden === true }
  } catch { return { paused: false, hidden: false } }
}

function ChatMessage({ item, retry, loading, navigate }) {
  return <div className="rotom-message" data-role={item.role}>
    <strong>{item.role === 'user' ? 'You' : 'Rotom'}</strong>
    <p>{item.message}</p>
    {item.sources?.length > 0 && <small>Source · {item.sources.join(', ')}</small>}
    {item.suggestedActions?.map(action => {
      if (action.resource === 'resume') return <a key={action.label} href={profile.resume} target="_blank" rel="noopener noreferrer">{action.label}<ArrowUpRight size={14} /></a>
      if (!destinations.has(action.section)) return null
      const href = action.projectId ? `?project=${encodeURIComponent(action.projectId)}#projects` : `#${action.section}`
      return <a key={action.label} href={href} onClick={e => navigate(e, action)}>{action.label}<ArrowUpRight size={14} /></a>
    })}
    {item.role === 'error' && <button type="button" disabled={loading} onClick={() => retry(item.question, item.id)}><RotateCcw size={14} />Retry</button>}
  </div>
}

export default function RotomAssistant({ onProjectLink }) {
  const { messages, loading, submit, clear } = useRotomChat()
  const [view, setView] = useState('closed')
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
  const state = loading ? 'thinking' : last.role === 'error' ? 'error' : last.id ? 'responding' : 'idle'
  function prefer(change) {
    const next = { ...preferences, ...change }
    setPreferences(next)
    try { localStorage.setItem(prefsKey, JSON.stringify(next)) } catch { /* In-memory preferences still apply. */ }
  }
  useLayoutEffect(() => {
    if (!open && returnFocus.current) {
      returnFocus.current = false
      const target = preferences.hidden ? restore.current : launcher.current
      const frame = requestAnimationFrame(() => target?.focus({ preventScroll: true }))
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
  }, [open, messages, loading])

  function hide(next) {
    returnFocus.current = true
    dialog.current.close()
    setView(next)
  }
  function send(text) {
    if (!text.trim() || loading) return
    setDraft('')
    submit(text)
    input.current.focus({ preventScroll: true })
  }
  function navigate(event, action) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    hide('minimized')
    returnFocus.current = false
    if (action.projectId) onProjectLink(event, action.projectId)
  }
  return <>
    {preferences.hidden ? <button type="button" ref={restore} className="rotom-restore"
      onClick={() => { returnFocus.current = true; prefer({ hidden: false }) }}>Restore Rotom</button>
      : <RotomCompanion launcher={launcher} open={open} paused={preferences.paused}
        minimized={view === 'minimized'} onAsk={() => setView('open')} />}
    <dialog id="rotom-panel" ref={dialog} className="rotom-panel" aria-labelledby="rotom-title" aria-describedby="rotom-mode"
      onCancel={e => { e.preventDefault(); hide('minimized') }}>
      <header className="rotom-head"><Avatar state={state} key={last.id} /><div><h2 id="rotom-title">Rotom AI</h2><p>Your digital adventure guide</p></div>
        <button type="button" aria-label="Minimize chat" onClick={() => hide('minimized')}><Minus size={18} /></button>
        <button type="button" aria-label="Close chat" onClick={() => hide('closed')}><X size={18} /></button>
      </header>
      <div className="rotom-mode"><Radio size={14} /><span id="rotom-mode">Preview · Preset replies</span><button type="button" onClick={() => { clear(); setDraft(''); input.current.focus() }} disabled={messages.length === 1 && !draft}><Trash2 size={13} />Clear chat</button></div>
      <div className="rotom-scroll" ref={transcript}>
        <div role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions">
          {messages.map(item => <ChatMessage key={item.id} item={item} retry={submit} loading={loading} navigate={navigate} />)}
        </div>
        {loading && <p role="status" className="rotom-thinking"><span />Rotom is preparing a reply…</p>}
        {messages.length === 1 && <div className="rotom-prompts" role="group" aria-label="Suggested questions">{suggestedQuestions.map(q =>
          <button type="button" key={q} onClick={() => send(q)}>{q}<ArrowUpRight size={13} /></button>)}</div>}
      </div>
      <form className="rotom-compose" onSubmit={e => { e.preventDefault(); send(draft) }}>
        <input ref={input} aria-label="Message Rotom" placeholder="Ask about Sanket’s portfolio…" value={draft} maxLength={1200} onChange={e => setDraft(e.target.value)} />
        <button type="submit" aria-label="Send message" disabled={loading || !draft.trim()}><Send size={17} /></button>
      </form>
      <div className="rotom-preferences" role="group" aria-label="Companion preferences">
        <button type="button" onClick={() => prefer({ paused: !preferences.paused })}>{preferences.paused ? 'Resume wandering' : 'Pause wandering'}</button>
        <button type="button" onClick={() => { hide('closed'); prefer({ hidden: true }) }}>Hide Rotom</button>
      </div>
    </dialog>
  </>
}
