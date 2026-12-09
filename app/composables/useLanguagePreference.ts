export function useLanguagePreference() {
  return useCookie<'en' | 'fr' | null>('language', {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/'
  })
}
