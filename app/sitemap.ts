import type { MetadataRoute } from 'next'
import { AI_TOPICS } from '@/content/ai-topics'
import { EXPERIENCE } from '@/content/experience'
import { NAV } from '@/content/nav'
import { PRIVACY_PATH } from '@/content/privacy'
import { PROJECTS } from '@/content/projects'
import { LANGS, SITE_URL } from '@/content/site'
import type { Lang } from '@/content/types'
import { LASTMOD as lastmod } from '@/lib/lastmod'

const url = (lang: Lang, path: string) =>
  path ? `${SITE_URL}/${lang}/${path}/` : `${SITE_URL}/${lang}/`

/**
 * Every page, in every language, each declaring its counterpart.
 *
 * Les dates viennent de l'historique git (`lib/lastmod.ts`), jamais du build :
 * un moteur qui voit tout un site se prétendre modifié en bloc à chaque
 * déploiement cesse de croire le champ.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...NAV.map((n) => n.path),
    PRIVACY_PATH,
    ...EXPERIENCE.map((e) => `experience/${e.slug}`),
    ...PROJECTS.map((p) => `projects/${p.slug}`),
    ...AI_TOPICS.map((t) => `ai/${t.slug}`),
  ]

  return LANGS.flatMap((lang) =>
    paths.map((path) => ({
      url: url(lang, path),
      ...(lastmod[path] ? { lastModified: new Date(lastmod[path]) } : {}),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(LANGS.map((l) => [l, url(l, path)])),
          'x-default': url('fr', path),
        },
      },
    })),
  )
}

export const dynamic = 'force-static'
