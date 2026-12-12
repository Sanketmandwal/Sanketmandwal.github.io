import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'
import rotom from '../../assets/PokemonSprites/rotom-dex.webp'
import { rotomDialogues as lines, roaming } from '../../data/rotomDialogues'
import { constrain, destination, flightPath, world } from './rotomPosition'

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribeMotion(listener) {
  motionPreference.addEventListener('change', listener)
  return () => motionPreference.removeEventListener('change', listener)
}

const between = (min, max) => min + Math.random() * (max - min)
const pick = list => list[Math.floor(Math.random() * list.length)]
function currentSection() {
  const hash = document.querySelector('.desktop-links [aria-current="location"]')?.hash
  return hash?.slice(1)
}
function contextLine() {
  return lines[currentSection()] ?? lines.general
}

// Scheduling and pointer movement stay outside React's render loop. A single
// state transition owns the next timer and cancels any previous flight.
export default function RotomCompanion({ launcher, open, paused, minimized, onAsk }) {
  const root = useRef(null)
  const actions = useRef(null)
  const memory = useRef({ interactions: 0, friendship: false, chatted: false, lastLine: '', lastAmbient: 0 })
  const [bubble, setBubble] = useState('')
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const reduced = useSyncExternalStore(subscribeMotion, () => motionPreference.matches)

  useLayoutEffect(() => {
    const node = root.current
    const button = launcher.current
    const past = memory.current
    let phase, timer, bubbleTimer, frame, flight, pointer, lastClickWasDrag = false
    let bounds = world(node)
    let section = currentSection()
    let cursor, lastApproach = -Infinity
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    function trackMouse(event) {
      cursor = event.pointerType === "mouse" && finePointer.matches ? { x: event.clientX, y: event.clientY, time: performance.now() } : null
    }
    const position = () => ({ x: x.get(), y: y.get() })
    const jump = p => { x.set(p.x); y.set(p.y); orient(p) }
    function orient(p) {
      const side = p.x <= (bounds.minX + bounds.maxX) / 2 ? 'left' : 'right'
      const low = String(p.y > (bounds.minY + bounds.maxY) / 2)
      if (node.dataset.side !== side) node.dataset.side = side
      if (node.dataset.low !== low) node.dataset.low = low
    }
    function say(line) {
      clearTimeout(bubbleTimer)
      setBubble(line)
      if (line) {
        past.lastLine = line
        bubbleTimer = setTimeout(() => setBubble(''), roaming.bubble)
      }
    }
    function change(next) {
      clearTimeout(timer)
      flight?.stop()
      flight = null
      node.style.removeProperty("--bank")
      phase = next
      node.dataset.behavior = next
    }
    function dock() {
      jump({ x: bounds.maxX, y: bounds.maxY })
    }
    function idle(first = false) {
      change(first && !paused && !reduced ? 'idle' : 'resting')
      if (!paused && !reduced) timer = setTimeout(wander, first ? 0 : between(roaming.minPause, roaming.maxPause))
    }
    function recover(announce = false) {
      change('recovering')
      if (announce) say(past.friendship ? lines.friendship : pick(lines.release.filter(l => l !== past.lastLine)))
      if (announce) past.friendship = false
      timer = setTimeout(() => {
        if (paused || reduced) { dock(); idle() } else wander()
      }, roaming.cooldown)
    }
    function wander() {
      bounds = world(node)
      const from = position()
      let to = destination(bounds)
      const now = performance.now()
      const approach = cursor && now - cursor.time < 4500 && now - lastApproach > 22000 && Math.random() < .22
      if (approach) {
        // Approach from the current side and stop short of the sampled pointer.
        const cx = cursor.x - bounds.w / 2, cy = cursor.y - bounds.h / 2
        const distance = Math.hypot(from.x - cx, from.y - cy)
        const gap = Math.max(bounds.w, bounds.h) + 55
        if (distance > gap + 80) {
          to = constrain({ x: cx + (from.x - cx) * gap / distance, y: cy + (from.y - cy) * gap / distance }, bounds)
          say(pick(lines.cursor))
          lastApproach = now
        }
      }
      const path = flightPath(from, to, bounds)
      change('wandering')
      node.style.setProperty('--bank', to.x >= from.x ? '5deg' : '-5deg')
      flight = animate(0, 1, { duration: between(2, 4), ease: 'easeInOut',
        onUpdate(t) {
          const p = path(t)
          x.set(p.x); y.set(p.y)
          orient(p)
        },
        onComplete() {
          if (phase !== 'wandering') return
          idle()
          if (Date.now() - past.lastAmbient > 18000 && Math.random() < .5) {
            const context = contextLine()
            say(context === past.lastLine ? pick(lines.rare) : context)
            past.lastAmbient = Date.now()
          }
        },
      })
    }
    function environment() {
      const previousBounds = bounds
      bounds = world(node)
      const resized = bounds.maxX !== previousBounds.maxX || bounds.maxY !== previousBounds.maxY
      const activeSection = currentSection()
      if (section !== activeSection) { section = activeSection; say('') }
      const suspended = document.hidden || document.querySelector('dialog[open]:not(#rotom-panel)')
      const next = suspended ? 'hidden' : open ? 'chatting' : null
      if (next) {
        if (phase === next) return
        pointer = null
        change(next); say(''); dock()
        if (open) past.chatted = true
        return
      }
      if (!phase || phase === 'hidden' || phase === 'chatting') {
        say('')
        dock()
        if (past.chatted) {
          past.chatted = false
          recover(past.friendship)
        } else idle(true)
        return
      }
      const p = constrain(position(), bounds)
      if (phase === 'dragging') { jump(p); return }
      if (resized || p.x !== x.get() || p.y !== y.get()) {
        jump(p)
        if (!pointer && phase === 'wandering') idle()
      }
    }
    function scheduleCheck() {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; environment() })
    }
    function interact() {
      if (++past.interactions % 5 === 0) past.friendship = true
    }
    function down(e) {
      if (!e.isPrimary || e.button !== 0 || phase === 'hidden' || open) return
      lastClickWasDrag = false
      pointer = { id: e.pointerId, startX: e.clientX, startY: e.clientY, from: position() }
      bounds = world(node)
      change('idle')
      button.setPointerCapture(e.pointerId)
    }
    function move(e) {
      if (pointer?.id !== e.pointerId) return
      const dx = e.clientX - pointer.startX, dy = e.clientY - pointer.startY
      if (phase !== 'dragging') {
        if (Math.hypot(dx, dy) < roaming.dragThreshold) return
        change('dragging')
        say(pick(lines.drag.filter(l => l !== past.lastLine)))
      }
      jump(constrain({ x: pointer.from.x + dx, y: pointer.from.y + dy }, bounds))
    }
    function end(e) {
      if (pointer?.id !== e.pointerId) return
      pointer = null
      const dragged = phase === 'dragging'
      if (button.hasPointerCapture(e.pointerId)) button.releasePointerCapture(e.pointerId)
      lastClickWasDrag = dragged
      if (dragged && e.type === 'pointerup') {
        interact()
        recover(true)
      } else idle()
    }
    actions.current = {
      click(e) {
        if (e.detail && lastClickWasDrag) { lastClickWasDrag = false; return false }
        interact(); return true
      },
      hint() {
        if (['idle','resting','wandering'].includes(phase)) {
          say(contextLine())
        }
      },
    }
    const observer = new MutationObserver(environment)
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
    environment()
    window.addEventListener("pointermove", trackMouse, { passive: true })
    button.addEventListener('pointerdown', down)
    button.addEventListener('pointermove', move)
    button.addEventListener('pointerup', end)
    button.addEventListener('pointercancel', end)
    button.addEventListener('lostpointercapture', end)
    document.addEventListener('visibilitychange', environment)
    window.addEventListener('resize', scheduleCheck)
    window.addEventListener('scroll', scheduleCheck, { passive: true })
    window.visualViewport?.addEventListener('resize', scheduleCheck)
    window.visualViewport?.addEventListener('scroll', scheduleCheck)
    return () => {
      window.removeEventListener("pointermove", trackMouse)
      observer.disconnect(); clearTimeout(timer); clearTimeout(bubbleTimer); cancelAnimationFrame(frame)
      flight?.stop()
      button.removeEventListener('pointerdown', down)
      button.removeEventListener('pointermove', move)
      button.removeEventListener('pointerup', end)
      button.removeEventListener('pointercancel', end)
      button.removeEventListener('lostpointercapture', end)
      document.removeEventListener('visibilitychange', environment)
      window.removeEventListener('resize', scheduleCheck)
      window.removeEventListener('scroll', scheduleCheck)
      window.visualViewport?.removeEventListener('resize', scheduleCheck)
      window.visualViewport?.removeEventListener('scroll', scheduleCheck)
    }
  }, [launcher, open, paused, reduced, x, y])

  return <motion.div ref={root} className="rotom-roamer" style={{ x, y }}>
    <button type="button" ref={launcher} className="rotom-launcher" aria-haspopup="dialog" aria-controls="rotom-panel" aria-expanded={open}
      onClick={e => { if (actions.current?.click(e)) onAsk() }}
      onPointerEnter={e => { if (e.pointerType !== 'touch') actions.current?.hint() }} onFocus={() => actions.current?.hint()}>
      <span className="rotom-float"><span className="rotom-aura" /><img src={rotom} alt="" draggable="false" /></span><span className="rotom-label">{minimized ? 'Resume chat' : 'Ask Rotom'}</span>
    </button>
    {bubble && <span aria-hidden="true" className="rotom-bubble">{bubble}</span>}
  </motion.div>
}
