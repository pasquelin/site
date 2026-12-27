/**
 * Vérifie le référencement du rendu, et fait échouer le build s'il est cassé.
 *
 * `verify-crawl` garantit que le texte est là ; celui-ci garantit que les
 * machines savent quoi en faire. Il est né d'un défaut réel : chaque page
 * déclarait une image de partage, `og.png`, qui n'existait pas. Trois jours
 * en ligne, aucune alerte — une carte de partage n'est jamais regardée par son
 * auteur. Une assertion l'aurait attrapé au premier build.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { AI_TOPICS } from '../content/ai-topics.ts'
import { EXPERIENCE } from '../content/experience.ts'
import { NAV } from '../content/nav.ts'
import { PRIVACY_PATH } from '../content/privacy.ts'
import { PROJECTS } from '../content/projects.ts'
import { LANGS, SITE_URL } from '../content/site.ts'
import type { Lang } from '../content/types.ts'

const OUT = join(process.cwd(), 'out')

let failures = 0
let checks = 0

const fail = (message: string) => {
  console.error(`✗ ${message}`)
  failures++
}
const assert = (condition: boolean, message: string) => {
  checks++
  if (!condition) fail(message)
}

const paths = [
  ...NAV.map((n) => n.path),
  PRIVACY_PATH,
  ...EXPERIENCE.map((e) => `experience/${e.slug}`),
  ...PROJECTS.map((p) => `projects/${p.slug}`),
  ...AI_TOPICS.map((t) => `ai/${t.slug}`),
]

/** Le texte tel qu'un moteur l'affiche : les entités que React écrit, décodées. */
const decode = (text: string) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

/** Chaque ressource déclarée dans le HTML doit exister dans le rendu. */
const localAsset = (url: string) => join(OUT, url.replace(SITE_URL, '').replace(/^\//, ''))

for (const lang of LANGS as readonly Lang[]) {
  for (const path of paths) {
    const rel = path ? `${lang}/${path}` : `${lang}`
    const file = join(OUT, rel, 'index.html')
    if (!existsSync(file)) {
      fail(`page absente : ${rel}/index.html`)
      continue
    }
    const html = readFileSync(file, 'utf8')
    const expected = path ? `${SITE_URL}/${lang}/${path}/` : `${SITE_URL}/${lang}/`

    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1]
    assert(canonical === expected, `${rel} — canonical vaut ${canonical}, attendu ${expected}`)

    // Sans les deux `hreflang`, les versions française et anglaise se font
    // concurrence au lieu de se désigner l'une l'autre.
    for (const other of LANGS) {
      const alt = path ? `${SITE_URL}/${other}/${path}/` : `${SITE_URL}/${other}/`
      assert(html.includes(`href="${alt}"`), `${rel} — hreflang manquant vers ${other}`)
    }

    // Google coupe un titre vers 60 caractères et une description vers 155 à
    // 160. Au-delà, le résultat finit sur « … » au milieu des mots qui
    // comptaient ; en deçà de 120, la place offerte reste vide. Mesurés sur le
    // texte affiché, donc entités HTML décodées.
    const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '')
    assert(title.length >= 25 && title.length <= 60, `${rel} — titre de ${title.length} caractères, attendu entre 25 et 60 : ${title}`)
    const description = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '')
    assert(
      description.length >= 120 && description.length <= 160,
      `${rel} — description de ${description.length} caractères, attendu entre 120 et 160`,
    )

    // Le défaut d'origine : une image déclarée, absente du rendu.
    const image = /<meta property="og:image" content="([^"]+)"/.exec(html)?.[1]
    assert(Boolean(image), `${rel} — og:image absente`)
    if (image) {
      assert(existsSync(localAsset(image)), `${rel} — og:image introuvable dans le rendu : ${image}`)
    }

    // Rien ne part vers Google avant l'accord : la page servie ne doit donc
    // charger aucune de ses balises, même sans JavaScript.
    assert(!/(?:src|href)="https:\/\/[^"]*(?:googletagmanager|google-analytics|googleapis|gstatic)\.com/.test(html), `${rel} — ressource Google chargée avant l'accord`)
    assert(!html.includes('googletagmanager.com/gtm.js'), `${rel} — Google Tag Manager chargé avant l'accord`)
    assert(html.includes(`href="/${lang}/${PRIVACY_PATH}/"`), `${rel} — lien de confidentialité absent`)

    for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      checks++
      try {
        JSON.parse(block[1])
      } catch (error) {
        fail(`${rel} — JSON-LD illisible : ${(error as Error).message}`)
      }
    }
  }

  // L'accueil porte le graphe d'identité : c'est lui qui dit à un moteur que
  // ces comptes désignent une seule personne.
  const home = readFileSync(join(OUT, lang, 'index.html'), 'utf8')
  for (const type of ['"@type":"Person"', '"@type":"ProfilePage"', '"@type":"FAQPage"', '"@type":"WebSite"']) {
    assert(home.includes(type), `${lang} — ${type} absent de l'accueil`)
  }
  assert(home.includes('"sameAs"'), `${lang} — sameAs absent du graphe Person`)

  // L'icône que Google affiche à côté du nom dans un résultat. Le site a servi
  // le triangle de Next.js des semaines sans que personne ne le remarque.
  assert(/<link rel="icon" href="\/icon\.png/.test(home), `${lang} — icon.png non déclarée`)
  assert(/<link rel="apple-touch-icon"/.test(home), `${lang} — apple-touch-icon non déclarée`)
  assert(/<link rel="manifest"/.test(home), `${lang} — manifeste non déclaré`)
}

for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'cv.json', 'og.png', 'favicon.ico', 'icon.png', 'apple-icon.png', 'manifest.webmanifest']) {
  assert(existsSync(join(OUT, file)), `fichier machine manquant : ${file}`)
}

const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8')
assert(
  (sitemap.match(/<url>/g) ?? []).length === paths.length * LANGS.length,
  `sitemap : ${(sitemap.match(/<url>/g) ?? []).length} URL, attendu ${paths.length * LANGS.length}`,
)
assert(!sitemap.includes(`${SITE_URL.replace('www.', '')}/`) || SITE_URL.includes('www.'),
  'sitemap : des URL ne portent pas l’origine canonique')

if (failures > 0) {
  console.error(`\nréférencement : ${failures} échec(s) sur ${checks} assertions.`)
  process.exit(1)
}
console.log(`référencement : ${checks} assertions passées — canonical, hreflang, JSON-LD, og:image, fichiers machine.`)
