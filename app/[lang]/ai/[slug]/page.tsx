import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Answer } from '@/components/ui/Answer'
import { Article, Prose, Section } from '@/components/ui/Article'
import { Related } from '@/components/ui/Related'
import {
  InspectorLink,
  InspectorPanel,
  InspectorRow,
  InspectorSection,
  InspectorTags,
} from '@/components/ui/Inspector'
import { AI_TITLE } from '@/content/ai'
import { AI_TOPICS, aiTopicBySlug } from '@/content/ai-topics'
import { LANGS } from '@/content/site'
import { UI } from '@/content/ui'
import { isLang } from '@/lib/i18n'
import { aiTopicLd, breadcrumbLd, faqPageLd } from '@/lib/jsonld'
import { pageMeta } from '@/lib/seo'

export async function generateStaticParams() {
  return LANGS.flatMap((lang) => AI_TOPICS.map((t) => ({ lang, slug: t.slug })))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await params
  const topic = aiTopicBySlug(slug)
  if (!isLang(lang) || !topic) return {}
  return pageMeta({
    lang,
    path: `ai/${slug}`,
    title: topic.seoTitle[lang],
    description: topic.meta[lang],
  })
}

/* Des intertitres qu'on lit : ce sont eux qui portent les mots que l'on cherche. */
const H2 = 'mb-4 text-[1.25rem] font-semibold leading-snug tracking-[-0.01em] text-fg-bright'

export default async function AiTopicPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  const topic = aiTopicBySlug(slug)
  if (!isLang(lang) || !topic) notFound()
  const others = AI_TOPICS.filter((t) => t.slug !== topic.slug)
  const faq = topic.faq.map((item) => ({ q: item.q[lang], a: item.a[lang] }))

  return (
    <Article
      file={`ai/${topic.slug}.md`}
      eyebrow={topic.eyebrow[lang]}
      title={topic.title[lang]}
      inspector={
        <InspectorPanel title={UI.headings.inspector[lang]}>
          <InspectorSection label={UI.headings.results[lang]}>
            {topic.metrics.map((m) => (
              <InspectorRow key={m.label[lang]} label={m.label[lang]} value={m.value} />
            ))}
          </InspectorSection>
          <InspectorSection label={UI.headings.stack[lang]}>
            <InspectorTags items={topic.stack} />
          </InspectorSection>
          <InspectorSection label={UI.headings.links[lang]}>
            {topic.links.map((l) => (
              <InspectorLink lang={lang} key={l.href} href={l.href}>
                {l.label}
              </InspectorLink>
            ))}
          </InspectorSection>
        </InspectorPanel>
      }
    >
      <Answer>{topic.lead[lang]}</Answer>

      {topic.sections.map((section) => (
        <section key={section.title.en} className="mt-10 border-t border-line-soft pt-8">
          <h2 className={H2}>{section.title[lang]}</h2>
          <Prose paragraphs={section.paragraphs[lang]} />
        </section>
      ))}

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

      <Section title={UI.headings.aiTopics[lang]}>
        <ul className="space-y-2 font-mono text-[13px]">
          {others.map((t) => (
            <li key={t.slug}>
              <Link href={`/${lang}/ai/${t.slug}/`} className="text-amber hover:underline">
                {t.title[lang]} →
              </Link>
            </li>
          ))}
          <li>
            <Link href={`/${lang}/contact/`} className="text-amber hover:underline">
              {UI.contact.title[lang]} →
            </Link>
          </li>
        </ul>
      </Section>

      <Related self={`ai/${topic.slug}`} stack={topic.stack} lang={lang} />

      <p className="mt-10 border-t border-line-soft pt-6 font-mono text-[13px]">
        <Link href={`/${lang}/ai/`} className="text-amber hover:underline">
          ← {AI_TITLE[lang]}
        </Link>
      </p>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aiTopicLd(topic, lang)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(lang, faq)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbLd(lang, [
              { name: AI_TITLE[lang], path: 'ai' },
              { name: topic.title[lang], path: `ai/${topic.slug}` },
            ]),
          ),
        }}
      />
    </Article>
  )
}
