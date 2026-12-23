import { useState } from 'react'
import { prefersReducedMotion, toggleMotion, useMotionPaused } from '../utils/motion'
import './MotionToggle.css'

/**
 * Pausa tudo que se move sozinho na página (WCAG 2.2.2).
 * Com prefers-reduced-motion já não há o que pausar, então o botão não aparece.
 */
const MotionToggle = ({ labels }) => {
  const paused = useMotionPaused()
  const [reduced] = useState(prefersReducedMotion)
  if (reduced) return null
  const label = paused ? labels.play : labels.pause

  return (
    <button type="button" className="motion-toggle" onClick={toggleMotion} aria-label={label} title={label}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
        <path d={paused ? 'M4 2.5v11l9-5.5z' : 'M4 2.5h3v11H4zM9 2.5h3v11H9z'} fill="currentColor" />
      </svg>
    </button>
  )
}

export default MotionToggle
