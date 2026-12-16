import type { Metadata } from 'next'
import { IBM_Plex_Mono, Instrument_Sans } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const mono = IBM_Plex_Mono({ variable: '--font-plex-mono', subsets: ['latin'], weight: ['400', '500'], display: 'swap' })
const sans = Instrument_Sans({ variable: '--font-instrument', subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Page introuvable · Page not found | Alban Pasquelin',
  description: "Cette page n'existe pas. This page does not exist.",
  robots: { index: false },
}

/**
 * La 404 des URL qui ne correspondent à aucune route. Elle ne sait pas dans
 * quelle langue le visiteur arrive : elle parle les deux, chaque bloc avec
 * son propre `lang` pour que la synthèse vocale prononce juste.
 */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${mono.variable} ${sans.variable} h-full`}>
      <body className="grid h-full place-items-center bg-ink-950 p-6 text-fg">
        <main className="w-full max-w-xl overflow-hidden rounded-panel border border-line bg-editor">
          <div className="flex items-center gap-2 border-b border-line-soft bg-ink-900 px-3 py-2 font-mono text-[12px] text-fg-muted">
            <span aria-hidden className="h-2 w-2 rounded-sm bg-coral/80" />
            404.tsx
          </div>
          <div className="space-y-6 p-6 sm:p-8">
            <p className="font-mono text-[13px] text-comment">
              <span aria-hidden className="text-comment-mark">
                {'// '}
              </span>
              Error: ENOENT
            </p>
            <section aria-labelledby="nf-fr">
              <h1 id="nf-fr" className="text-[1.6rem] font-semibold tracking-[-0.01em] text-fg-bright">
                Cette page n&apos;existe pas
              </h1>
              <p className="mt-2 text-fg-muted">Le lien est peut-être ancien, ou l&apos;adresse a changé.</p>
              <Link href="/fr/" className="mt-4 inline-block font-mono text-[14px] text-amber underline underline-offset-4 hover:text-fg-bright">
                Retour à l&apos;accueil
              </Link>
            </section>
            <section lang="en" aria-labelledby="nf-en" className="border-t border-line-soft pt-6">
              <h2 id="nf-en" className="text-[1.15rem] font-semibold text-fg-bright">
                This page does not exist
              </h2>
              <p className="mt-2 text-fg-muted">The link may be old, or the address has changed.</p>
              <Link href="/en/" className="mt-4 inline-block font-mono text-[14px] text-amber underline underline-offset-4 hover:text-fg-bright">
                Back to the home page
              </Link>
            </section>
          </div>
        </main>
      </body>
    </html>
  )
}
