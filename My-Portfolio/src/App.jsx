import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Home from './components/sections/Home'
import IntroSequence from './components/intro/IntroSequence'
import './App.css'

const completionKey = 'pokefolio:intro-complete'

function completedThisSession() {
  try { return sessionStorage.getItem(completionKey) === 'yes' }
  catch { return false }
}

export default function App() {
  const [complete, setComplete] = useState(completedThisSession)
  function replay() {
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
    setComplete(false)
  }
  function finish() {
    try { sessionStorage.setItem(completionKey, 'yes') }
    catch { /* The introduction also works with browser storage disabled. */ }
    setComplete(true)
  }
  return <MotionConfig reducedMotion="user">
    <AnimatePresence mode="wait">
      {complete ? <Home key="home" replay={replay} /> : <IntroSequence key="intro" finish={finish} />}
    </AnimatePresence>
  </MotionConfig>
}
