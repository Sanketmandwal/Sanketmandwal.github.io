import { useEffect, useRef, useState } from 'react'

// Native lazy loading can fetch several megabytes of animated sprites far below the fold.
export default function useNearViewport() {
  const ref = useRef(null)
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (near || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true)
    }, { rootMargin: '320px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [near])
  return [ref, near]
}
