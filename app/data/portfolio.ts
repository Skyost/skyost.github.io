import type { Component } from 'vue'
import { FolderKey, Radio, Star } from '@lucide/vue'
import { siAppstore, siBluesky, siDart, siGithub, siGoogleplay, siKofi, siPaypal, siX } from 'simple-icons'

export const categories = ['all', 'apps', 'education', 'games'] as const
export type Category = typeof categories[number]

interface Project {
  id: string
  name: string
  url: string
  logo: string
  accent: string
  pattern: 'rings' | 'checks' | 'stars' | 'stripes' | 'graph'
  categories: Exclude<Category, 'all'>[]
  stores?: { name: string, url: string }[]
}

interface Library {
  id: string
  name: string
  package: string
  icon: Component
}

export const projects: Project[] = [
  {
    id: 'focale',
    name: 'Focale',
    url: 'https://focale-editor.app/',
    logo: 'focale.svg',
    accent: '#516e9a',
    pattern: 'rings',
    categories: ['apps'],
    stores: [
      { name: 'App Store', url: 'https://apps.apple.com/app/id6819044826' },
      { name: 'Microsoft Store', url: 'https://www.microsoft.com/store/apps/9NTBHV06W242' },
      { name: 'Snap Store', url: 'https://snapcraft.io/focale' }
    ]
  },
  {
    id: 'cafe',
    name: 'Café Latte',
    url: 'https://cafe-latte.fr/',
    logo: 'cafe-latte.svg',
    accent: '#a57140',
    pattern: 'checks',
    categories: ['apps', 'education']
  },
  {
    id: 'werewolf',
    name: 'Mobile Werewolf',
    url: 'https://werewolf.skyost.eu/',
    logo: 'werewolf.webp',
    accent: '#736d88',
    pattern: 'stars',
    categories: ['games'],
    stores: [
      { name: 'App Store', url: 'https://apps.apple.com/app/id1504559806' },
      { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=fr.skyost.werewolf' }
    ]
  },
  {
    id: 'authenticator',
    name: 'Open Authenticator',
    url: 'https://openauthenticator.app/',
    logo: 'authenticator.svg',
    accent: '#38844d',
    pattern: 'stripes',
    categories: ['apps'],
    stores: [
      { name: 'App Store', url: 'https://apps.apple.com/app/id6479272927' },
      { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=app.openauthenticator' },
      { name: 'Microsoft Store', url: 'https://www.microsoft.com/store/apps/9PB8HFZFKLT4' },
      { name: 'Snap Store', url: 'https://snapcraft.io/openauthenticator' }
    ]
  },
  {
    id: 'maths',
    name: 'Mes cours de maths',
    url: 'https://mes-cours-de-maths.fr/',
    logo: 'maths.svg',
    accent: '#66869d',
    pattern: 'graph',
    categories: ['education']
  }
]

export const libraries: Library[] = [
  { id: 'bonsoir', name: 'Bonsoir', package: 'bonsoir', icon: Radio },
  { id: 'rate', name: 'Rate My App', package: 'rate_my_app', icon: Star },
  { id: 'storage', name: 'Simple Secure Storage', package: 'simple_secure_storage', icon: FolderKey }
]

export const pubDev = { url: 'https://pub.dev/publishers/skyost.eu/packages', icon: siDart.path }

export const github = { url: 'https://github.com/Skyost', icon: siGithub.path }

export const supportLinks = {
  paypal: { name: 'PayPal', url: 'https://paypal.me/Skyost', icon: siPaypal.path },
  kofi: { name: 'Ko-fi', url: 'https://ko-fi.com/Skyost', icon: siKofi.path }
}

// simple-icons has no LinkedIn logo, so this one is drawn by hand.
const linkedInIcon = 'M3.5 9h3.6v11.5H3.5zM5.3 3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM9.4 9h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3H17v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4z'

export const profiles = [
  { name: 'GitHub', ...github },
  { name: 'Bluesky', url: 'https://bsky.app/profile/skyost.bsky.social', icon: siBluesky.path },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/hugodelaunay/', icon: linkedInIcon },
  { name: 'X', url: 'https://x.com/Skyost', icon: siX.path },
  { name: 'Google Play', url: 'https://play.google.com/store/apps/dev?id=9192910026538664281', icon: siGoogleplay.path },
  { name: 'App Store', url: 'https://apps.apple.com/developer/id1456648264', icon: siAppstore.path }
]
