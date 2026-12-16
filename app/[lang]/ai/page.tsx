import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Answer } from '@/components/ui/Answer'
import { Article, Section } from '@/components/ui/Article'
import {
  InspectorLink,
  InspectorPanel,
  InspectorRow,
  InspectorSection,
} from '@/components/ui/Inspector'
import { SourceSection } from '@/components/ui/SourceSection'
import { AI_AT_WORK, AI_BODY, AI_CODE, AI_LEAD, AI_META, AI_METRICS, AI_PRINCIPLES, AI_SEO_TITLE, AI_TITLE } from '@/content/ai'
import { AI_TOPICS } from '@/content/ai-topics'
import { LANGS } from '@/content/site'
import { UI } from '@/content/ui'
import { isLang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'
import { breadcrumbLd, collectionLd } from '@/lib/jsonld'

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  return pageMeta({ lang, path: 'ai', title: AI_SEO_TITLE[lang], description: AI_META[lang] })
}

export default async function AiPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  return (
    <Article
      file="ai.md"
      title={AI_TITLE[lang]}
      inspector={
        <InspectorPanel title={UI.headings.inspector[lang]}>
          <InspectorSection label={UI.headings.results[lang]}>
            {AI_METRICS.map((m) => (
              <InspectorRow key={m.label[lang]} label={m.label[lang]} value={m.value} />
            ))}
          </InspectorSection>
          <InspectorSection label={UI.headings.links[lang]}>
            <InspectorLink lang={lang} href="https://github.com/pasquelin/AIDesktopStudio">
              AI Desktop Studio
            </InspectorLink>
            <InspectorLink lang={lang} href="https://github.com/pasquelin/ai-desktop-studio-finetuning">
              Fine-tuning
            </InspectorLink>
            <InspectorLink lang={lang} href="https://github.com/pasquelin/Trillion3D-editor">
              Trillion3D Editor
            </InspectorLink>
          </InspectorSection>
        </InspectorPanel>
      }
    >
      <div className="space-y-8">
        <Answer>{AI_LEAD[lang]}</Answer>
        <SourceSection
          signature="function driveWithAgents(studio: DesktopStudio): AgentSurface"
          docTitle={AI_TITLE[lang]}
          paragraphs={AI_BODY[lang]}
          code={AI_CODE}
          metrics={AI_METRICS}
          stack={['MCP', 'WebMCP', 'UTCP', 'Qwen', 'LoRA', 'MLX', 'Ollama', 'llama.cpp', 'Electron', 'TypeScript', 'Rust']}
          lang={lang}
          scene="mcpConstellation"
        />
      </div>

      {/* Le point d'entrée vers chaque expertise : un lien par recherche visée. */}
      <section className="mt-10 border-t border-line-soft pt-8">
        <h2 className="mb-5 text-[1.25rem] font-semibold leading-snug tracking-[-0.01em] text-fg-bright">
          {UI.headings.aiTopics[lang]}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {AI_TOPICS.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/${lang}/ai/${t.slug}/`}
                className="block h-full rounded border border-line-soft p-4 transition-colors hover:border-amber/50 hover:bg-ink-900/60"
              >
                <h3 className="mb-2 text-[15px] font-medium leading-snug text-fg-bright">{t.title[lang]}</h3>
                <p className="text-[13px] leading-relaxed text-fg-muted">{t.eyebrow[lang]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Section title={AI_AT_WORK.title[lang]}>
        <p className="measure mb-4 text-[15px] leading-[1.7] text-fg">{AI_AT_WORK.intro[lang]}</p>
        <ul className="measure space-y-3 text-[15px] leading-[1.7] text-fg">
          {AI_AT_WORK.points[lang].map((point) => (
            <li key={point.slice(0, 30)} className="border-l-2 border-cyan/40 pl-4">
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={UI.headings.doctrine[lang]}>
        <ul data-rm-target="ai" className="measure space-y-3 text-[15px] leading-[1.7] text-fg">
          {AI_PRINCIPLES[lang].map((p) => (
            <li key={p.slice(0, 30)} className="border-l-2 border-cyan/40 pl-4">
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Link href={`/${lang}/projects/ai-desktop-studio/`} className="font-mono text-[13px] text-amber hover:underline">
          AI Desktop Studio →
        </Link>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd(
            lang,
            'ai',
            AI_SEO_TITLE[lang],
            AI_META[lang],
            AI_TOPICS.map((t) => ({ name: t.seoTitle[lang], path: `ai/${t.slug}` })),
          )) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(lang, [{ name: AI_TITLE[lang], path: 'ai' }])) }} />
    </Article>
  )
}
