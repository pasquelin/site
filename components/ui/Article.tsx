'use client'

import { useIde } from '@/components/ide/ide-context'
import type { ReactNode } from 'react'

/**
 * The page frame.
 *
 * The prose inside is the real content and it is present in the HTML no
 * matter which mode is active; `dev` only adds the editor's furniture around
 * it. Nothing a crawler or a non-technical reader needs is behind the toggle.
 */
export function Article({
  file,
  eyebrow,
  logo,
  title,
  subtitle,
  inspector,
  children,
}: {
  file: string
  eyebrow?: string
  /** The company's logo, right of the eyebrow and title, on a mission page. */
  logo?: ReactNode
  title: string
  /** Ce que la page dit du titre : le rôle d'une mission, l'accroche d'un
   *  projet. Il fait partie du h1, sur sa propre ligne, pour que le titre
   *  principal porte la requête et pas seulement un nom propre. */
  subtitle?: string
  /** Facts panel. One grid cell: a sticky right column on wide screens, and
   *  the block right after the prose on everything narrower. */
  inspector?: ReactNode
  children: ReactNode
}) {
  const { mode } = useIde()

  return (
    <div
      className={`mx-auto w-full px-5 py-8 sm:px-8 sm:py-12 ${
        inspector ? 'max-w-6xl xl:grid xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-8' : 'max-w-4xl'
      }`}
    >
      <article className="min-w-0">
        <header className="mb-8">
        {mode === 'dev' ? (
          <p aria-hidden className="mb-5 font-mono text-[12px] text-fg-muted">
            <span className="text-comment-mark">~/pasquelin/</span>
            {file}
          </p>
        ) : null}
        {eyebrow ? (
          <p className="mb-2 text-[13px] text-fg-muted">{eyebrow}</p>
        ) : null}
        {/* Le logo se tient à droite du nom, centré sur la hauteur du titre. */}
        <div className="flex items-center justify-between gap-6">
          <h1 className="min-w-0 text-balance text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-fg-bright sm:text-[2.4rem]">
            {title}
            {subtitle ? (
              <>
                <span className="sr-only"> — </span>
                <span className="mt-2 block text-[1.15rem] font-normal leading-snug tracking-normal text-fg sm:text-[1.35rem]">
                  {subtitle}
                </span>
              </>
            ) : null}
          </h1>
          {logo ? <div className="flex shrink-0 justify-end">{logo}</div> : null}
        </div>
      </header>
        {children}
      </article>

      {inspector ? (
        <aside className="mt-10 xl:mt-0 xl:sticky xl:top-4 xl:self-start">{inspector}</aside>
      ) : null}
    </div>
  )
}

export function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="measure space-y-4 text-[15px] leading-[1.72] text-fg">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  )
}

export function Section({ title, id, children }: { title?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-20 border-t border-line-soft pt-8">
      {title ? (
        <h2 className="mb-4 font-mono text-[12px] text-fg-muted">{title}</h2>
      ) : null}
      {children}
    </section>
  )
}
