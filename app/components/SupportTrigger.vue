<script setup lang="ts">
import { Heart } from '@lucide/vue'
import { supportLinks } from '~/data/portfolio'

defineProps<{ size: number }>()
const emit = defineEmits<{ open: [] }>()
const interactive = useInteractive()

function open(event: MouseEvent) {
  // Some browsers leave focus on the page when a button is clicked.
  if (event.currentTarget instanceof HTMLButtonElement) {
    event.currentTarget.focus({ preventScroll: true })
    emit('open')
  }
}
</script>

<template>
  <component
    :is="interactive ? 'button' : 'a'"
    v-bind="interactive ? { 'type': 'button', 'aria-haspopup': 'dialog' } : { href: supportLinks.paypal.url }"
    class="support-trigger link-line"
    @click="open"
  >
    <Heart
      :size="size"
      aria-hidden="true"
    /> {{ $t('support') }}
  </component>
</template>

<style scoped lang="scss">
.support-trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  padding: 0;
  border: 0;
  background: transparent;
}
</style>
