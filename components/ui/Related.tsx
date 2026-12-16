import Link from 'next/link'
import { EXPERIENCE } from '@/content/experience'
import { PROJECTS } from '@/content/projects'
import type { Lang } from '@/content/types'
import { UI } from '@/content/ui'

interface Entry {
  readonly key: string
  readonly path: string
  readonly name: string
  readonly line: string
  readonly stack: readonly string[]
}

const pool = (lang: Lang): Entry[] => [
  ...EXPERIENCE.map((e) => ({
    key: `experience/${e.slug}`,
    path: `experience/${e.slug}`,
    name: e.company,
    line: e.role[lang],
    stack: e.stack,
  })),
  ...PROJECTS.map((p) => ({
    key: `projects/${p.slug}`,
    path: `projects/${p.slug}`,
    name: p.name,
    line: p.tagline[lang],
    stack: p.stack,
  })),
]

/**
 * Le bas d'une fiche : trois fiches voisines, puis l'appel au contact.
 *
 * Les voisines sont celles qui partagent le plus de technologies avec la
 * page, calculées ici plutôt que tenues à la main : une liste écrite se
 * périme à la première mission ajoutée. Chaque fiche reçoit ainsi des liens
 * depuis ses proches, et le lecteur convaincu trouve la suite sans remonter.
 */
export function Related({ self, stack, lang }: { self: string; stack: readonly string[]; lang: Lang }) {
  const mine = new Set(stack.map((s) => s.toLowerCase()))
  const near = pool(lang)
    .filter((e) => e.key !== self)
    .map((e, order) => ({ e, order, score: e.stack.filter((s) => mine.has(s.toLowerCase())).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, 3)
    .map((x) => x.e)

  return (
    <section aria-labelledby="related" className="mt-12 border-t border-line-soft pt-8">
      {near.length > 0 ? (
        <>
          <h2 id="related" className="mb-4 font-mono text-[12px] text-fg-muted">
            {UI.headings.related[lang]}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {near.map((e) => (
              <li key={e.key}>
                <Link
                  href={`/${lang}/${e.path}/`}
                  className="block h-full rounded-panel border border-line-soft bg-ink-900 p-4 transition-colors hover:border-amber/40"
                >
                  <span className="block font-mono text-[14px] text-fg-bright">{e.name}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-fg-muted">{e.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <h2 id="related" className="sr-only">
          {UI.contact.title[lang]}
        </h2>
      )}
      <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-[15px] text-fg">{UI.contact.ctaLead[lang]}</span>
        <Link
          href={`/${lang}/contact/`}
          className="inline-flex min-h-6 items-center rounded border border-amber/50 px-3 py-1.5 font-mono text-[13px] text-amber transition-colors hover:bg-amber/10"
        >
          {UI.contact.title[lang]} →
        </Link>
      </p>
    </section>
  )
}
