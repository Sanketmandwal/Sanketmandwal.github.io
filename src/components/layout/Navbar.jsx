import { useEffect, useRef, useState } from 'react'
import { Menu, RotateCcw, X } from 'lucide-react'
import { navigation } from '../../data/navigation'
import ResumeLink from '../ui/ResumeLink'

function Links({ active, select }) {
  return navigation.map(({ id, label, destination, available }) => <a key={id} href={`#${id}`}
    aria-current={active === id ? 'location' : undefined} onClick={() => select(id)}
    title={destination && (available ? destination : `${destination} · Upcoming`)}>
    {label}{destination && !available && <span className="sr-only"> (upcoming)</span>}
  </a>)
}

export default function Navbar({ replay }) {
  const drawer = useRef(null)
  const chosen = useRef(null)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const items = navigation.map(item => document.getElementById(item.id))
    const update = () => {
      setScrolled(window.scrollY > 8)
      const target = document.getElementById(chosen.current)
      if (target) {
        const box = target.getBoundingClientRect()
        if (box.bottom > 65 && box.top < innerHeight) { setActive(target.id); return }
      }
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1) { setActive('contact'); return }
      let activeId = 'home'
      for (const item of items) {
        if (item.getBoundingClientRect().top > 100) break
        activeId = item.id
      }
      setActive(activeId)
    }
    let frame = 0
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; update() })
    }
    const release = () => { chosen.current = null }
    const syncHash = () => { chosen.current = location.hash.slice(1); update() }
    const resize = () => { if (innerWidth >= 1180) drawer.current?.close(); update() }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchmove', release, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchmove', release)
      window.removeEventListener('resize', resize)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  function select(id) {
    drawer.current?.close()
    chosen.current = id
    setActive(id)
    document.getElementById(id)?.focus({ preventScroll: true })
  }
  return <header className={`folio-nav ${scrolled ? 'scrolled' : ''}`}>
    <a className="folio-brand" href="#home" onClick={() => select('home')}><i aria-hidden="true" />PokéFolio</a>
    <nav className="desktop-links" aria-label="Portfolio"><Links active={active} select={select} /></nav>
    <div className="nav-tools"><ResumeLink>Resume</ResumeLink>
      <button className="replay-control" onClick={replay} aria-label="Replay Intro" title="Replay Intro"><RotateCcw size={17} /></button>
      <button className="menu-control" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-nav"
        onClick={event => { event.currentTarget.focus(); drawer.current.showModal(); setOpen(true) }}><Menu /></button></div>
    <dialog ref={drawer} id="mobile-nav" className="folio-drawer" aria-label="Portfolio navigation"
      onClose={() => setOpen(false)} onClick={e => { if (e.target === drawer.current && e.clientX < drawer.current.getBoundingClientRect().left) drawer.current.close() }}>
      <div className="drawer-head"><strong>Navigation</strong><button aria-label="Close navigation" onClick={() => drawer.current.close()}><X /></button></div>
      <nav aria-label="Mobile portfolio"><Links active={active} select={select} /></nav>
      <button className="drawer-replay" onClick={() => { drawer.current.close(); replay() }}><RotateCcw size={16} /> Replay Intro</button>
    </dialog>
  </header>
}
