export default defineNuxtPlugin((nuxt) => {
  const preference = useLanguagePreference()
  // The static root is English. Finish hydrating it before changing routes.
  onNuxtReady(() => {
    const route = nuxt.$router.currentRoute.value
    if (route.path !== '/') return
    const language = preference.value || nuxt.$i18n.getBrowserLocale()
    if (language === 'fr') {
      return nuxt.$router.replace({
        path: nuxt.$switchLocalePath('fr'),
        query: route.query,
        hash: route.hash
      })
    }
  })
})
