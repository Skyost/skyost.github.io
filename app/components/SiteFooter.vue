<script setup lang="ts">
import { ArrowUp } from '@lucide/vue'

defineEmits<{ openSupport: [] }>()
</script>

<template>
  <footer class="wrap footer">
    <span>&copy; Hugo Delaunay</span>
    <SupportTrigger
      :size="14"
      @open="$emit('openSupport')"
    />
    <a
      class="link-line"
      href="#top"
    >{{ $t('footer.top') }} <ArrowUp :size="14" /></a>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-s) var(--space-xl);
  padding-block: var(--space-l);
  border-top: 1px solid var(--rule);
  font-size: var(--text-s);
  color: var(--muted);

  span {
    margin-right: auto;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
  }
}
</style>
