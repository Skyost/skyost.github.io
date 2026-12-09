<script setup lang="ts">
// Draws a brand logo from its 24×24 SVG path, in the current text color.
withDefaults(defineProps<{ path: string, size?: number }>(), { size: 18 })
</script>

<template>
  <svg
    class="brand-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  ><path :d="path" /></svg>
</template>

<style scoped lang="scss">
.brand-icon {
  flex-shrink: 0;
}
</style>
