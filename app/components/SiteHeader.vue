<script setup lang="ts">
import { Languages } from '@lucide/vue'

const { t, locale } = useI18n()
const preference = useLanguagePreference()
const route = useRoute()
const switchLocalePath = useSwitchLocalePath()
const otherLocale = computed(() => locale.value === 'fr' ? 'en' : 'fr')
</script>

<template>
  <a
    class="skip-link"
    href="#content"
  >{{ t('nav.skip') }}</a>
  <header class="wrap masthead">
    <a
      href="#me"
      class="wordmark"
    >Skyost<span aria-hidden="true">.</span></a>
    <nav :aria-label="t('nav.label')">
      <a
        class="link-line"
        href="#projects"
      >{{ t('nav.projects') }}</a>
      <a
        class="link-line"
        href="#libraries"
      >{{ t('nav.libraries') }}</a>
      <a
        class="link-line"
        href="#contact"
      >{{ t('nav.contact') }}</a>
    </nav>
    <NuxtLink
      :to="{ path: switchLocalePath(otherLocale), query: route.query, hash: route.hash }"
      class="language-switch"
      :lang="otherLocale"
      :aria-label="t('nav.language')"
      :title="t('nav.language')"
      @click="preference = otherLocale"
    >
      <Languages :size="16" />{{ otherLocale.toUpperCase() }}
    </NuxtLink>
  </header>
</template>

<style scoped lang="scss">
@use '~/assets/breakpoints' as *;

nav, nav a, .language-switch {
  display: flex;
  align-items: center;
}

.masthead {
  --gap: clamp(.85rem, 2.4vw, 2rem);

  display: grid;
  align-items: center;
  grid-template-columns: 1fr auto auto;
  min-height: 4.75rem;
  gap: var(--gap);
  border-bottom: 1px solid var(--rule);
}

.wordmark {
  justify-self: start;
  font: 400 1.9rem/1 var(--serif);
  letter-spacing: -.065em;

  span {
    color: var(--blue);
  }
}

nav {
  gap: var(--gap);
  font-size: var(--text-m);
  font-weight: var(--weight-strong);

  a {
    min-height: var(--touch-target-min);
  }
}

.language-switch {
  gap: var(--space-2xs);
  background: transparent;
  padding: var(--space-2xs) var(--space-xs);
  border: 1px solid var(--rule);
  border-radius: var(--radius-pill);
  font-size: var(--text-xs);
  font-weight: var(--weight-strong);

  &:hover {
    background: var(--card);
  }
}

@include below($phone) {
  .masthead {
    min-height: 3.7rem;
  }

  .wordmark {
    font-size: 1.65rem;
  }

  nav {
    gap: var(--space-s);
    font-size: var(--text-s);
  }

  .language-switch svg {
    display: none;
  }
}

@include below($narrow) {
  .masthead {
    grid-template-columns: 1fr auto;
    gap: 0;
    padding-top: var(--space-xs);
  }

  .language-switch {
    grid-area: 1 / 2;
  }

  nav {
    grid-row: 2;
    grid-column: 1 / -1;
    gap: var(--space-l);
  }
}
</style>
