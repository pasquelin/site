import type { Metadata } from 'next'
import { LANGS, PERSON, SITE_URL } from '@/content/site'
import type { Lang } from '@/content/types'
import { LASTMOD } from './lastmod'

/** Absolute URL for a language-prefixed path. */
export const abs = (lang: Lang, path = ''): string => {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return clean ? `${SITE_URL}/${lang}/${clean}/` : `${SITE_URL}/${lang}/`
}

interface PageMetaInput {
  readonly lang: Lang
  /** Path without the language segment, e.g. `experience/tf1-mytf1`. */
  readonly path?: string
  readonly title: string
  readonly description: string
}

/**
 * Canonical plus a complete `hreflang` set on every page. Search engines and
 * language models both use these to work out that the French and English
 * pages are one document, not two competing ones.
 */
/** La carte de partage de la page, produite par scripts/generate-og.ts (même règle de nom). */
export const ogImageUrl = (lang: Lang, path = ''): string => {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return clean ? `${SITE_URL}/og/${lang}/${clean.replace(/\//g, '-')}.jpg` : `${SITE_URL}/og/${lang}/index.png`
}

export function pageMeta({ lang, path = '', title, description }: PageMetaInput): Metadata {
  const url = abs(lang, path)
  // `fr` et non `fr-FR` : le français vise aussi la Suisse romande et la Belgique.
  const languages = Object.fromEntries(LANGS.map((l) => [l, abs(l, path)]))
  const image = { url: ogImageUrl(lang, path), width: 1200, height: 630, alt: title }
  const [firstName, ...rest] = PERSON.name.split(' ')
  const modified = LASTMOD[path.replace(/^\/+|\/+$/g, '')]

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, 'x-default': abs('fr', path) },
    },
    openGraph: {
      // L'accueil est le profil ; les autres pages sont des articles qui en parlent.
      ...(path
        ? { type: 'article' as const, ...(modified ? { modifiedTime: modified } : {}), authors: [abs(lang)] }
        : { type: 'profile' as const, firstName, lastName: rest.join(' '), username: 'wubart' }),
      url,
      title,
      description,
      siteName: PERSON.name,
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => (l === 'fr' ? 'fr_FR' : 'en_US')),
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@wubart',
      creator: '@wubart',
      title,
      description,
      images: [image],
    },
  }
}
