import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Article, Prose, Section } from '@/components/ui/Article'
import { PRIVACY, PRIVACY_PATH, PRIVACY_SECTIONS, PRIVACY_UPDATED } from '@/content/privacy'
import { LANGS } from '@/content/site'
import { UI } from '@/content/ui'
import { isLang } from '@/lib/i18n'
import { breadcrumbLd } from '@/lib/jsonld'
import { pageMeta } from '@/lib/seo'

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  return pageMeta({ lang, path: PRIVACY_PATH, title: PRIVACY.title[lang], description: PRIVACY.description[lang] })
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  return (
    <Article file="privacy.md" title={PRIVACY.title[lang]}>
      <Prose paragraphs={[PRIVACY.intro[lang]]} />
      {PRIVACY_SECTIONS.map((section) => (
        <Section key={section.id} id={section.id} title={section.title[lang]}>
          <Prose paragraphs={section.paragraphs[lang]} />
          {section.links?.map((link) => (
            <p key={link.href} className="mt-4 text-[14px]">
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-amber underline underline-offset-4">
                {link.label[lang]}
                <span className="sr-only"> {UI.actions.newTab[lang]}</span>
              </a>
            </p>
          ))}
        </Section>
      ))}
      <p className="mt-10 text-[13px] text-fg-muted">
        {PRIVACY.updated[lang]}{' '}
        <time dateTime={PRIVACY_UPDATED}>
          {new Date(PRIVACY_UPDATED).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' })}
        </time>
      </p>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(lang, [{ name: PRIVACY.title[lang], path: PRIVACY_PATH }])) }}
      />
    </Article>
  )
}
