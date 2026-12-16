import Link from 'next/link'
import type { Lang, Project } from '@/content/types'
import { keepTogether } from '@/lib/typo'

/**
 * One card, the same on the home page and the projects page: name, tagline
 * on one line, then the stack as tags pinned to the bottom, under a cover:
 * the project's first screenshot, or its signature when it has none. Figures vary too much from one
 * project to the next to sit side by side; they live on each project's page.
 * A subgrid lines up the four rows across the cards of a row.
 */
export function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const cover = project.shots?.[0]
  return (
    <li className="row-span-4 grid grid-rows-subgrid">
      <Link
        href={`/${lang}/projects/${project.slug}/`}
        className="group row-span-4 grid grid-rows-subgrid gap-0 rounded-panel border border-line-soft bg-ink-900 p-5 transition-colors hover:border-amber/40"
      >
        {cover ? (
          <span className="card-cover relative -mx-5 -mt-5 mb-4 block aspect-[16/9] overflow-hidden rounded-t-panel border-b border-line-soft bg-ink-950">
            {/* eslint-disable-next-line @next/next/no-img-element -- miniature WebP déjà réduite, export statique */}
            <img src={`/shots/${project.slug}/${cover.file}-thumb.webp`} alt={cover.caption[lang]} width={640} height={400} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
          </span>
        ) : (
          // Sans capture, la carte montre ce que le projet est pour un développeur : sa signature.
          <span aria-hidden className="card-cover relative -mx-5 -mt-5 mb-4 grid aspect-[16/9] grid-cols-[2rem_1fr] content-center overflow-hidden rounded-t-panel border-b border-line-soft bg-ink-950 bg-[radial-gradient(70%_80%_at_80%_10%,rgb(245_167_66/0.10),transparent),radial-gradient(60%_70%_at_10%_100%,rgb(79_209_224/0.08),transparent)] py-4 pr-5 font-mono text-[12px] leading-[1.7]">
            <span className="select-none border-r border-gutter-rule pr-2 text-right text-gutter">
              1<br />2<br />3<br />4
            </span>
            <span className="pl-3">
              <span className="block text-comment">{`// ${project.tagline[lang]}`}</span>
              <span className="line-clamp-2 text-fg-muted">
                <span className="text-violet">export function </span>
                <span className="text-fg-bright">{project.fn.replace(/^function\s+/, '')}</span>
              </span>
              <span className="text-fg-muted">
                {'{ '}
                <span className="caret inline-block h-[1.1em] w-[7px] translate-y-[2px] bg-amber/80" />
                {' }'}
              </span>
            </span>
          </span>
        )}
        <span className="font-mono text-[15px] text-fg-bright group-hover:text-amber">{project.name}</span>
        <span title={project.tagline[lang]} className="mt-1.5 truncate text-[13px] leading-snug text-fg-muted">
          {keepTogether(project.tagline[lang])}
        </span>
        <span className="mt-4 flex flex-wrap gap-1.5 self-end">
          {project.stack.slice(0, 4).map((item) => (
            <span key={item} className="rounded border border-amber/30 bg-amber/5 px-1.5 py-0.5 font-mono text-[11.5px] text-amber">
              {item}
            </span>
          ))}
        </span>
      </Link>
    </li>
  )
}
