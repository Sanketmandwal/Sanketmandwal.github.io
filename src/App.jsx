import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import IntroSequence from './components/intro/IntroSequence'
import './App.css'

const loadHome = () => import('./components/sections/Home')
const Home = lazy(loadHome)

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
    loadHome()
    try { sessionStorage.setItem(completionKey, 'yes') }
    catch { /* The introduction also works with browser storage disabled. */ }
    setComplete(true)
  }
  return <MotionConfig reducedMotion="user">
    <Suspense fallback={<p role="status" className="sr-only">Loading portfolio</p>}>
      <AnimatePresence mode="wait">
        {complete ? <Home key="home" replay={replay} /> : <IntroSequence key="intro" finish={finish} prepareHome={loadHome} />}
      </AnimatePresence>
    </Suspense>
  </MotionConfig>
}
