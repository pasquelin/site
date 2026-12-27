'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PERSON } from '@/content/site'
import { PRIVACY, PRIVACY_PATH } from '@/content/privacy'
import { UI } from '@/content/ui'
import type { CatalogItem } from '@/lib/catalog'
import { useIde } from './ide-context'
import { AnalyticsSettings } from '@/components/Analytics'

/**
 * The foot of the window. Its left half is the breadcrumb — where you are —
 * and its right half the two controls that belong to the frame rather than to
 * the page. Everything else moved up to the title bar.
 */
export function StatusBar({ catalog }: { catalog: readonly CatalogItem[] }) {
  const { lang, mode, terminalOpen, setTerminalOpen, setPaletteOpen, eggsFound, eggsTotal } = useIde()
  const pathname = usePathname()

  const stripped = pathname.replace(/^\/(fr|en)\/?/, '').replace(/\/$/, '')
  const item = catalog.find((i) => i.path === stripped)
  const leaf = item ? (mode === 'dev' ? item.file : item.label) : 'whoami.ts'

  return (
    <footer data-analytics-area="footer" className="flex h-statusbar shrink-0 items-center gap-2 border-t border-line-soft bg-rail px-3 font-mono text-[11px] text-fg-muted">
      <span className="truncate">
        {PERSON.name} <span aria-hidden className="text-fg-faint">›</span>{' '}
        <span className="text-fg">{leaf}</span>
      </span>

      <span className="flex-1" />
      <Link
        href={`/${lang}/${PRIVACY_PATH}/`}
        className="inline-flex min-h-6 items-center rounded px-1.5 hover:bg-ink-800 hover:text-fg-bright"
      >
        {PRIVACY.footerLink[lang]}
      </Link>
      <AnalyticsSettings />

      <span className="hidden text-green sm:inline">0 errors</span>

      {/* Il n'apparaît qu'une fois la première trouvée : sinon c'est une
          consigne, et une chasse annoncée n'est plus une chasse. */}
      {eggsFound > 0 ? (
        <span className="hidden text-amber md:inline" title={lang === 'fr' ? 'Commandes cachées trouvées' : 'Hidden commands found'}>
          {eggsFound}/{eggsTotal}
        </span>
      ) : null}

      <button
        type="button"
        onClick={() => setPaletteOpen(true)}
        data-analytics-action="palette_open"
        className="hidden rounded px-1.5 py-0.5 transition-colors hover:bg-ink-800 hover:text-fg-bright md:inline"
      >
        ⌘K
      </button>

      <button
        type="button"
        onClick={() => setTerminalOpen(!terminalOpen)}
        data-analytics-action="terminal_toggle"
        data-analytics-target={terminalOpen ? 'close' : 'open'}
        aria-pressed={terminalOpen}
        className="hidden rounded px-1.5 py-0.5 transition-colors hover:bg-ink-800 hover:text-fg-bright md:inline"
      >
        {terminalOpen ? UI.actions.closeTerminal[lang] : UI.actions.openTerminal[lang]}
      </button>
    </footer>
  )
}
