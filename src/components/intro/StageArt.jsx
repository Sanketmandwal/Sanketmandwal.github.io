import { memo } from 'react'
import { sprites } from '../../data/intro'

export function Sprite({ id, sprite = sprites[id], className = '' }) {
  const { name, src, still } = sprite
  return <picture className={`sprite ${className}`}>
    <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
    <img fetchPriority={id ? "high" : "auto"} src={src} alt={name} draggable="false" />
  </picture>
}

export function Ball({ opening = false }) {
  return <span aria-hidden="true" className={opening ? 'ball opening' : 'ball'}>
    <span className="ball-half upper" /><span className="ball-half lower" /><i />
  </span>
}

export const StarField = memo(function StarField() {
  return <div className="stars" aria-hidden="true">{Array.from({ length: 24 }, (_, i) =>
    <i key={i} style={{ left: `${(i * 37 + 4) % 100}%`, top: `${(i * 23 + 3) % 91}%`, animationDelay: `${-i * .37}s` }} />
  )}</div>
})
