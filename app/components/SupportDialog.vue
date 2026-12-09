<script setup lang="ts">
import { ArrowUpRight, X } from '@lucide/vue'
import { supportLinks } from '~/data/portfolio'

const visible = defineModel<boolean>('visible', { required: true })
// The dialog always shows a focus ring on the close button. Hide it when the dialog
// was opened with a pointer, until the visitor uses the keyboard.
const openedByPointer = ref(false)

function onShow() {
  openedByPointer.value = !document.activeElement?.matches(':focus-visible')
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    modal
    dismissable-mask
    :draggable="false"
    :header="$t('support')"
    :close-button-props="{ 'aria-label': $t('close'), 'class': 'support-dialog-close' }"
    class="support-dialog"
    :class="{ 'opened-by-pointer': openedByPointer }"
    :pt="{ mask: 'support-backdrop', header: 'support-dialog-header', title: 'support-dialog-title' }"
    @show="onShow"
    @keydown="openedByPointer = false"
  >
    <template #closeicon>
      <X
        :size="18"
        aria-hidden="true"
      />
    </template>
    <ul class="support-platforms">
      <li
        v-for="platform in supportLinks"
        :key="platform.name"
      >
        <a :href="platform.url">
          <BrandIcon
            :path="platform.icon"
            :size="21"
          />
          <span class="link-line">{{ platform.name }}</span>
          <ArrowUpRight
            :size="16"
            aria-hidden="true"
          />
        </a>
      </li>
    </ul>
  </Dialog>
</template>

<style lang="scss">
.support-backdrop {
  padding: var(--space-m);
  background: color-mix(in srgb, var(--ink) 44%, transparent);
}

.support-dialog {
  width: min(100%, 25rem);
  max-height: 100%;
  overflow: auto;
  padding: clamp(1rem, 3vw, 1.6rem);
  border: 1px solid var(--rule);
  border-radius: var(--radius-m);
  background: var(--card);
}

.support-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  margin-bottom: var(--space-m);
}

.support-dialog-title {
  font: 400 clamp(1.45rem, 4vw, 1.75rem) / 1.15 var(--serif);
  letter-spacing: -.045em;
  text-wrap: balance;
}

.support-dialog-close {
  display: grid;
  place-items: center;
  width: var(--touch-target-min);
  height: var(--touch-target-min);
  border: 0;
  border-radius: var(--radius-s);
  background: transparent;
  color: var(--muted);

  &:hover {
    background: var(--sage);
  }

  .opened-by-pointer &:focus-visible {
    outline: none;
  }
}

.support-platforms {
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--rule);

  li + li {
    border-top: 1px solid var(--rule);
  }

  a {
    display: grid;
    grid-template-columns: 1.5rem 1fr auto;
    align-items: center;
    gap: var(--space-s);
    padding: var(--space-m) var(--space-xs);
    color: var(--blue);
    font-weight: var(--weight-strong);

    &:hover {
      background: var(--sage);
    }
  }
}
</style>
