import Link from 'next/link'
import type { Experience, Lang, Project } from '@/content/types'
import { keepTogether } from '@/lib/typo'

/**
 * One card, the same on the home page and the projects page: name, tagline
 * on one line, then the stack as tags pinned to the bottom, under a cover:
 * the first screenshot, or the signature when there is none. Startups use
 * the same card and lead to their mission. The cover carries the caption of
 * its screenshot as alt, for image search; it sits outside the link, whose
 * text is the name alone.
 * Figures vary too much from one project to the next to sit side by side;
 * they live on each project's page.
 * A subgrid lines up the four rows across the cards of a row.
 */
export function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <WorkCard
      href={`/${lang}/projects/${project.slug}/`}
      slug={project.slug}
      name={project.name}
      tagline={project.tagline[lang]}
      fn={project.fn}
      stack={project.stack}
      cover={project.shots?.[0]?.file}
      coverAlt={project.shots?.[0]?.caption[lang]}
    />
  )
}

/** Une startup que je construis, dans la même carte : elle mène à sa mission. */
export function StartupCard({ exp, lang }: { exp: Experience; lang: Lang }) {
  return (
    <WorkCard
      href={`/${lang}/experience/${exp.slug}/`}
      slug={exp.slug}
      name={exp.company}
      badge={exp.role[lang]}
      tagline={(exp.pitch ?? exp.role)[lang]}
      fn={exp.fn}
      stack={exp.stack}
      cover={exp.shots?.[0]?.file}
      coverAlt={exp.shots?.[0]?.caption[lang]}
    />
  )
}

function WorkCard({
  href,
  slug,
  name,
  badge,
  tagline,
  fn,
  stack,
  cover,
  coverAlt,
}: {
  href: string
  slug: string
  name: string
  badge?: string
  tagline: string
  fn: string
  stack: readonly string[]
  cover?: string
  /** La légende de la capture : Google Images l'indexe. */
  coverAlt?: string
}) {
  return (
    <li className="row-span-4 grid grid-rows-subgrid">
      {/* Le lien ne porte que le nom : son texte est l'ancre que lisent les moteurs.
          Son ::after s'étend sur toute la carte, qui reste cliquable partout. */}
      <div className="group relative row-span-4 grid grid-rows-subgrid gap-0 rounded-panel border border-line-soft bg-ink-900 p-5 transition-colors hover:border-amber/40 has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-amber">
        {cover ? (
          <span className="card-cover relative -mx-5 -mt-5 mb-4 block aspect-[16/9] overflow-hidden rounded-t-panel border-b border-line-soft bg-ink-950">
            {/* La carte fait jusqu'à ~600 px de large, soit 1 200 px physiques sur un écran
                Retina : le navigateur prend la variante qu'il faut, jamais la miniature. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- variantes WebP générées au build, export statique */}
            <img
              src={`/shots/${slug}/${cover}-960.webp`}
              srcSet={[640, 960].map((w) => `/shots/${slug}/${cover}-${w}.webp ${w}w`).concat(`/shots/${slug}/${cover}.webp 1600w`).join(', ')}
              sizes="(min-width: 1024px) 600px, (min-width: 768px) 50vw, 100vw"
              alt={coverAlt ?? ''}
              width={640}
              height={400}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
          </span>
        ) : (
          // Sans capture, la carte montre ce que le projet est pour un développeur : sa signature.
          <span aria-hidden className="card-cover relative -mx-5 -mt-5 mb-4 grid aspect-[16/9] grid-cols-[2rem_1fr] content-center overflow-hidden rounded-t-panel border-b border-line-soft bg-ink-950 bg-[radial-gradient(70%_80%_at_80%_10%,rgb(245_167_66/0.10),transparent),radial-gradient(60%_70%_at_10%_100%,rgb(79_209_224/0.08),transparent)] py-4 pr-5 font-mono text-[12px] leading-[1.7]">
            <span className="select-none border-r border-gutter-rule pr-2 text-right text-gutter">
              1<br />2<br />3<br />4
            </span>
            <span className="pl-3">
              <span className="block text-comment">{`// ${tagline}`}</span>
              <span className="line-clamp-2 text-fg-muted">
                <span className="text-violet">export function </span>
                <span className="text-fg-bright">{fn.replace(/^function\s+/, '')}</span>
              </span>
              <span className="text-fg-muted">
                {'{ '}
                <span className="caret inline-block h-[1.1em] w-[7px] translate-y-[2px] bg-amber/80" />
                {' }'}
              </span>
            </span>
          </span>
        )}
        <span className="flex items-baseline justify-between gap-3">
          <Link
            href={href}
            className="font-mono text-[15px] text-fg-bright outline-none after:absolute after:inset-0 after:rounded-panel after:content-[''] group-hover:text-amber"
          >
            {name}
          </Link>
          {badge ? <span className="shrink-0 font-mono text-[11.5px] text-green">{badge}</span> : null}
        </span>
        <span title={tagline} className="mt-1.5 truncate text-[13px] leading-snug text-fg-muted">
          {keepTogether(tagline)}
        </span>
        <span className="mt-4 flex flex-wrap gap-1.5 self-end">
          {stack.slice(0, 4).map((item) => (
            <span key={item} className="rounded border border-amber/30 bg-amber/5 px-1.5 py-0.5 font-mono text-[11.5px] text-amber">
              {item}
            </span>
          ))}
        </span>
      </div>
    </li>
  )
}
