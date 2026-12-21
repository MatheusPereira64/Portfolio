import { useEffect } from 'react'

const DRAG_THRESHOLD = 6
const MOMENTUM = 220
// px/ms: a fast flick glides about one card, never across the whole list.
const MAX_VELOCITY = 2.5
// A pause this long (ms) before letting go drops the momentum.
const STILL_MS = 80

/**
 * Lets a mouse drag a horizontal scroll-snap track. On release the track keeps
 * the drag's momentum and settles on the nearest card. Touch keeps the
 * browser's native scrolling; a drag never opens the card it ended on.
 */
export default function useDragScroll(trackRef) {
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    let drag = null
    let suppressClick = false
    let settleFrame = 0

    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const settle = (projected) => {
      const cards = Array.from(track.children)
      const max = track.scrollWidth - track.clientWidth
      let left = Math.min(max, Math.max(0, projected))
      if (left < max - 2) {
        left = cards.reduce(
          (best, card) => (Math.abs(card.offsetLeft - left) < Math.abs(best - left) ? card.offsetLeft : best),
          0
        )
      }
      // The glide is animated here, with scroll snap off until it ends: the browser's own
      // smooth scroll stalls in some engines and snap would cut it short.
      const from = track.scrollLeft
      const to = Math.min(left, max)
      const distance = to - from
      const duration = reduced() ? 0 : Math.min(650, Math.max(300, Math.abs(distance) * 0.9))
      const startedAt = performance.now()
      cancelSettle()
      const step = (now) => {
        const progress = duration ? Math.min(1, Math.max(0, now - startedAt) / duration) : 1
        track.scrollLeft = from + distance * (1 - Math.pow(1 - progress, 3))
        if (progress < 1) {
          settleFrame = requestAnimationFrame(step)
          return
        }
        settleFrame = 0
        track.classList.remove('is-dragging')
      }
      settleFrame = requestAnimationFrame(step)
    }

    const cancelSettle = () => {
      cancelAnimationFrame(settleFrame)
      settleFrame = 0
    }

    const onPointerDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      suppressClick = false
      cancelSettle()
      drag = {
        id: event.pointerId,
        startX: event.clientX,
        startLeft: track.scrollLeft,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        velocity: 0,
        moved: false,
      }
    }

    const onPointerMove = (event) => {
      if (!drag || event.pointerId !== drag.id) return
      const dx = event.clientX - drag.startX
      if (!drag.moved) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return
        drag.moved = true
        track.setPointerCapture(drag.id)
        track.classList.add('is-dragging')
      }
      event.preventDefault()
      const dt = Math.max(1, event.timeStamp - drag.lastTime)
      drag.velocity = 0.8 * ((event.clientX - drag.lastX) / dt) + 0.2 * drag.velocity
      drag.lastX = event.clientX
      drag.lastTime = event.timeStamp
      track.scrollLeft = drag.startLeft - dx
    }

    const onPointerUp = (event) => {
      if (!drag || event.pointerId !== drag.id) return
      const { moved, lastTime } = drag
      const still = event.timeStamp - lastTime > STILL_MS
      const velocity = still ? 0 : Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, drag.velocity))
      drag = null
      if (!moved) return
      suppressClick = true
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
      settle(track.scrollLeft - velocity * MOMENTUM)
    }

    const onClick = (event) => {
      if (!suppressClick) return
      suppressClick = false
      event.preventDefault()
      event.stopPropagation()
    }

    const onDragStart = (event) => event.preventDefault()

    track.addEventListener('pointerdown', onPointerDown)
    track.addEventListener('pointermove', onPointerMove)
    track.addEventListener('pointerup', onPointerUp)
    track.addEventListener('pointercancel', onPointerUp)
    track.addEventListener('click', onClick, true)
    track.addEventListener('dragstart', onDragStart)
    return () => {
      cancelSettle()
      track.removeEventListener('pointerdown', onPointerDown)
      track.removeEventListener('pointermove', onPointerMove)
      track.removeEventListener('pointerup', onPointerUp)
      track.removeEventListener('pointercancel', onPointerUp)
      track.removeEventListener('click', onClick, true)
      track.removeEventListener('dragstart', onDragStart)
    }
  }, [trackRef])
}
