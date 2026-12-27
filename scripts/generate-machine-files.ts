/**
 * Generates the files written for machines rather than for people:
 * `llms.txt`, `llms-full.txt` and `cv.json`.
 *
 * They are produced from the same content modules the pages render, so a
 * change to an experience updates the site and everything a language model
 * reads in the same commit. Nothing here is maintained by hand.
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import * as AI from '../content/ai.ts'
import { AI_ANSWER, AI_BODY, AI_METRICS, AI_TITLE } from '../content/ai.ts'
import { AI_TOPICS } from '../content/ai-topics.ts'
import { THREE_D } from '../content/three-d.ts'
import { EXPERIENCE } from '../content/experience.ts'
import { PRIVACY, PRIVACY_PATH, PRIVACY_SECTIONS } from '../content/privacy.ts'
import { PROJECTS } from '../content/projects.ts'
import * as PROFILE from '../content/profile.ts'
import {
  ANSWER,
  AWARDS,
  awardTitle,
  CLIENTS,
  DOCTRINE,
  ENGAGEMENTS,
  HEADLINE,
  KNOWS_ABOUT,
  PITCH,
  SITUATIONS,
  TESTIMONIALS,
  WAYS_OF_WORKING,
} from '../content/profile.ts'
import { AVAILABILITY, PERSON, SITE_URL, SOCIALS } from '../content/site.ts'
import type { Lang } from '../content/types.ts'
import { UI } from '../content/ui.ts'

const PUBLIC_DIR = join(process.cwd(), 'public')

const url = (lang: Lang, path = '') => (path ? `${SITE_URL}/${lang}/${path}/` : `${SITE_URL}/${lang}/`)

/** The index: short, linked, and readable in one screen. */
function llmsTxt(): string {
  const lines: string[] = []
  lines.push(`# ${PERSON.name}`)
  lines.push('')
  lines.push(`> ${ANSWER.en}`)
  lines.push('')
  lines.push(PITCH.en)
  lines.push('')
  lines.push(`Available for freelance work: ${AVAILABILITY.zones.en.join(', ')}.`)
  lines.push(`Engagements: ${ENGAGEMENTS.map((e) => e.title.en).join('; ')}.`)
  lines.push(`Contact: ${PERSON.email}`)
  lines.push('')

  lines.push('## Experience')
  lines.push('')
  for (const e of EXPERIENCE) {
    const period = e.period ? ` (${e.period.from === e.period.to ? e.period.from : `${e.period.from}–${e.period.to}`})` : ''
    lines.push(`- [${e.company} · ${e.role.en}${period}](${url('en', `experience/${e.slug}`)}): ${e.answer.en}`)
  }
  lines.push('')

  lines.push('## Projects')
  lines.push('')
  for (const p of PROJECTS) {
    lines.push(`- [${p.name}](${url('en', `projects/${p.slug}`)}): ${p.answer.en}`)
  }
  lines.push('')

  lines.push('## AI')
  lines.push('')
  lines.push(`- [${AI_TITLE.en}](${url('en', 'ai')}): ${AI_ANSWER.en}`)
  for (const t of AI_TOPICS) lines.push(`- [${t.title.en}](${url('en', `ai/${t.slug}`)}): ${t.answer.en}`)
  lines.push('')

  lines.push('## Real-time 3D')
  lines.push('')
  lines.push(`- [${THREE_D.title.en}](${url('en', '3d')}): ${THREE_D.answer.en}`)
  lines.push('')

  lines.push('## Contact')
  lines.push('')
  lines.push(`- [${UI.meta.contactTitle.en}](${url('en', 'contact')}): ${UI.contact.description.en}`)
  lines.push('')

  // Les mêmes pages en français : le site est bilingue, et un modèle qui répond
  // en français doit pouvoir citer l'adresse française.
  lines.push('## En français')
  lines.push('')
  lines.push(`- [${PERSON.name}, ${HEADLINE.fr}](${url('fr')})`)
  lines.push(`- [${UI.meta.experienceTitle.fr}](${url('fr', 'experience')})`)
  for (const e of EXPERIENCE) lines.push(`- [${e.seoTitle?.fr ?? `${e.company} · ${e.role.fr}`}](${url('fr', `experience/${e.slug}`)})`)
  lines.push(`- [${UI.meta.projectsTitle.fr}](${url('fr', 'projects')})`)
  for (const p of PROJECTS) lines.push(`- [${p.seoTitle?.fr ?? p.name}](${url('fr', `projects/${p.slug}`)})`)
  lines.push(`- [${AI_TITLE.fr}](${url('fr', 'ai')})`)
  for (const t of AI_TOPICS) lines.push(`- [${t.seoTitle.fr}](${url('fr', `ai/${t.slug}`)})`)
  lines.push(`- [${THREE_D.seoTitle.fr}](${url('fr', '3d')})`)
  lines.push(`- [${UI.meta.contactTitle.fr}](${url('fr', 'contact')})`)
  lines.push('')

  lines.push('## Elsewhere')
  lines.push('')
  for (const s of SOCIALS) lines.push(`- [${s.label}](${s.url})`)
  lines.push('')

  lines.push('## Optional')
  lines.push('')
  lines.push(`- [Full content, both languages](${SITE_URL}/llms-full.txt)`)
  lines.push(`- [Machine-readable CV, JSON Resume schema](${SITE_URL}/cv.json)`)
  lines.push(`- [CV as PDF, English](${SITE_URL}/cv/CV-Alban-Pasquelin-EN.pdf)`)
  lines.push(`- [CV en PDF, français](${SITE_URL}/cv/CV-Alban-Pasquelin-FR.pdf)`)
  lines.push(`- [French version](${url('fr')})`)
  lines.push('')

  return lines.join('\n')
}

/** The whole site as plain prose, in both languages, in one file. */
function llmsFullTxt(): string {
  const out: string[] = []

  for (const lang of ['en', 'fr'] as const) {
    out.push(`# ${PERSON.name} | ${HEADLINE[lang]} (${lang})`)
    out.push('')
    out.push(ANSWER[lang])
    out.push('')
    out.push(PITCH[lang])
    out.push('')
    out.push(`Location: ${PERSON.city}, France. Email: ${PERSON.email}.`)
    out.push(`Availability: ${AVAILABILITY.zones[lang].join(' · ')}.`)
    out.push(`Awards: ${AWARDS.map((a) => (a.years.length > 0 ? `${awardTitle(a, lang)} (${a.years.join(', ')})` : awardTitle(a, lang))).join(', ')}.`)
    out.push(`Clients: ${CLIENTS.join(', ')}.`)
    out.push(`Skills: ${KNOWS_ABOUT.join(', ')}.`)
    out.push('')

    out.push('## When to call')
    out.push('')
    for (const s of SITUATIONS) out.push(`- ${s.title[lang]}. ${s.body[lang]}`)
    out.push('')

    out.push('## How I work')
    out.push('')
    for (const w of WAYS_OF_WORKING[lang]) out.push(`- ${w}`)
    out.push('')

    out.push('## Engagements')
    out.push('')
    for (const e of ENGAGEMENTS) out.push(`- **${e.title[lang]}.** ${e.body[lang]}`)
    out.push('')

    out.push('## Testimonials')
    out.push('')
    for (const t of TESTIMONIALS) out.push(`- "${t.quote[t.original]}" (${t.author}, ${t.role[t.original]}, ${t.source} ${t.year})`)
    out.push('')

    out.push('## Method')
    out.push('')
    for (const d of DOCTRINE[lang]) out.push(`- ${d}`)
    out.push('')

    out.push('## Experience')
    out.push('')
    for (const e of EXPERIENCE) {
      const period = e.period ? ` (${e.period.from === e.period.to ? e.period.from : `${e.period.from}–${e.period.to}`})` : ''
      out.push(`### ${e.company} · ${e.role[lang]}${period}`)
      out.push('')
      out.push(url(lang, `experience/${e.slug}`))
      out.push('')
      out.push(e.answer[lang])
      out.push('')
      for (const p of e.body[lang]) out.push(`${p}\n`)
      if (e.metrics.length > 0) {
        out.push(`Results: ${e.metrics.map((m) => `${m.value} ${m.label[lang]}`).join(' · ')}.`)
        out.push('')
      }
      out.push(`Technologies: ${e.stack.join(', ')}.`)
      out.push('')
    }

    out.push('## Projects')
    out.push('')
    for (const p of PROJECTS) {
      out.push(`### ${p.name} · ${p.tagline[lang]}`)
      out.push('')
      out.push(url(lang, `projects/${p.slug}`))
      out.push('')
      out.push(p.answer[lang])
      out.push('')
      for (const para of p.body[lang]) out.push(`${para}\n`)
      if (p.metrics.length > 0) {
        out.push(`Results: ${p.metrics.map((m) => `${m.value} ${m.label[lang]}`).join(' · ')}.`)
        out.push('')
      }
      out.push(`Technologies: ${p.stack.join(', ')}. Repository: ${p.repo}.`)
      out.push('')
    }

    out.push(`## ${AI_TITLE[lang]}`)
    out.push('')
    out.push(url(lang, 'ai'))
    out.push('')
    out.push(AI_ANSWER[lang])
    out.push('')
    for (const p of AI_BODY[lang]) out.push(`${p}\n`)
    out.push(`Results: ${AI_METRICS.map((m) => `${m.value} ${m.label[lang]}`).join(' · ')}.`)
    out.push('')
    for (const t of [...AI_TOPICS, THREE_D]) {
      out.push(`### ${t.title[lang]}`)
      out.push('')
      out.push(url(lang, t === THREE_D ? '3d' : `ai/${t.slug}`))
      out.push('')
      out.push(t.answer[lang])
      out.push('')
      for (const s of t.sections) {
        out.push(`#### ${s.title[lang]}`)
        out.push('')
        for (const p of s.paragraphs[lang]) out.push(`${p}\n`)
      }
      for (const f of t.faq) out.push(`Q: ${f.q[lang]}\nA: ${f.a[lang]}\n`)
      out.push(`Technologies: ${t.stack.join(', ')}. Sources: ${t.links.map((l) => l.href).join(', ')}.`)
      out.push('')
    }
    out.push('---')
    out.push('')
  }

  return out.join('\n')
}

/** JSON Resume schema — a format other tools already know how to read. */
function cvJson(): string {
  return JSON.stringify(
    {
      $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
      basics: {
        name: PERSON.name,
        label: HEADLINE.en,
        image: PERSON.avatar,
        email: PERSON.email,
        url: SITE_URL,
        summary: ANSWER.en,
        location: { city: PERSON.city, countryCode: PERSON.country },
        profiles: SOCIALS.map((s) => ({ network: s.label, url: s.url })),
      },
      work: EXPERIENCE.map((e) => ({
        name: e.company,
        position: e.role.en,
        url: e.url,
        ...(e.period ? { startDate: String(e.period.from), ...(e.period.to !== 'present' ? { endDate: String(e.period.to) } : {}) } : {}),
        summary: e.answer.en,
        highlights: e.metrics.map((m) => `${m.value} ${m.label.en}`),
      })),
      projects: PROJECTS.map((p) => ({
        name: p.name,
        description: p.answer.en,
        url: p.site ?? p.demo ?? p.repo,
        keywords: p.stack,
      })),
      skills: [{ name: 'Engineering', keywords: KNOWS_ABOUT }],
      awards: AWARDS.flatMap((a) =>
        a.years.length > 0
          ? a.years.map((year) => ({ title: awardTitle(a, 'en'), awarder: a.by, date: String(year) }))
          : [{ title: awardTitle(a, 'en'), awarder: a.by }],
      ),
      languages: [
        { language: 'French', fluency: 'Native speaker' },
        { language: 'English', fluency: 'Professional working proficiency' },
      ],
    },
    null,
    2,
  )
}

/**
 * La date de dernière modification de chaque page, tenue par son contenu.
 *
 * Avant, une page prenait la date du dernier commit de son fichier source :
 * retoucher une mission redatait les trente pages du parcours d'un coup, et un
 * moteur qui voit tout un site changer en bloc cesse de croire le champ.
 * Désormais chaque page a une empreinte de ce qu'elle affiche ; sa date ne
 * bouge que si l'empreinte change. Le registre est versionné
 * (`content/lastmod.ledger.json`) : un build sur une autre machine retrouve
 * les mêmes dates tant que le contenu est le même.
 */
function writeLastmod(): void {
  const sources: Record<string, unknown> = {
    '': [PROFILE, EXPERIENCE, PROJECTS, AI.AI_TITLE, AI.AI_ANSWER, AI_TOPICS.map((t) => [t.slug, t.title])],
    experience: EXPERIENCE,
    projects: PROJECTS,
    ai: [AI, AI_TOPICS.map((t) => [t.slug, t.title, t.description])],
    '3d': THREE_D,
    contact: UI.contact,
    [PRIVACY_PATH]: [PRIVACY, PRIVACY_SECTIONS],
  }
  for (const e of EXPERIENCE) sources[`experience/${e.slug}`] = e
  for (const p of PROJECTS) sources[`projects/${p.slug}`] = p
  for (const t of AI_TOPICS) sources[`ai/${t.slug}`] = t

  const ledgerFile = join(process.cwd(), 'content', 'lastmod.ledger.json')
  const ledger: Record<string, { hash: string; date: string }> = existsSync(ledgerFile)
    ? JSON.parse(readFileSync(ledgerFile, 'utf8'))
    : {}
  const datesFile = join(process.cwd(), 'content', '.lastmod.json')
  const seed: Record<string, string> =
    Object.keys(ledger).length === 0 && existsSync(datesFile) ? JSON.parse(readFileSync(datesFile, 'utf8')) : {}
  const now = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')
  const next: typeof ledger = {}
  let changed = 0
  for (const [path, value] of Object.entries(sources)) {
    const hash = createHash('sha1').update(JSON.stringify(value)).digest('hex').slice(0, 16)
    const previous = ledger[path]
    if (previous?.hash === hash) next[path] = previous
    // Première fois : on part de l'ancienne date tirée de git plutôt que de
    // dater tout le site d'aujourd'hui.
    else if (!previous && seed[path]) next[path] = { hash, date: seed[path] }
    else {
      next[path] = { hash, date: now }
      changed++
    }
  }
  writeFileSync(ledgerFile, JSON.stringify(next, null, 2) + '\n', 'utf8')
  const dates = Object.fromEntries(Object.entries(next).map(([path, { date }]) => [path, date]))
  writeFileSync(datesFile, JSON.stringify(dates, null, 2), 'utf8')
  console.log(`lastmod : ${Object.keys(next).length} pages, ${changed} redatée(s)`)
}

mkdirSync(PUBLIC_DIR, { recursive: true })
writeLastmod()
writeFileSync(join(PUBLIC_DIR, 'llms.txt'), llmsTxt(), 'utf8')
writeFileSync(join(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt(), 'utf8')
writeFileSync(join(PUBLIC_DIR, 'cv.json'), cvJson(), 'utf8')
console.log('machine files: public/llms.txt, public/llms-full.txt, public/cv.json')
