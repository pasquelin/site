/**
 * Génère les icônes du site : `app/favicon.ico`, `app/icon.png`,
 * `app/apple-icon.png` et les deux tailles du manifeste dans `public/`.
 *
 * L'icône est ce que Google affiche à gauche du nom dans un résultat de
 * recherche. Le site a longtemps servi le triangle par défaut de Next.js —
 * le logo d'un autre, à côté de son propre nom.
 *
 * Le monogramme est dessiné en traits, pas en texte : le rendu d'une police
 * dépend de la machine, et la CI n'a pas celles du poste de travail.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

/* Les jetons de globals.css, comme pour og.png. */
const INK = '#0b0e14'
const AMBER = '#f5a742'

/** `inset` : marge de sécurité des icônes « maskable », que Android rogne en cercle. */
const svg = (inset: number, rounded: boolean) => {
  const s = 512
  const k = 1 - inset * 2
  const o = s * inset
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <rect width="${s}" height="${s}" rx="${rounded ? 112 : 0}" fill="${INK}"/>
  <g transform="translate(${o} ${o}) scale(${k})" fill="none" stroke="${AMBER}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round">
    <path d="M76 392 L160 128 L244 392 M106 300 H214"/>
    <path d="M312 392 V128 H360 A72 72 0 0 1 360 272 H312"/>
  </g>
</svg>`
}

const png = (size: number, inset = 0, rounded = true) =>
  sharp(Buffer.from(svg(inset, rounded))).resize(size, size).png({ compressionLevel: 9 }).toBuffer()

/** Un ICO qui embarque des PNG : lu par tous les navigateurs et par Google. */
function ico(images: readonly { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = 6 + 16 * images.length
  const entries = images.map(({ size, data }) => {
    const e = Buffer.alloc(16)
    e.writeUInt8(size >= 256 ? 0 : size, 0)
    e.writeUInt8(size >= 256 ? 0 : size, 1)
    e.writeUInt16LE(1, 4)
    e.writeUInt16LE(32, 6)
    e.writeUInt32LE(data.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += data.length
    return e
  })
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)])
}

const root = process.cwd()
const sizes = [16, 32, 48]
writeFileSync(
  join(root, 'app', 'favicon.ico'),
  ico(await Promise.all(sizes.map(async (size) => ({ size, data: await png(size) })))),
)
writeFileSync(join(root, 'app', 'icon.png'), await png(512))
/* iOS arrondit lui-même : un carré plein, sans transparence. */
writeFileSync(join(root, 'app', 'apple-icon.png'), await png(180, 0.08, false))
writeFileSync(join(root, 'public', 'icon-192.png'), await png(192))
writeFileSync(join(root, 'public', 'icon-maskable-512.png'), await png(512, 0.12, false))

console.log('icônes : favicon.ico, icon.png, apple-icon.png, icon-192.png, icon-maskable-512.png')
