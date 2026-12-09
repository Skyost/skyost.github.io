// The static page is visible before Vue attaches handlers to its controls.
export function useInteractive() {
  const interactive = ref(false)
  onMounted(() => {
    interactive.value = true
  })
  return readonly(interactive)
}
