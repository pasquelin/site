/**
 * Minifie les scripts partagés une fois copiés dans out/ : la source commentée
 * reste dans public/shared/, les sites qui les chargent reçoivent la version courte.
 * Terser est celui que Next embarque déjà ; aucune dépendance de plus.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { minify } = require('next/dist/compiled/terser') as {
  minify: (code: string, opts: object) => Promise<{ code?: string }>
}

const dir = join(import.meta.dirname, '..', 'out', 'shared')
for (const name of readdirSync(dir).filter((f) => f.endsWith('.js'))) {
  const file = join(dir, name)
  const source = readFileSync(file, 'utf8')
  const { code } = await minify(source, { compress: true, mangle: true, format: { comments: false } })
  if (!code) throw new Error(`minify-shared: ${name} n'a rien produit`)
  writeFileSync(file, code)
  console.log(`minify-shared: ${name} ${source.length} → ${code.length} octets`)
}
