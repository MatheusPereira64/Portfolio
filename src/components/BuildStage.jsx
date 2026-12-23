import { useEffect, useRef, useState } from 'react'
import { useMotionPaused } from '../utils/motion'
import './BuildStage.css'

/**
 * "Construção" de uma seção na primeira vez que ela aparece.
 *
 * Cada bloco marcado com data-build-group é montado quando entra na tela:
 * 1. o cursor de layout clica na moldura e todo o bloco vira um rascunho tracejado;
 * 2. três cursores (layout, conteúdo, estilo) clicam nas peças e elas ganham o conteúdo.
 *
 * Os textos ficam no DOM o tempo todo (só a opacidade muda), então leitores de tela
 * e buscadores não perdem nada. Com prefers-reduced-motion, nada disso roda.
 * Roda uma vez por seção (prop id) a cada carregamento da página.
 */

const ROLES = ['layout', 'copy', 'style']
const TRAVEL_MS = 170
const CLICK_MS = 90
const FAILSAFE_MS = 12000

/** Seções já construídas neste carregamento (o StrictMode e a volta de rotas não repetem). */
const builtStages = new Set()

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

const prefersReducedMotion = () =>
  typeof window === 'undefined' ||
  !window.matchMedia ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  typeof IntersectionObserver === 'undefined'

const CursorIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
    <path d="M2 1.5 13.5 8 8.2 9.2 5.6 14.5Z" fill="currentColor" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
)

const BuildStage = ({ id, as: Component = 'div', className = '', labels, children }) => {
  const stageRef = useRef(null)
  const cursorRefs = useRef({})
  const paused = useMotionPaused()
  const [armed, setArmed] = useState(() => !paused && !builtStages.has(id) && !prefersReducedMotion())
  const [status, setStatus] = useState(armed ? 'idle' : 'done')

  // Animações pausadas: a seção aparece pronta e não volta a ser construída depois.
  useEffect(() => {
    if (paused) setArmed(false)
  }, [paused])

  useEffect(() => {
    if (!armed) return undefined
    builtStages.add(id)
    const stage = stageRef.current
    let cancelled = false
    const queue = []
    let running = false
    let finishedGroups = 0
    const groups = [...stage.querySelectorAll('[data-build-group]')]

    const finishGroup = (group) => {
      if (group.dataset.buildGroupState === 'done') return
      group.dataset.buildGroupState = 'done'
      group.querySelectorAll('[data-build]').forEach((node) => {
        node.dataset.buildState = 'built'
      })
      finishedGroups += 1
      if (finishedGroups === groups.length) setStatus('done')
    }

    const pointAt = (role, node) => {
      const cursor = cursorRefs.current[role]
      if (!cursor || !node) return
      const stageRect = stage.getBoundingClientRect()
      const rect = node.getBoundingClientRect()
      const x = rect.left - stageRect.left + Math.min(rect.width * 0.5, 120)
      const y = rect.top - stageRect.top + Math.min(rect.height * 0.5, 28)
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
      cursor.dataset.visible = 'true'
    }

    const click = async (role) => {
      const cursor = cursorRefs.current[role]
      if (!cursor) return
      cursor.dataset.clicking = 'true'
      await wait(CLICK_MS)
      cursor.dataset.clicking = 'false'
    }

    // Um cursor percorre as peças do seu papel, uma por vez.
    const work = async (role, nodes) => {
      for (const node of nodes) {
        if (cancelled) return
        pointAt(role, node)
        await wait(TRAVEL_MS)
        await click(role)
        node.dataset.buildState = 'built'
      }
    }

    const build = async (group) => {
      if (group.dataset.buildGroupState === 'done') return
      group.dataset.buildGroupState = 'running'
      const frame = group.querySelector('[data-build="frame"]')
      const pieces = [...group.querySelectorAll('[data-build]:not([data-build="frame"])')]

      // Rascunho: o layout clica na moldura e tudo vira tracejado.
      if (frame) {
        pointAt('layout', frame)
        await wait(TRAVEL_MS)
        await click('layout')
      }
      group.querySelectorAll('[data-build]').forEach((node) => {
        node.dataset.buildState = 'wire'
      })
      if (frame) frame.dataset.buildState = 'built'
      await wait(80)

      const byRole = Object.fromEntries(ROLES.map((role) => [role, []]))
      pieces.forEach((node) => byRole[node.dataset.buildRole || 'copy'].push(node))
      await Promise.all(ROLES.map((role) => work(role, byRole[role])))
      if (!cancelled) finishGroup(group)
    }

    const run = async () => {
      if (running) return
      running = true
      setStatus('building')
      while (queue.length && !cancelled) {
        await build(queue.shift())
      }
      running = false
      Object.values(cursorRefs.current).forEach((cursor) => {
        if (cursor) cursor.dataset.visible = 'false'
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const group = entry.target
          if (entry.isIntersecting && !group.dataset.buildGroupState) {
            group.dataset.buildGroupState = 'queued'
            queue.push(group)
            run()
          } else if (!entry.isIntersecting && group.dataset.buildGroupState && group.dataset.buildGroupState !== 'done' && entry.boundingClientRect.bottom < 0) {
            // Rolou para além do bloco sem esperar: monta na hora, nunca deixa buraco.
            finishGroup(group)
          }
        })
      },
      { threshold: 0.2 }
    )
    groups.forEach((group) => observer.observe(group))

    // Garantia: se algo travar, tudo aparece montado.
    const failsafe = window.setTimeout(() => groups.forEach(finishGroup), FAILSAFE_MS * groups.length)

    // Ao desmontar (ou no ensaio do StrictMode), o que não terminou volta ao início.
    return () => {
      cancelled = true
      observer.disconnect()
      window.clearTimeout(failsafe)
      groups.forEach((group) => {
        if (group.dataset.buildGroupState === 'done') return
        delete group.dataset.buildGroupState
        group.querySelectorAll('[data-build]').forEach((node) => {
          delete node.dataset.buildState
        })
      })
    }
  }, [armed, id])

  return (
    <Component
      ref={stageRef}
      className={`build-stage${armed ? ' is-armed' : ''} ${className}`.trim()}
      data-build-status={status}
    >
      {children}
      {armed && (
        <div className="build-stage-overlay" aria-hidden="true">
          {ROLES.map((role) => (
            <span
              key={role}
              ref={(node) => {
                cursorRefs.current[role] = node
              }}
              className={`build-cursor build-cursor--${role}`}
              data-visible="false"
            >
              <CursorIcon />
              <span className="build-cursor-label">{labels.roles[role]}</span>
            </span>
          ))}
          <span className="build-stage-status">
            <span className="build-stage-status-dot" />
            {status === 'done' ? labels.done : labels.building}
          </span>
        </div>
      )}
    </Component>
  )
}

export default BuildStage
