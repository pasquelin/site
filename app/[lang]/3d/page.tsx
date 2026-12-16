import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Answer } from '@/components/ui/Answer'
import { Article, Prose, Section } from '@/components/ui/Article'
import {
  InspectorLink,
  InspectorPanel,
  InspectorRow,
  InspectorSection,
  InspectorTags,
} from '@/components/ui/Inspector'
import { PROJECTS } from '@/content/projects'
import { LANGS } from '@/content/site'
import { THREE_D, THREE_D_PROJECTS } from '@/content/three-d'
import { UI } from '@/content/ui'
import { isLang } from '@/lib/i18n'
import { aiTopicLd, breadcrumbLd, faqPageLd } from '@/lib/jsonld'
import { pageMeta } from '@/lib/seo'

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  return pageMeta({ lang, path: '3d', title: THREE_D.seoTitle[lang], description: THREE_D.meta[lang] })
}

const H2 = 'mb-4 text-[1.25rem] font-semibold leading-snug tracking-[-0.01em] text-fg-bright'

/** La page pivot de la 3D temps réel : elle rassemble et relie les fiches qui la prouvent. */
export default async function ThreeDPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = THREE_D
  const faq = t.faq.map((item) => ({ q: item.q[lang], a: item.a[lang] }))
  const projects = THREE_D_PROJECTS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter((p) => p !== undefined)

  return (
    <Article
      file="3d.md"
      eyebrow={t.eyebrow[lang]}
      title={t.title[lang]}
      inspector={
        <InspectorPanel title={UI.headings.inspector[lang]}>
          <InspectorSection label={UI.headings.results[lang]}>
            {t.metrics.map((m) => (
              <InspectorRow key={m.label[lang]} label={m.label[lang]} value={m.value} />
            ))}
          </InspectorSection>
          <InspectorSection label={UI.headings.stack[lang]}>
            <InspectorTags items={t.stack} />
          </InspectorSection>
          <InspectorSection label={UI.headings.links[lang]}>
            {t.links.map((l) => (
              <InspectorLink lang={lang} key={l.href} href={l.href}>
                {l.label}
              </InspectorLink>
            ))}
          </InspectorSection>
        </InspectorPanel>
      }
    >
      <Answer>{t.lead[lang]}</Answer>

      {t.sections.map((section) => (
        <section key={section.title.en} className="mt-10 border-t border-line-soft pt-8">
          <h2 className={H2}>{section.title[lang]}</h2>
          <Prose paragraphs={section.paragraphs[lang]} />
        </section>
      ))}

      {/* Les fiches qui prouvent chaque paragraphe : un lien par projet. */}
      <section className="mt-10 border-t border-line-soft pt-8">
        <h2 className={H2}>{UI.headings.projectsPage[lang]}</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/${lang}/projects/${p.slug}/`}
                className="block h-full rounded border border-line-soft p-4 transition-colors hover:border-amber/50 hover:bg-ink-900/60"
              >
                <h3 className="mb-2 text-[15px] font-medium leading-snug text-fg-bright">{p.name}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted">{p.tagline[lang]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-line-soft pt-8">
        <h2 className={H2}>{UI.headings.faq[lang]}</h2>
        <dl className="measure space-y-6">
          {faq.map((item) => (
            <div key={item.q}>
              <dt className="mb-1.5 text-[15px] font-medium text-fg-bright">{item.q}</dt>
              <dd className="text-[15px] leading-[1.7] text-fg">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section>
        <ul className="space-y-2 font-mono text-[13px]">
          <li>
            <Link href={`/${lang}/experience/business-lab/`} className="text-amber hover:underline">
              Business Lab →
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/contact/`} className="text-amber hover:underline">
              {UI.contact.title[lang]} →
            </Link>
          </li>
        </ul>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aiTopicLd(t, lang, '3d')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(lang, faq)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(lang, [{ name: t.title[lang], path: '3d' }])) }}
      />
    </Article>
  )
}
