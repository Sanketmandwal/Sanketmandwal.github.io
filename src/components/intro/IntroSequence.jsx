import { profile as trainerProfile } from '../../data/profile'
import { useEffect, useLayoutEffect, useReducer, useRef } from 'react'
import { preload } from 'react-dom'
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react'
import { ChevronRight, ChevronsRight, CornerDownLeft, Gamepad2 } from 'lucide-react'
import { profile, scenes, sprites } from '../../data/intro'
import { Ball, Sprite, StarField } from './StageArt'
import DialogueBox from './DialogueBox'
import Button from '../ui/Button'
import './intro.css'

function progress({ scene, line }) {
  if (line + 1 < (scenes[scene].lines?.length ?? 0)) return { scene, line: line + 1 }
  return { scene: Math.min(scene + 1, scenes.length - 1), line: 0 }
}

function Scene({ children, reduced, guard }) {
  const present = useIsPresent()
  return <motion.div className="scene" inert={!present} initial={{ opacity: 0 }}
    animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClickCapture={guard}
    transition={{ duration: reduced ? 0 : .23 }}>{children}</motion.div>
}

function Flank({ id, side }) {
  return <div className={`flank ${side}`}><Sprite id={id} /></div>
}

function StartButton({ onClick, children }) {
  return <Button className="game-button" onClick={onClick}>
    {children}<ChevronRight size={18} aria-hidden="true" />
  </Button>
}

export default function IntroSequence({ finish, prepareHome }) {
  const [{ scene, line }, next] = useReducer(progress, { scene: 0, line: 0 })
  const stage = useRef(null)

  const lastInput = useRef(-Infinity)
  const reduced = useReducedMotion()
  const current = scenes[scene]
  if (scene === 0) {
    for (const id of current.sprites) {
      preload(reduced ? sprites[id].still : sprites[id].src, { as: 'image', fetchPriority: 'high' })
    }
  }

  useLayoutEffect(() => { stage.current?.focus({ preventScroll: true }) }, [scene, line])
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function keydown(event) {
      if (event.altKey || event.metaKey || event.ctrlKey || !['Enter', ' '].includes(event.key)) return
      if (event.target.closest?.('button,a,input,select,textarea,[contenteditable="true"]')) {
        if (event.repeat && event.target.closest('button')) event.preventDefault()
        return
      }
      event.preventDefault()
      if (!event.repeat) stage.current?.querySelector('.scene:not([inert]) button')?.click()
    }
    window.addEventListener('keydown', keydown)
    return () => {
      window.removeEventListener('keydown', keydown)
      document.body.style.overflow = previous
    }
  }, [])
  useEffect(() => {
    if (scene === scenes.length - 1) prepareHome()
    for (const id of scenes[scene + 1]?.sprites ?? []) {
      const image = new Image()
      image.src = reduced ? sprites[id].still : sprites[id].src
    }
  }, [scene, reduced, prepareHome])

  function guard(event) {
    const now = performance.now()
    if (now - lastInput.current < 200 || event.detail > 1) event.stopPropagation()
    else lastInput.current = now
  }

  return <motion.main className="intro" aria-label="PokéFolio introduction"
    exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}>
    <header className="game-header">
      <span className="wordmark"><span className="brand-icon"><Gamepad2 size={19} /></span>PokéFolio</span>
      <button className="skip" onClick={finish}>Skip Intro <ChevronsRight size={16} /></button>
    </header>
    <div className="stage" ref={stage} tabIndex={-1} aria-label={current.label} role="region">
      <StarField />
      <div className="stage-caption"><span className="signal" /> Adventure log</div>
      <div className="chapter">CH. 0{scene + 1}<span> / 04</span></div>
      <AnimatePresence initial={false}>
        <Scene key={scene} reduced={reduced} guard={guard}>
          {scene === 0 && <>
            <Flank side="left" id="eevee" /><Flank side="right" id="greninja" />
            <div className="title-stack">
              <Ball />
              <h1>Poké<span>Folio</span></h1>
              <p className="subtitle">A Developer's Adventure</p>
              <StartButton onClick={next}>Press Start</StartButton>
              <span className="key-hint"><CornerDownLeft size={13} /> Press Enter to begin</span>
            </div>
          </>}
          {scene === 1 && <div className="story">
            <h1 className="sr-only">Welcome to PokéFolio</h1>
            <div className="cast"><Sprite id="eevee" /><Sprite id="guide" /><Sprite id="greninja" /></div>
            <DialogueBox key={line} text={current.lines[line]} speaker="N" advance={next} reduced={reduced} />
            {!reduced && <div className="opening-overlay" aria-hidden="true"><Ball opening /></div>}
          </div>}
          {scene === 2 && <div className="story">
            <div className="trainer-card"><Sprite id="trainer" /><div><span className="speaker">Trainer</span><h1>{trainerProfile.name}</h1>
              <dl>{profile.map(([key, value], i) => <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: reduced ? 0 : i * .045, duration: reduced ? 0 : .18 }}><dt>{key}</dt><dd>{value}</dd></motion.div>)}</dl>
            </div></div>
            <DialogueBox key={line} text={current.lines[line]} speaker="N" advance={next} reduced={reduced} />
          </div>}
          {scene === 3 && <>
            <Flank side="left" id="rayquaza" /><Flank side="right" id="charizard" />
            <div className="final-stack"><p>Every adventure begins with a single step.</p><h1>Your adventure<br />begins now.</h1>
              <StartButton onClick={finish}>Enter PokéFolio</StartButton>
            </div>
          </>}
        </Scene>
      </AnimatePresence>
    </div>
    <footer className="game-footer"><span>{current.label}</span><div className="steps" aria-label={`Scene ${scene + 1} of 4`}>
      {scenes.map((item, i) => <i key={item.label} className={i <= scene ? 'lit' : ''} />)}
    </div></footer>
  </motion.main>
}
