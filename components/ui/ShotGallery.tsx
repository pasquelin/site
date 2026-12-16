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
 * part que si la galerie est à l'écran, s'arrête sous le pointeur, au clavier
 * ou d'un bouton pause (WCAG 2.2.2), et ne part pas du tout pour qui a demandé
 * moins de mouvement.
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
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [still, setStill] = useState(true)
  const frame = useRef<HTMLElement>(null)
  const touchX = useRef<number | null>(null)
  const strip = useRef<HTMLDivElement>(null)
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

  const playing = count > 1 && visible && !held && !paused && !still
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => go(1), INTERVAL)
    return () => clearTimeout(timer)
  }, [playing, index, go])

  // La vignette active reste dans la bande, sans faire défiler la page.
  useEffect(() => {
    const row = strip.current
    const thumb = row?.querySelector<HTMLElement>(`[data-index="${index}"]`)
    if (!row || !thumb) return
    const left = thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2
    row.scrollTo({ left, behavior: still ? 'auto' : 'smooth' })
  }, [index, still])

  const current = shots[index]
  const src = (file: string, thumb = false) => `/shots/${slug}/${file}${thumb ? '-thumb' : ''}.webp`
  // Les variantes 640 et 960 viennent de scripts/generate-shot-sizes.ts.
  const srcSet = (file: string) =>
    `/shots/${slug}/${file}-640.webp 640w, /shots/${slug}/${file}-960.webp 960w, /shots/${slug}/${file}.webp 1600w`
  const t =
    lang === 'fr'
      ? { prev: 'Image précédente', next: 'Image suivante', pause: 'Mettre en pause le défilement', play: 'Relancer le défilement', of: 'sur', role: 'carrousel', slide: 'image' }
      : { prev: 'Previous image', next: 'Next image', pause: 'Pause the slideshow', play: 'Resume the slideshow', of: 'of', role: 'carousel', slide: 'slide' }
  const control = 'grid h-7 w-7 place-items-center rounded hover:bg-ink-800 hover:text-amber'

  return (
    <section
      ref={frame}
      aria-roledescription={t.role}
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="shot-frame overflow-hidden rounded-panel border border-line bg-editor"
    >
      {/* L'onglet d'aperçu : le fichier ouvert, sa position, de quoi passer au suivant. */}
      <div className="flex items-center gap-2 border-b border-line-soft bg-ink-900 pr-1.5 font-mono text-[12px]">
        <span className="flex min-w-0 items-center gap-2 border-t-2 border-amber bg-editor px-3 py-2 text-fg-bright">
          <span aria-hidden className="h-2 w-2 shrink-0 rounded-sm bg-cyan/70" />
          <span className="truncate">
            <span className="text-fg-muted">shots/</span>
            {current.file}.webp
          </span>
        </span>
        {count > 1 ? (
          <span className="ml-auto flex shrink-0 items-center gap-0.5 text-fg-muted">
            <span className="mr-1 tabular-nums" aria-hidden>
              {index + 1}/{count}
            </span>
            {still ? null : (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? t.play : t.pause}
                aria-pressed={paused}
                className={control}
              >
                <span aria-hidden>{paused ? '▶' : '❚❚'}</span>
              </button>
            )}
            <button type="button" onClick={() => go(-1)} aria-label={t.prev} className={control}>
              <span aria-hidden>‹</span>
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.next} className={control}>
              <span aria-hidden>›</span>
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
            srcSet={srcSet(shot.file)}
            // La colonne de lecture plafonne vers 760 px ; en dessous, pleine largeur.
            sizes="(min-width: 1280px) 760px, (min-width: 768px) 90vw, 100vw"
            alt={shot.caption[lang]}
            width={1600}
            height={1000}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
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

        {/* Annoncée quand on change d'image soi-même, pas à chaque tour du défilement. */}
        <p
          aria-live={playing ? 'off' : 'polite'}
          aria-atomic
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-transparent px-3 pb-2.5 pt-10 font-mono text-[12px] leading-snug text-comment sm:px-4 sm:pb-3 sm:text-[12.5px]"
        >
          <span className="sr-only">
            {t.slide} {index + 1} {t.of} {count} :{' '}
          </span>
          <span aria-hidden className="text-comment-mark">
            {'// '}
          </span>
          {current.caption[lang]}
        </p>

        {playing ? (
          <span key={`bar-${index}`} aria-hidden className="shot-progress absolute bottom-0 left-0 h-[2px] bg-amber" />
        ) : null}
      </div>

      {count > 1 ? (
        // Une seule ligne qui glisse au doigt, calée vignette par vignette.
        <div
          ref={strip}
          className="shot-strip flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-smooth border-t border-line-soft bg-ink-900 p-2"
        >
          {shots.map((shot, i) => (
            <button
              key={shot.file}
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index}
              data-index={i}
              className={`relative aspect-[16/10] w-24 shrink-0 snap-start overflow-hidden rounded border transition-[opacity,border-color,box-shadow] duration-300 sm:w-28 ${
                i === index
                  ? 'border-amber shadow-[0_0_0_1px_var(--color-amber),0_0_18px_-4px_var(--color-amber)]'
                  : 'border-line-soft opacity-60 hover:border-line hover:opacity-100 focus-visible:opacity-100'
              }`}
            >
              {/* Le bouton tire son nom de l'alt de sa miniature : une seule source, lue par
                  les lecteurs d'écran comme par les moteurs d'images. */}
              {/* eslint-disable-next-line @next/next/no-img-element -- miniature déjà réduite */}
              <img
                src={src(shot.file, true)}
                alt={shot.caption[lang]}
                width={320}
                height={200}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  )
}
