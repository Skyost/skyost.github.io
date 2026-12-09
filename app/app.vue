<script setup lang="ts">
const { t } = useI18n()
const site = useSiteConfig()
const localeHead = useLocaleHead()

// Pages are generated as folders (/fr/index.html), so their URLs end with a slash.
// The i18n trailingSlash option would do this too, but it sometimes sends the root
// page back to /fr/ after the visitor has chosen English.
const withSlash = (url?: string) => url && !url.endsWith('/') ? `${url}/` : url

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: localeHead.value.link.map(link => ({ ...link, href: withSlash(link.href) })),
  meta: localeHead.value.meta.map(meta => meta.property === 'og:url' ? { ...meta, content: withSlash(meta.content) } : meta)
}))

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
  ogTitle: () => t('meta.title'),
  ogDescription: () => t('meta.description'),
  ogType: 'website',
  ogSiteName: site.name,
  ogImage: `${site.url}/images/skyost.png`,
  twitterCard: 'summary',
  twitterSite: '@Skyost'
})
</script>

<template>
  <NuxtPage />
</template>
