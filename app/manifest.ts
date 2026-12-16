import type { MetadataRoute } from 'next'
import { HEADLINE } from '@/content/profile'
import { PERSON } from '@/content/site'

/** Nom, icônes et couleurs quand la page est épinglée sur un écran d'accueil. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.name} | ${HEADLINE.fr}`,
    short_name: PERSON.name,
    description: HEADLINE.fr,
    start_url: '/fr/',
    scope: '/',
    display: 'standalone',
    lang: 'fr',
    background_color: '#080a0e',
    theme_color: '#080a0e',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}

export const dynamic = 'force-static'
