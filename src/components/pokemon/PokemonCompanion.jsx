import useNearViewport from '../../hooks/useNearViewport'
import { useEffect, useState } from 'react'
import { Sprite } from '../intro/StageArt'
import { sprites } from '../../data/intro'

export default function PokemonCompanion({ id, sprite = sprites[id], message }) {
  const [ref, near] = useNearViewport()
  const eager = id === 'rayquaza' || id === 'charizard'
  const [trigger, setTrigger] = useState(null)

  useEffect(() => {
    if (!trigger) return
    const dismiss = event => { if (event.key === 'Escape') setTrigger(null) }
    window.addEventListener('keydown', dismiss)
    const timer = trigger === 'tap' ? setTimeout(() => setTrigger(null), 4000) : undefined
    return () => {
      window.removeEventListener('keydown', dismiss)
      clearTimeout(timer)
    }
  }, [trigger])

  return <div ref={ref} className={`companion ${id}`}
    onPointerEnter={event => { if (event.pointerType !== 'touch') setTrigger('hover') }}
    onPointerLeave={() => setTrigger(current => current === 'hover' ? null : current)}>
    <button aria-label={`Talk to ${sprite.name}`} aria-expanded={Boolean(trigger)}
      onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setTrigger('focus') }}
      onBlur={() => setTrigger(null)}
      onClick={event => {
        if (event.nativeEvent.pointerType === 'touch') setTrigger(current => current === 'tap' ? null : 'tap')
        else setTrigger(event.detail === 0 ? 'focus' : 'hover')
      }}>
      {eager || near ? <Sprite sprite={sprite} /> : <span className="sprite" aria-hidden="true" />}
      <span className="companion-name">{sprite.name}</span>
    </button>
    <span className={trigger ? 'companion-speech' : 'sr-only'} role="status">{trigger && message}</span>
  </div>
}
