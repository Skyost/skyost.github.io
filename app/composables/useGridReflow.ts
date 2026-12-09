import type { Ref, WatchSource } from 'vue'

// Grid-relative coordinates keep scroll anchoring out of the movement calculation.
function cardPositions(grid: HTMLElement) {
  const origin = grid.getBoundingClientRect()
  return new Map(Array.from(grid.children, (card) => {
    const box = card.getBoundingClientRect()
    return [card, {
      x: box.left - origin.left,
      y: box.top - origin.top,
      inView: box.bottom > 0 && box.top < window.innerHeight
    }] as const
  }))
}

export function useGridReflow(grid: Readonly<Ref<HTMLElement | null>>, filter: WatchSource) {
  if (import.meta.server) return
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  const timing = { id: 'grid-reflow', duration: 245, easing: 'cubic-bezier(.2, .72, .26, 1)' }

  function cancelMoves() {
    for (const animation of grid.value?.getAnimations({ subtree: true }) ?? []) {
      if (animation.id === timing.id) animation.cancel()
    }
  }

  onMounted(() => motion.addEventListener('change', cancelMoves))
  onBeforeUnmount(() => {
    motion.removeEventListener('change', cancelMoves)
    cancelMoves()
  })

  watch(filter, async () => {
    const container = grid.value
    if (!container || !motion.matches) return

    // Measure before cancelling so another filter can pick up a moving card in place.
    const before = cardPositions(container)
    cancelMoves()
    await nextTick()
    if (grid.value !== container || !motion.matches) return

    for (const [card, to] of cardPositions(container)) {
      if (!to.inView) continue
      const from = before.get(card)
      if (from?.inView) {
        const dx = from.x - to.x
        const dy = from.y - to.y
        if (Math.abs(dx) + Math.abs(dy) < 1) continue
        if (Math.abs(dy) < window.innerHeight * 0.8) {
          card.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], timing)
          continue
        }
      }

      // New cards and long jumps into view use a short entrance, especially on mobile.
      card.animate([
        { opacity: 0.28, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'none' }
      ], timing)
    }
  })
}
