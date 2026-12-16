/**
 * Imprime le CV en PDF, en français et en anglais, dans `public/cv/`.
 *
 * Le texte vit dans `scripts/cv/content.ts`, la mise en page dans
 * `scripts/cv/template.ts`. Chrome headless fait l'impression : c'est le moteur
 * qui a produit le premier tirage, et le seul dont le rendu soit prévisible.
 *
 * Hors du build : il faut un Chrome local, et un PDF se relit avant d'être
 * publié. `npm run cv`, puis on ouvre les deux fichiers.
 */
import { spawn } from 'node:child_process'
import { appendFileSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { CV as CV_PDF } from '../content/site.ts'
import type { Lang } from '../content/types.ts'
import { CV } from './cv/content.ts'
import { renderCv } from './cv/template.ts'

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
]

const chrome = CHROME_CANDIDATES.find((path) => path && existsSync(path))
if (!chrome) throw new Error('Chrome introuvable — renseigner CHROME_PATH.')

const scratch = mkdtempSync(join(tmpdir(), 'cv-'))

/**
 * Chrome headless écrit le PDF puis, sous macOS, ne se termine pas toujours.
 * On attend que le fichier cesse de grossir, et on ferme Chrome soi-même.
 */
async function print(html: string, pdf: string) {
  rmSync(pdf, { force: true })
  const browser = spawn(chrome!, [
    '--headless',
    '--no-pdf-header-footer',
    '--no-first-run',
    '--disable-extensions',
    `--user-data-dir=${join(scratch, 'profile')}`,
    `--print-to-pdf=${pdf}`,
    `file://${html}`,
  ], { stdio: 'ignore' })
  let size = -1
  for (let waited = 0; waited < 60_000; waited += 250) {
    await sleep(250)
    const now = existsSync(pdf) ? statSync(pdf).size : -1
    if (now > 0 && now === size) break
    size = now
  }
  browser.kill()
  if (size <= 0) throw new Error(`cv: ${pdf} n'a pas été imprimé.`)
}

/** Une chaîne PDF en UTF-16BE hexadécimal : le seul encodage sûr pour les accents. */
const pdfText = (text: string) =>
  `<FEFF${[...text].map((c) => c.charCodeAt(0).toString(16).padStart(4, '0')).join('').toUpperCase()}>`

/**
 * Chrome n'écrit que le titre dans les propriétés du PDF, et signe « HeadlessChrome »
 * comme créateur. Or ces champs sont ce qu'affichent un ATS, un moteur de recherche
 * et la fenêtre d'informations du lecteur PDF. On les réécrit par une mise à jour
 * incrémentale, la méthode prévue par la norme : un nouveau dictionnaire Info,
 * une section xref d'une ligne et un trailer qui renvoie à l'ancien, sans
 * toucher à un octet de ce que Chrome a imprimé.
 */
function setPdfInfo(pdf: string, info: Readonly<Record<string, string>>) {
  const bytes = readFileSync(pdf)
  const tail = bytes.subarray(Math.max(0, bytes.length - 2048)).toString('latin1')
  const prev = Number(/startxref\s+(\d+)\s+%%EOF\s*$/.exec(tail)?.[1])
  const size = Number([...tail.matchAll(/\/Size (\d+)/g)].at(-1)?.[1])
  const root = [...tail.matchAll(/\/Root (\d+ \d+ R)/g)].at(-1)?.[1]
  if (!prev || !size || !root) throw new Error(`cv: trailer illisible dans ${pdf}`)
  const now = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
  const fields = { ...info, Creator: 'pasquelin.com', CreationDate: `D:${now}Z`, ModDate: `D:${now}Z` }
  const dict = Object.entries(fields)
    .map(([k, v]) => `/${k} ${k.endsWith('Date') ? `(${v})` : pdfText(v)}`)
    .join('\n')
  const start = bytes.length + 1
  const object = `\n${size} 0 obj\n<<${dict}>>\nendobj\n`
  const xref = start + Buffer.byteLength(object, 'latin1') - 1
  appendFileSync(
    pdf,
    `${object}xref\n${size} 1\n${String(start).padStart(10, '0')} 00000 n \ntrailer\n<</Size ${size + 1}\n/Root ${root}\n/Info ${size} 0 R\n/Prev ${prev}>>\nstartxref\n${xref}\n%%EOF\n`,
    'latin1',
  )
}

for (const lang of Object.keys(CV) as Lang[]) {
  const html = join(scratch, `cv-${lang}.html`)
  const pdf = resolve('public', CV_PDF[lang].replace(/^\//, ''))
  writeFileSync(html, renderCv(CV[lang], lang))
  await print(html, pdf)
  setPdfInfo(pdf, {
    Title: CV[lang].title,
    Author: 'Alban Pasquelin',
    Subject: CV[lang].headline,
    Keywords: CV[lang].keywords,
  })
  console.log(`cv: ${pdf}`)
}
