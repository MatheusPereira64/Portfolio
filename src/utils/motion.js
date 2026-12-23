import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'portfolio:motion-paused'
const PAUSED_CLASS = 'motion-paused'
const listeners = new Set()

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isPaused = () => typeof document !== 'undefined' && document.documentElement.classList.contains(PAUSED_CLASS)

/** A escolha vale para as próximas visitas. Chamado antes do primeiro render (main.jsx). */
export function restoreMotionChoice() {
  try {
    document.documentElement.classList.toggle(PAUSED_CLASS, localStorage.getItem(STORAGE_KEY) === '1')
  } catch {
    /* armazenamento indisponível */
  }
}

export function toggleMotion() {
  const paused = document.documentElement.classList.toggle(PAUSED_CLASS)
  try {
    localStorage.setItem(STORAGE_KEY, paused ? '1' : '0')
  } catch {
    /* armazenamento indisponível */
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** true enquanto o visitante mantém as animações pausadas. */
export const useMotionPaused = () => useSyncExternalStore(subscribe, isPaused)
