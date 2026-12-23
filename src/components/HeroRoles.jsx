import { useEffect, useState } from 'react'
import { TYPED_ROLES } from '../constants/typedRoles'
import { prefersReducedMotion, useMotionPaused } from '../utils/motion'

const TYPE_MS = 85
const DELETE_MS = 45
const HOLD_MS = 1600
const GAP_MS = 350

/**
 * "Eu sou <título>": passa uma vez pelos títulos e para no primeiro, o cargo principal.
 * Leitores de tela recebem a lista completa uma vez, sem anunciar cada letra.
 * Pausado, mostra o título atual inteiro. Com prefers-reduced-motion, a lista completa aparece como texto parado.
 */
const HeroRoles = ({ prefix, language, startDelay = 0 }) => {
  const roles = TYPED_ROLES[language] || TYPED_ROLES.en
  const [state, setState] = useState({ index: 0, length: 0, deleting: false })
  const [reduced] = useState(prefersReducedMotion)
  const paused = useMotionPaused()

  useEffect(() => {
    setState({ index: 0, length: 0, deleting: false })
  }, [language])

  // Depois do último título, o índice passa do fim da lista: é a volta ao primeiro, que fica.
  const role = roles[state.index % roles.length]
  const isDone = state.index === roles.length && state.length === role.length

  useEffect(() => {
    if (reduced || paused || isDone) return undefined
    let delay = state.deleting ? DELETE_MS : TYPE_MS
    let next
    if (!state.deleting && state.length < role.length) {
      next = { ...state, length: state.length + 1 }
      if (state.index === 0 && state.length === 0) delay = startDelay * 1000
    } else if (!state.deleting) {
      next = { ...state, deleting: true }
      delay = HOLD_MS
    } else if (state.length > 0) {
      next = { ...state, length: state.length - 1 }
    } else {
      next = { index: state.index + 1, length: 0, deleting: false }
      delay = GAP_MS
    }
    const id = window.setTimeout(() => setState(next), delay)
    return () => window.clearTimeout(id)
  }, [state, role, isDone, reduced, paused, startDelay])

  if (reduced) {
    return (
      <p className="hero-roles is-static">
        {prefix} <span className="hero-roles-word">{roles.join(', ')}</span>
      </p>
    )
  }

  return (
    <p className="hero-roles">
      <span className="sr-only">{`${prefix} ${roles.join(', ')}`}</span>
      <span aria-hidden="true">
        {prefix}{' '}
        <span className="hero-roles-word">{paused ? role : role.slice(0, state.length)}</span>
        <span className={`hero-roles-caret${isDone ? ' is-done' : ''}`} />
      </span>
    </p>
  )
}

export default HeroRoles
