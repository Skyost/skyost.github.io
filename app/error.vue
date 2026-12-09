<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t, locale, locales } = useI18n()
// useLocaleHead() is empty on the error page, so the language comes from the locale list.
const language = computed(() => locales.value.find(item => item.code === locale.value)?.language)
const localePath = useLocalePath()
const title = computed(() => t(props.error.statusCode === 404 ? 'error.missing' : 'error.other'))

useHead(() => ({ title: title.value, htmlAttrs: { lang: language.value } }))
</script>

<template>
  <main class="wrap error-page">
    <img
      v-if="error.statusCode === 404"
      src="/images/404.svg"
      alt=""
      width="210"
    >
    <h1>{{ title }}</h1>
    <a
      class="action"
      :href="localePath('/')"
    >{{ t('error.home') }}</a>
  </main>
</template>

<style scoped lang="scss">
.error-page {
  display: grid;
  min-height: 90svh;
  place-content: center;
  justify-items: center;
  gap: var(--space-xl);
}
</style>
