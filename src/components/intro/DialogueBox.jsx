import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'

export default function DialogueBox({ text, speaker, advance, reduced }) {
  const [count, setCount] = useState(0)
  const complete = reduced || count >= text.length

  useEffect(() => {
    if (complete) return
    const timer = window.setInterval(() => { if (!document.hidden) setCount(value => value + 2) }, 26)
    return () => window.clearInterval(timer)
  }, [complete])

  return <div className="dialogue">
    <span className="speaker">{speaker}</span>
    <p className="sr-only" role="status">{speaker}. {text}</p>
    <button className="speech" aria-label={complete ? 'Continue dialogue' : 'Show full dialogue'}
      onClick={() => complete ? advance() : setCount(text.length)}>
      <span aria-hidden="true">{complete ? text : text.slice(0, count)}</span>
      <ChevronRight className={complete ? 'continue ready' : 'continue'} size={18} aria-hidden="true" />
    </button>
  </div>
}
