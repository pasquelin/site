'use client'

import type { ReactNode } from 'react'
import { useIde, type Mode } from '@/components/ide/ide-context'

/**
 * Shows its children only in one presentation mode.
 *
 * Both versions are always in the HTML; the inactive one carries `hidden`.
 * Rendering nothing instead kept the dev-mode text out of the static page,
 * where neither a search engine nor a language model could read it.
 */
export function ModeOnly({ mode, children }: { mode: Mode; children: ReactNode }) {
  const { mode: current } = useIde()
  return (
    <div data-mode-only={mode} hidden={current !== mode}>
      {children}
    </div>
  )
}
