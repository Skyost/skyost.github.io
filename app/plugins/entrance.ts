import type { ObjectDirective } from 'vue'

export default defineNuxtPlugin(({ vueApp }) => {
  if (import.meta.server || !('IntersectionObserver' in window)) {
    vueApp.directive('entrance', {})
    return
  }

  const seen = new Set<string>()
  const playing = new Map<Element, Animation>()
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  // Leave enough of the card on screen to see it move, even during a slow scroll.
  const inset = Math.min(64, Math.floor(window.innerHeight / 6))
  const observer = new IntersectionObserver((entries) => {
    let delay = 0
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected || seen.has(target.id)) continue
      observer.unobserve(target)
      const staged = target.classList.contains('entrance-pending')
      target.classList.remove('entrance-pending')
      if (!motion.matches || target.contains(document.activeElement)) {
        seen.add(target.id)
        continue
      }

      const start = staged
        ? { opacity: 'var(--entrance-opacity)', translate: '0 var(--entrance-distance)' }
        : { opacity: 0.65, translate: '0 8px' }
      const entrance = target.animate([
        start,
        { opacity: 1, translate: 'none' }
      ], { id: 'page-entrance', duration: staged ? 460 : 320, easing: 'ease-out', delay, fill: 'backwards' })
      playing.set(target, entrance)
      entrance.onfinish = () => {
        playing.delete(target)
        seen.add(target.id)
      }
      delay = Math.min(delay + 55, 110)
    }
  }, { rootMargin: `-${inset}px 0px` })

  function show(element: Element) {
    observer.unobserve(element)
    element.classList.remove('entrance-pending')
    playing.get(element)?.finish()
    seen.add(element.id)
  }

  function onFocus(event: FocusEvent) {
    show(event.currentTarget as Element)
  }

  const directive: ObjectDirective<HTMLElement> = {
    mounted(element, { value }) {
      if (seen.has(element.id)) return
      const { top, bottom } = element.getBoundingClientRect()
      if (top >= window.innerHeight - inset || bottom <= inset) {
        element.classList.add('entrance-pending')
      }
      else if (value !== undefined) {
        // Already-visible filter results use the gallery's own movement.
        seen.add(element.id)
        return
      }
      element.addEventListener('focusin', onFocus)
      observer.observe(element)
    },
    updated(element, { value, oldValue }) {
      if (value === oldValue || seen.has(element.id)) return
      const { top, bottom } = element.getBoundingClientRect()
      if (top < window.innerHeight && bottom > 0) show(element)
    },
    beforeUnmount(element) {
      observer.unobserve(element)
      element.removeEventListener('focusin', onFocus)
      playing.get(element)?.cancel()
      playing.delete(element)
    }
  }
  vueApp.directive('entrance', directive)

  const finishPlaying = () => {
    for (const entrance of playing.values()) entrance.finish()
  }
  motion.addEventListener('change', finishPlaying)
  vueApp.onUnmount(() => {
    observer.disconnect()
    motion.removeEventListener('change', finishPlaying)
  })
})
