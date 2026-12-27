/**
 * Génère les images de partage : `public/og.png` (l'accueil en français, que
 * d'anciens partages désignent encore) et une carte par page et par langue
 * dans `public/og/<langue>/<chemin>.jpg`, que `lib/seo.ts` déclare.
 *
 * Elles sont produites au build depuis le cœur de contenu, comme le reste : le
 * titre d'une carte est celui de sa page, sa capture la première de la
 * galerie. Une image dessinée à la main dériverait le jour où une ligne
 * change, et personne ne s'en apercevrait — une carte de partage n'est jamais
 * regardée par son auteur.
 *
 * 1200 × 630, le format que LinkedIn, X, Slack et WhatsApp attendent tous.
 */
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp, { type OverlayOptions, type Sharp } from 'sharp'
import { AI_SEO_TITLE } from '../content/ai.ts'
import { THREE_D } from '../content/three-d.ts'
import { AI_TOPICS } from '../content/ai-topics.ts'
import { EXPERIENCE } from '../content/experience.ts'
import { HEADLINE, HEADLINE_METRICS, SEO_TITLE } from '../content/profile.ts'
import { PRIVACY, PRIVACY_PATH } from '../content/privacy.ts'
import { PROJECTS } from '../content/projects.ts'
import { LANGS, PERSON, SITE_URL } from '../content/site.ts'
import type { Lang } from '../content/types.ts'
import { UI } from '../content/ui.ts'

const WIDTH = 1200
const HEIGHT = 630

/* Les jetons de globals.css. Une seule palette pour le site et ses images. */
const INK = '#0b0e14'
const PANEL = '#12161e'
const LINE = '#232b39'
const AMBER = '#f5a742'
const CYAN = '#4fd1e0'
const BRIGHT = '#eef2f7'
const MUTED = '#8694a7'
const COMMENT = '#93a79f'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace'
const SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif'

const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Le champ de cubes du hero, en version figée et discrète. */
function voxels(): string {
  let seed = 0x5eed
  const random = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return seed / 0x7fffffff
  }
  const palette = [LINE, LINE, LINE, AMBER, CYAN]
  const out: string[] = []
  for (let i = 0; i < 90; i++) {
    const x = 700 + random() * 520
    const y = 40 + random() * 560
    const size = 14 + random() * 46
    const fill = palette[Math.floor(random() * palette.length)]
    const opacity = (0.1 + random() * 0.45).toFixed(2)
    out.push(
      `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${size.toFixed(0)}" height="${size.toFixed(0)}" rx="3" fill="${fill}" opacity="${opacity}"/>`,
    )
  }
  return out.join('')
}

/** Coupe un texte en lignes d'au plus `width` caractères, sans couper un mot. */
function wrap(text: string, width: number): string[] {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const last = lines.at(-1)
    if (last !== undefined && `${last} ${word}`.length <= width) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  return lines
}

/** La barre de titre de l'éditeur : elle dit ce qu'est le site avant qu'on l'ouvre. */
function titleBar(path: string): string {
  return `<rect x="0" y="0" width="${WIDTH}" height="52" fill="#171d26"/>
  <line x1="0" y1="52" x2="${WIDTH}" y2="52" stroke="${LINE}" stroke-width="1"/>
  <circle cx="34" cy="26" r="7" fill="#ff7b6b" opacity="0.85"/>
  <circle cx="58" cy="26" r="7" fill="${AMBER}" opacity="0.85"/>
  <circle cx="82" cy="26" r="7" fill="#7ec699" opacity="0.85"/>
  <text x="112" y="32" font-family="${MONO}" font-size="17" fill="${MUTED}">${escape(path)}</text>`
}

/** La carte de l'accueil : nom, positionnement, trois chiffres, disponibilité. */
function homeSvg(lang: Lang): string {
  const metrics = HEADLINE_METRICS.map((m) => ({ value: m.value, label: wrap(m.label[lang], 18) }))
  const role = SEO_TITLE[lang].replace(`${PERSON.name} | `, '')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.30" stop-color="${PANEL}" stop-opacity="1"/>
      <stop offset="0.72" stop-color="${PANEL}" stop-opacity="0.86"/>
      <stop offset="1" stop-color="${PANEL}" stop-opacity="0.30"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${PANEL}"/>
  ${voxels()}
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#veil)"/>
  ${titleBar(`${SITE_URL.replace(/^https?:\/\//, '')}/${lang}/`)}
  <text x="80" y="176" font-family="${MONO}" font-size="19" fill="${COMMENT}">/** ${escape(HEADLINE[lang])} **/</text>
  <text x="80" y="268" font-family="${SANS}" font-size="76" font-weight="600" letter-spacing="-2" fill="${BRIGHT}">${escape(PERSON.name)}</text>
  <text x="80" y="322" font-family="${MONO}" font-size="22" fill="${AMBER}">${escape(role)}</text>
  <line x1="80" y1="378" x2="620" y2="378" stroke="${LINE}" stroke-width="1"/>
  ${metrics
    .map((m, i) => {
      const x = 80 + i * 190
      return `<text x="${x}" y="452" font-family="${MONO}" font-size="46" fill="${AMBER}">${escape(m.value)}</text>
  <text x="${x}" y="484" font-family="${SANS}" font-size="17" fill="${MUTED}">${m.label
        .map((line, j) => `<tspan x="${x}" dy="${j === 0 ? 0 : 22}">${escape(line)}</tspan>`)
        .join('')}</text>`
    })
    .join('\n  ')}
  <text x="80" y="590" font-family="${SANS}" font-size="18" fill="#7ec699">${escape(UI.availableLong[lang])}</text>
</svg>`
}

interface Card {
  readonly lang: Lang
  /** Chemin sans langue, comme dans le sitemap. */
  readonly path: string
  readonly section: string
  readonly title: string
  /** Capture `public/shots/<slug>/<file>.webp`, posée à droite. */
  readonly shot?: string
}

/** La carte d'une page : rubrique, titre de la page, nom, et sa capture à droite. */
function pageSvg(card: Card): string {
  const lines = wrap(card.title, card.shot ? 20 : 26).slice(0, 3)
  const size = lines.length > 2 ? 50 : 58
  const top = 250 - (lines.length - 1) * (size * 0.6)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.42" stop-color="${PANEL}" stop-opacity="1"/>
      <stop offset="0.62" stop-color="${PANEL}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${PANEL}" stop-opacity="${card.shot ? '0' : '0.3'}"/>
    </linearGradient>
  </defs>
  ${card.shot ? '' : `<rect width="${WIDTH}" height="${HEIGHT}" fill="${PANEL}"/>${voxels()}`}
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#veil)"/>
  ${titleBar(`${SITE_URL.replace(/^https?:\/\//, '')}/${card.lang}/${card.path}/`)}
  <text x="80" y="${top - 70}" font-family="${MONO}" font-size="20" fill="${COMMENT}">// ${escape(card.section)}</text>
  <text font-family="${SANS}" font-size="${size}" font-weight="600" letter-spacing="-1.5" fill="${BRIGHT}">${lines
    .map((line, i) => `<tspan x="80" y="${top + i * size * 1.15}">${escape(line)}</tspan>`)
    .join('')}</text>
  <line x1="80" y1="470" x2="520" y2="470" stroke="${LINE}" stroke-width="1"/>
  <text x="80" y="520" font-family="${SANS}" font-size="26" font-weight="600" fill="${AMBER}">${escape(PERSON.name)}</text>
  <text x="80" y="556" font-family="${MONO}" font-size="18" fill="${MUTED}">${escape(HEADLINE[card.lang])}</text>
</svg>`
}

/** Le nom de fichier d'une carte : le chemin, ses barres changées en tirets. Même règle dans `lib/seo.ts`. */
const fileOf = (path: string) => (path ? path.replace(/\//g, '-') : 'index')

function cards(lang: Lang): Card[] {
  const section = {
    experience: UI.headings.experience[lang],
    projects: UI.headings.projectsPage[lang],
    ai: lang === 'fr' ? 'IA' : 'AI',
    threeD: '3D',
    contact: 'Contact',
  }
  return [
    { lang, path: 'experience', section: section.experience, title: UI.meta.experienceTitle[lang] },
    { lang, path: 'projects', section: section.projects, title: UI.meta.projectsTitle[lang] },
    { lang, path: 'ai', section: section.ai, title: AI_SEO_TITLE[lang] },
    { lang, path: '3d', section: section.threeD, title: THREE_D.seoTitle[lang] },
    { lang, path: 'contact', section: section.contact, title: UI.meta.contactTitle[lang] },
    { lang, path: PRIVACY_PATH, section: PRIVACY.footerLink[lang], title: PRIVACY.title[lang] },
    ...EXPERIENCE.map((e) => ({
      lang,
      path: `experience/${e.slug}`,
      section: section.experience,
      title: e.seoTitle?.[lang] ?? `${e.company} · ${e.role[lang]}`,
      shot: e.shots?.[0] ? `${e.slug}/${e.shots[0].file}` : undefined,
    })),
    ...PROJECTS.map((p) => ({
      lang,
      path: `projects/${p.slug}`,
      section: section.projects,
      title: p.seoTitle?.[lang] ?? p.name,
      shot: p.shots?.[0] ? `${p.slug}/${p.shots[0].file}` : undefined,
    })),
    ...AI_TOPICS.map((t) => ({ lang, path: `ai/${t.slug}`, section: section.ai, title: t.seoTitle[lang] })),
  ]
}

async function render(svg: string, shot?: string): Promise<Sharp> {
  const layers: OverlayOptions[] = []
  if (shot) {
    const file = join(process.cwd(), 'public', 'shots', `${shot}.webp`)
    if (!existsSync(file)) throw new Error(`capture introuvable pour l'image de partage : ${file}`)
    const image = await sharp(file).resize(700, HEIGHT, { fit: 'cover', position: 'left' }).toBuffer()
    layers.push({ input: image, left: WIDTH - 700, top: 0 })
  }
  layers.push({ input: Buffer.from(svg), left: 0, top: 0 })
  return sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: INK } }).composite(layers)
}

const publicDir = join(process.cwd(), 'public')
const ogDir = join(publicDir, 'og')
rmSync(ogDir, { recursive: true, force: true })

let count = 0
for (const lang of LANGS as readonly Lang[]) {
  mkdirSync(join(ogDir, lang), { recursive: true })
  const home = await (await render(homeSvg(lang))).png({ compressionLevel: 9 }).toBuffer()
  // Une image de partage vide passe inaperçue jusqu'au premier partage raté.
  if (home.length < 8_000) {
    console.error(`image de partage ${lang} : ${home.length} octets — le rendu a probablement échoué.`)
    process.exit(1)
  }
  writeFileSync(join(ogDir, lang, 'index.png'), home)
  if (lang === 'fr') writeFileSync(join(publicDir, 'og.png'), home)
  count++

  for (const card of cards(lang)) {
    const jpg = await (await render(pageSvg(card), card.shot)).jpeg({ quality: 82, mozjpeg: true }).toBuffer()
    writeFileSync(join(ogDir, lang, `${fileOf(card.path)}.jpg`), jpg)
    count++
  }
}
console.log(`images de partage : ${count} cartes 1200×630 dans public/og/, plus og.png`)
