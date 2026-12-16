import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Article } from '@/components/ui/Article'
import { ProjectCard, StartupCard } from '@/components/ui/ProjectCard'
import { STARTUPS } from '@/content/experience'
import { PROJECTS } from '@/content/projects'
import { LANGS } from '@/content/site'
import { THREE_D } from '@/content/three-d'
import { UI } from '@/content/ui'
import { isLang } from '@/lib/i18n'
import { pageMeta } from '@/lib/seo'
import { breadcrumbLd, collectionLd } from '@/lib/jsonld'

const HEADING = 'mb-3 text-[1.25rem] font-semibold leading-snug tracking-[-0.01em] text-fg-bright'

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  return pageMeta({
    lang,
    path: 'projects',
    title: UI.meta.projectsTitle[lang],
    description: UI.meta.projectsDescription[lang],
  })
}

export default async function ProjectsIndex({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  return (
    <Article file="projects/" title={UI.headings.projectsPage[lang]}>
      <section aria-labelledby="startups">
        <h2 id="startups" className={HEADING}>
          {UI.headings.startups[lang]}
        </h2>
        <p className="measure text-[15px] leading-[1.7] text-fg">{UI.meta.startupsIntro[lang]}</p>
        <ul className="mt-6 grid gap-x-3 gap-y-3 sm:grid-cols-2">
          {STARTUPS.map((e) => (
            <StartupCard key={e.slug} exp={e} lang={lang} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="personal" className="mt-14">
        <h2 id="personal" className={HEADING}>
          {UI.headings.projects[lang]}
        </h2>
        <p className="measure text-[15px] leading-[1.7] text-fg">{UI.meta.projectsIntro[lang]}</p>
        <p className="mt-3 font-mono text-[13px]">
          <Link href={`/${lang}/3d/`} className="text-amber hover:underline">
            {THREE_D.title[lang]} →
          </Link>
        </p>
        <ul data-rm-target="projects" className="mt-6 grid gap-x-3 gap-y-3 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} project={p} lang={lang} />
          ))}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd(lang, 'projects', UI.meta.projectsTitle[lang], UI.meta.projectsDescription[lang], [
            ...STARTUPS.map((e) => ({ name: e.seoTitle?.[lang] ?? e.company, path: `experience/${e.slug}` })),
            ...PROJECTS.map((p) => ({ name: p.seoTitle?.[lang] ?? p.name, path: `projects/${p.slug}` })),
          ])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(lang, [{ name: UI.headings.projectsPage[lang], path: 'projects' }])) }} />
    </Article>
  )
}
