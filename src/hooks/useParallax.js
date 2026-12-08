import { useEffect, useRef } from 'react'

/**
 * Subtle scroll parallax without a library.
 * Writes `--parallax` (a length) on the returned ref's element, so the visual
 * stays composited: the browser only ever sees transform/opacity changes.
 */
export default function useParallax(strength = 24) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reducedMotion) {
      node.style.setProperty('--parallax', '0px')
      return
    }

    let frame = 0

    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight || 1
      const centre = rect.top + rect.height / 2
      const progress = (viewport / 2 - centre) / viewport
      const clamped = Math.max(-1, Math.min(1, progress))

      node.style.setProperty('--parallax', `${(clamped * strength).toFixed(2)}px`)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [strength])

  return ref
}
