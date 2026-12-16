/**
 * Les captures en trois largeurs, pour que le mobile ne télécharge pas du
 * 1600 px : `nom.webp` (1600), `nom-960.webp` et `nom-640.webp`. La galerie les
 * annonce en `srcset` et le navigateur prend la plus petite qui suffit.
 *
 * Idempotent : une variante plus récente que sa source est laissée telle
 * quelle, si bien que le build ne refait rien tant qu'aucune capture ne change.
 * Les sources ne sont jamais réencodées ici : un réencodage à chaque build les
 * dégraderait un peu plus à chaque passage.
 */
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const ROOT = join(process.cwd(), 'public', 'shots')
const WIDTHS = [640, 960] as const

let made = 0
for (const dir of readdirSync(ROOT)) {
  const folder = join(ROOT, dir)
  if (!statSync(folder).isDirectory()) continue
  for (const file of readdirSync(folder)) {
    if (!file.endsWith('.webp') || /-(thumb|640|960)\.webp$/.test(file)) continue
    const source = join(folder, file)

    const mtime = statSync(source).mtimeMs
    for (const width of WIDTHS) {
      const target = join(folder, file.replace(/\.webp$/, `-${width}.webp`))
      try {
        if (statSync(target).mtimeMs >= mtime) continue
      } catch {
        // absente : on la crée
      }
      await sharp(source).resize({ width }).webp({ quality: 74, effort: 6 }).toFile(target)
      made++
    }
  }
}
console.log(`captures : ${made} variante(s) créée(s)`)
