'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Lang, Shot } from '@/content/types'

const INTERVAL = 6000

/**
 * La galerie d'un projet, présentée comme l'aperçu d'image d'un éditeur :
 * un onglet au nom du fichier, un compteur, les miniatures en bande.
 *
 * Toutes les images sont dans le HTML, avec leur texte alternatif : un moteur
 * d'images les indexe sans exécuter une ligne de JavaScript. Le défilement ne
 * part que si la galerie est à l'écran, s'arrête sous le pointeur ou au
 * clavier, et ne part pas du tout pour qui a demandé moins de mouvement.
 */
export function ShotGallery({
  slug,
  shots,
  lang,
  label,
}: {
  slug: string
  shots: readonly Shot[]
  lang: Lang
  label: string
}) {
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const [visible, setVisible] = useState(false)
  const [still, setStill] = useState(true)
  const frame = useRef<HTMLElement>(null)
  const touchX = useRef<number | null>(null)
  const count = shots.length
  const go = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setStill(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const playing = count > 1 && visible && !held && !still
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => go(1), INTERVAL)
    return () => clearTimeout(timer)
  }, [playing, index, go])

  const current = shots[index]
  const src = (file: string, thumb = false) => `/shots/${slug}/${file}${thumb ? '-thumb' : ''}.webp`
  const prev = lang === 'fr' ? 'Image précédente' : 'Previous image'
  const next = lang === 'fr' ? 'Image suivante' : 'Next image'

  return (
    <figure
      ref={frame}
      role="region"
      aria-roledescription={lang === 'fr' ? 'carrousel' : 'carousel'}
      aria-label={label}
      tabIndex={0}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="shot-frame group/shots overflow-hidden rounded-panel border border-line bg-editor outline-none focus-visible:border-amber/60"
    >
      {/* L'onglet d'aperçu : le fichier ouvert, sa position, de quoi passer au suivant. */}
      <div className="flex items-center gap-3 border-b border-line-soft bg-ink-900 pr-2 font-mono text-[12px]">
        <span className="flex min-w-0 items-center gap-2 border-t-2 border-amber bg-editor px-3 py-2 text-fg-bright">
          <span aria-hidden className="h-2 w-2 shrink-0 rounded-sm bg-cyan/70" />
          <span className="truncate">
            <span className="text-fg-muted">shots/</span>
            {current.file}.webp
          </span>
        </span>
        {count > 1 ? (
          <span className="ml-auto flex shrink-0 items-center gap-1 text-fg-muted">
            <span className="tabular-nums" aria-live="polite">
              {index + 1}/{count}
            </span>
            <button type="button" onClick={() => go(-1)} aria-label={prev} className="rounded px-1.5 py-0.5 hover:bg-ink-800 hover:text-amber">
              ‹
            </button>
            <button type="button" onClick={() => go(1)} aria-label={next} className="rounded px-1.5 py-0.5 hover:bg-ink-800 hover:text-amber">
              ›
            </button>
          </span>
        ) : null}
      </div>

      <div
        className="relative aspect-[16/10] overflow-hidden bg-ink-950"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        {shots.map((shot, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- export statique, images déjà optimisées en WebP
          <img
            key={shot.file}
            src={src(shot.file)}
            alt={shot.caption[lang]}
            width={1600}
            height={1000}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            aria-hidden={i !== index}
            className={`shot-img absolute inset-0 h-full w-full object-cover ${i === index ? 'shot-img-active' : ''}`}
          />
        ))}

        {/* Le verre de l'écran : trame, vignette, coins de viseur. Rien qui cache l'image. */}
        <div aria-hidden className="shot-glass pointer-events-none absolute inset-0" />
        <span aria-hidden className="shot-corner left-3 top-3 border-l border-t" />
        <span aria-hidden className="shot-corner right-3 top-3 border-r border-t" />
        <span aria-hidden className="shot-corner bottom-3 left-3 border-b border-l" />
        <span aria-hidden className="shot-corner bottom-3 right-3 border-b border-r" />
        <span key={`sweep-${index}`} aria-hidden className="shot-sweep pointer-events-none absolute inset-y-0 w-1/3" />

        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/95 via-ink-950/60 to-transparent px-4 pb-3 pt-10 font-mono text-[12.5px] leading-snug text-comment">
          <span className="text-comment-mark">{'// '}</span>
          {current.caption[lang]}
        </figcaption>

        {playing ? (
          <span key={`bar-${index}`} aria-hidden className="shot-progress absolute bottom-0 left-0 h-[2px] bg-amber" />
        ) : null}
      </div>

      {count > 1 ? (
        <div className="flex gap-2 overflow-x-auto border-t border-line-soft bg-ink-900 p-2">
          {shots.map((shot, i) => (
            <button
              key={shot.file}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={shot.caption[lang]}
              aria-current={i === index}
              className={`relative aspect-[16/10] w-20 shrink-0 overflow-hidden rounded border transition-all duration-300 sm:w-24 ${
                i === index
                  ? 'border-amber shadow-[0_0_0_1px_var(--color-amber),0_0_18px_-4px_var(--color-amber)]'
                  : 'border-line-soft opacity-55 hover:border-line hover:opacity-100'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- miniature déjà réduite */}
              <img src={src(shot.file, true)} alt="" width={640} height={400} decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </figure>
  )
}
