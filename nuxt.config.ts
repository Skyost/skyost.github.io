const origin = 'https://skyost.eu'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@openvue/nuxt-module',
    'nuxt-link-checker'
  ],
  app: {
    head: {
      link: [{ rel: 'icon', href: '/favicon.ico' }],
      // Same color as --paper in app/assets/_tokens.scss.
      meta: [{ name: 'theme-color', content: '#f7f7f0' }]
    }
  },
  css: [
    '@fontsource/young-serif/latin-400.css',
    '@fontsource-variable/dm-sans',
    '~/assets/base.scss'
  ],
  site: {
    url: origin,
    name: 'Skyost',
    trailingSlash: true
  },
  compatibilityDate: '2026-12-01',
  vite: {
    optimizeDeps: { include: ['recaptcha-v3'] }
  },
  eslint: { config: { stylistic: true } },
  i18n: {
    baseUrl: origin,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.ts' }
    ],
    detectBrowserLanguage: false
  },
  primevue: {
    autoImport: false,
    components: { include: ['Button', 'Dialog', 'InputText', 'Textarea', 'Message'] },
    directives: { include: [] },
    composables: { include: [] },
    options: { unstyled: true }
  },
  sitemap: { sitemaps: false }
})
