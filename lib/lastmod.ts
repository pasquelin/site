import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * Dates de dernière modification, produites par `generate-machine-files.ts`
 * depuis l'historique git, une par chemin sans langue (`''`, `experience/tf1-edito`).
 *
 * Partagées par le sitemap et le JSON-LD : un moteur qui lit deux dates
 * différentes pour la même page cesse de croire l'une comme l'autre.
 */
export const LASTMOD: Readonly<Record<string, string>> = (() => {
  const file = join(process.cwd(), 'content', '.lastmod.json')
  if (!existsSync(file)) return {}
  try {
    return JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>
  } catch {
    return {}
  }
})()
