import { useState } from 'react'
import { greeting } from '../data/rotomConfig'
import { searchPortfolio } from '../services/rotomService'

const initial = [{ id: 0, role: 'assistant', message: greeting }]

export default function useRotomChat() {
  const [messages, setMessages] = useState(initial)

  function submit(input) {
    const question = input.trim()
    if (!question) return
    setMessages(history => [
      ...history,
      { id: history.length, role: 'user', message: question },
      { id: history.length + 1, role: 'assistant', ...searchPortfolio(question, history.at(-1).projectId) },
    ])
  }
  return { messages, submit, clear: () => setMessages(initial) }
}
