<script setup lang="ts">
import type { Project } from '~/data/portfolio'

defineProps<{ project: Project }>()
</script>

<template>
  <div
    v-if="project.stores"
    class="store-links"
  >
    <a
      v-for="store in project.stores"
      :key="store.name"
      class="inline-link link-line"
      :href="store.url"
      :aria-label="`${store.name} – ${project.name}`"
    >{{ store.name }}</a>
  </div>
</template>

<style scoped lang="scss">
.store-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-l);
  margin-top: var(--space-3xs);

  a {
    padding-block: var(--space-2xs);
  }
}
</style>
