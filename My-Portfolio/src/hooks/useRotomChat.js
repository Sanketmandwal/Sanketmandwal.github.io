import { useEffect, useRef, useState } from 'react'
import { greeting } from '../data/rotomConfig'
import { sendRotomQuestion } from '../services/rotomService'

const initial = [{ id: 0, role: 'assistant', message: greeting }]

export default function useRotomChat() {
  const [messages, setMessages] = useState(initial)
  const [loading, setLoading] = useState(false)
  const pending = useRef(null)
  const sequence = useRef(0)
  useEffect(() => () => pending.current?.abort(), [])

  async function submit(input, retryId) {
    const question = input.trim()
    if (!question || pending.current) return
    const controller = new AbortController()
    pending.current = controller
    setLoading(true)
    if (retryId !== undefined) setMessages(list => list.filter(item => item.id !== retryId))
    else {
      const user = { id: ++sequence.current, role: 'user', message: question }
      setMessages(list => [...list, user])
    }
    try {
      const result = await sendRotomQuestion(question, { signal: controller.signal })
      if (controller.signal.aborted) return
      if (result.error) throw new Error('Response unavailable')
      const answer = { ...result, id: ++sequence.current, role: 'assistant' }
      setMessages(list => [...list, answer])
    } catch {
      if (controller.signal.aborted) return
      const error = { id: ++sequence.current, role: 'error', question, message: 'Rotom couldn’t load this reply. Try again?' }
      setMessages(list => [...list, error])
    } finally {
      if (pending.current === controller) { pending.current = null; setLoading(false) }
    }
  }

  function clear() {
    pending.current?.abort()
    pending.current = null
    setLoading(false)
    setMessages(initial)
  }
  return { messages, loading, submit, clear }
}
