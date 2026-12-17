import { EXPERIENCE } from '@/content/experience'
import { PROJECTS } from '@/content/projects'
import { ANSWER, ANSWER_LEAD, AWARDS, awardTitle, EDUCATION, HEADLINE, JOB_TITLES, KNOWS_ABOUT, SEO_TITLE } from '@/content/profile'
import { AVAILABILITY, COMPANIES, PERSON, RATES, SHOW_PHONE, SHOW_RATES, SITE_LAUNCH, SITE_URL, SOCIALS } from '@/content/site'
import type { AiTopic } from '@/content/ai-topics'
import type { Experience, Lang, Project, Shot } from '@/content/types'
import { LASTMOD } from './lastmod'
import { abs, ogImageUrl } from './seo'

const personId = `${SITE_URL}/#person`
const websiteId = `${SITE_URL}/#website`

/** La section de la page contact qui dit la licence des images : tous droits réservés. */
export const IMAGES_LICENSE_ANCHOR = 'images'

/** Les captures d'un projet, décrites pour Google Images ; sa carte de partage sinon. La licence
 *  est la section « Images » de la page contact, et c'est la page contact qui en donne le droit. */
const shotImages = (slug: string, shots: readonly Shot[] | undefined, lang: Lang, path: string) =>
  shots?.length
    ? shots.map((s) => ({
        '@type': 'ImageObject',
        contentUrl: `${SITE_URL}/shots/${slug}/${s.file}.webp`,
        thumbnailUrl: `${SITE_URL}/shots/${slug}/${s.file}-thumb.webp`,
        width: 1600,
        height: 1000,
        caption: s.caption[lang],
        creator: { '@id': personId },
        creditText: PERSON.name,
        copyrightNotice: `© ${PERSON.name}`,
        license: `${abs(lang, 'contact')}#${IMAGES_LICENSE_ANCHOR}`,
        acquireLicensePage: abs(lang, 'contact'),
      }))
    : ogImageUrl(lang, path)

/** Date git du chemin, ou rien : une date inventée vaut moins que pas de date. */
const modified = (path: string) => (LASTMOD[path] ? { dateModified: LASTMOD[path] } : {})

/**
 * The identity graph. `sameAs` is what lets a language model resolve
 * "Alban Pasquelin" to one entity instead of several similarly named people,
 * so every profile that belongs to him is listed here.
 */
export function personLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: PERSON.name,
    givenName: PERSON.givenName,
    familyName: PERSON.familyName,
    // Une seule URL pour une seule entité, quelle que soit la langue de la page.
    url: abs('fr'),
    image: `${SITE_URL}${PERSON.avatar}`,
    email: `mailto:${PERSON.email}`,
    ...(SHOW_PHONE ? { telephone: PERSON.phone } : {}),
    jobTitle: [HEADLINE[lang], ...JOB_TITLES[lang]],
    description: ANSWER[lang],
    // Où je travaille, pas où j'habite : Paris, ou à distance.
    workLocation: {
      '@type': 'Place',
      name: 'Paris',
      address: { '@type': 'PostalAddress', addressLocality: PERSON.city, addressCountry: PERSON.country },
    },
    alumniOf: { '@type': 'EducationalOrganization', name: 'Orfiale' },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: EDUCATION[lang],
      recognizedBy: { '@type': 'EducationalOrganization', name: 'Orfiale' },
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: HEADLINE[lang],
      skills: KNOWS_ABOUT.join(', '),
    },
    // Ce qu'un recruteur cherche : quelqu'un qui propose ce service, et où.
    ...(AVAILABILITY.open
      ? {
          makesOffer: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            itemOffered: {
              '@type': 'Service',
              name: HEADLINE[lang],
              serviceType: lang === 'fr' ? 'Développement front-end, architecture logicielle et IA, en freelance' : 'Freelance front-end development, software architecture and AI',
              areaServed: AVAILABILITY.zones[lang],
              provider: { '@id': personId },
            },
          },
        }
      : {}),
    sameAs: SOCIALS.filter((s) => s.sameAs).map((s) => s.url),
    knowsAbout: KNOWS_ABOUT,
    knowsLanguage: ['fr', 'en'],
    worksFor: [
      { '@type': 'Organization', name: COMPANIES.gosecure.name, url: COMPANIES.gosecure.url, founder: { '@id': personId } },
      { '@type': 'Organization', name: COMPANIES.retroroads.name, url: COMPANIES.retroroads.url, founder: { '@id': personId } },
    ],
    award: AWARDS.map((a) => (a.years.length > 0 ? `${awardTitle(a, lang)} ${a.years.join(', ')}` : awardTitle(a, lang))),
  }
}

/**
 * Le nœud `WebSite` est ce que Google lit pour le nom affiché au-dessus d'un
 * résultat : sans lui, il devine depuis le titre ou le domaine.
 */
export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: PERSON.name,
    alternateName: ['Pasquelin', 'pasquelin.com'],
    url: `${SITE_URL}/`,
    inLanguage: ['fr', 'en'],
    publisher: { '@id': personId },
  }
}

export function profilePageLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${abs(lang)}#page`,
    url: abs(lang),
    name: SEO_TITLE[lang],
    inLanguage: lang,
    isPartOf: { '@id': websiteId },
    primaryImageOfPage: ogImageUrl(lang),
    dateCreated: SITE_LAUNCH,
    ...modified(''),
    mainEntity: { '@id': personId },
    about: { '@id': personId },
  }
}

export function experienceLd(exp: Experience, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${exp.company} · ${exp.role[lang]}`,
    description: exp.answer[lang],
    inLanguage: lang,
    url: abs(lang, `experience/${exp.slug}`),
    image: shotImages(exp.slug, exp.shots, lang, `experience/${exp.slug}`),
    ...(exp.published ? { datePublished: exp.published } : {}),
    ...modified(`experience/${exp.slug}`),
    isPartOf: { '@id': websiteId },
    author: { '@id': personId },
    about: { '@type': 'Organization', name: exp.company, ...(exp.url ? { url: exp.url } : {}) },
  }
}

/**
 * `SoftwareSourceCode` plutôt que `SoftwareApplication` : Google exige une
 * note ou un prix sur ce dernier et marquerait chaque projet en erreur dans la
 * Search Console. Ce sont des dépôts ouverts, et ce type les décrit exactement.
 */
export function projectLd(p: Project, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: p.name,
    description: p.answer[lang],
    inLanguage: lang,
    url: abs(lang, `projects/${p.slug}`),
    image: shotImages(p.slug, p.shots, lang, `projects/${p.slug}`),
    ...modified(`projects/${p.slug}`),
    codeRepository: p.repo,
    programmingLanguage: p.stack,
    isPartOf: { '@id': websiteId },
    author: { '@id': personId },
    copyrightHolder: { '@id': personId },
    ...(p.site ? { sameAs: [p.site] } : {}),
    ...(p.license ? { license: p.license } : {}),
  }
}

export function breadcrumbLd(lang: Lang, trail: readonly { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(lang, item.path),
    })),
  }
}

/**
 * FAQ blocks are disproportionately represented in what language models
 * quote, so the questions here are the ones a recruiter actually asks.
 * L'accueil les affiche et les balise ; aucune autre page ne les déclare.
 */
/** Chaque entreprise une fois : e-TF1 porte deux missions. */
const companies = () => [...new Set(EXPERIENCE.map((e) => e.company))]

export function homeFaq(lang: Lang): readonly { q: string; a: string }[] {
  return (
    lang === 'fr'
      ? [
          {
            q: 'Qui est Alban Pasquelin ?',
            a: ANSWER_LEAD.fr,
          },
          {
            q: 'Alban Pasquelin est-il disponible pour une mission ou un CDI ?',
            a: `${AVAILABILITY.when.fr}. Zones : ${AVAILABILITY.zones.fr.join(' · ')}.`,
          },
          ...(SHOW_RATES
            ? [
                {
                  q: 'Quel est le tarif journalier d’Alban Pasquelin ?',
                  a: `${RATES.fr.fr} en France, ${RATES.ch.fr} en Suisse, ${RATES.remote.fr} en remote international.`,
                },
              ]
            : []),
          {
            q: 'Sur quelles technologies travaille Alban Pasquelin ?',
            a: `Principalement ${KNOWS_ABOUT.slice(0, 8).join(', ')}. Je construis des produits complets seul, du moteur temps réel jusqu'à l'interface.`,
          },
          {
            q: 'Quelle est l’expertise d’Alban Pasquelin en intelligence artificielle ?',
            a: 'Je rends des logiciels pilotables par des agents IA (310 actions MCP dans AI Desktop Studio, environ 600 en MCP et WebMCP dans Trillion3D Editor, un moteur Rust conçu pour MCP et UTCP), intègre des LLM locaux avec Ollama et llama.cpp, évalue les agents sur un banc reproductible en machines virtuelles, et spécialise des modèles Qwen par fine-tuning LoRA avec MLX sur Apple Silicon.',
          },
          {
            q: 'Quels projets Alban Pasquelin a-t-il construits ?',
            a: PROJECTS.map((p) => `${p.name} : ${p.tagline.fr}`).join(' · '),
          },
          {
            q: 'Pour quelles entreprises Alban Pasquelin a-t-il travaillé ?',
            a: `${companies().join(', ')}, ainsi que Peugeot et Leroy Merlin avec Business Lab.`,
          },
        ]
      : [
          { q: 'Who is Alban Pasquelin?', a: ANSWER_LEAD.en },
          {
            q: 'Is Alban Pasquelin available for work?',
            a: `${AVAILABILITY.when.en}. Where: ${AVAILABILITY.zones.en.join(' · ')}.`,
          },
          ...(SHOW_RATES
            ? [
                {
                  q: 'What is Alban Pasquelin\'s day rate?',
                  a: `${RATES.fr.en} in France, ${RATES.ch.en} in Switzerland, ${RATES.remote.en} remote.`,
                },
              ]
            : []),
          {
            q: 'What technologies does Alban Pasquelin work with?',
            a: `Mainly ${KNOWS_ABOUT.slice(0, 8).join(', ')}. I build whole products solo, from the real-time engine up to the interface.`,
          },
          {
            q: 'What is Alban Pasquelin’s expertise in artificial intelligence?',
            a: 'I make software drivable by AI agents (310 MCP actions in AI Desktop Studio, about 600 over MCP and WebMCP in Trillion3D Editor, a Rust engine designed around MCP and UTCP), integrates local LLMs with Ollama and llama.cpp, evaluates agents on a reproducible bench in virtual machines, and specialises Qwen models with LoRA fine-tuning using MLX on Apple Silicon.',
          },
          {
            q: 'What has Alban Pasquelin built?',
            a: PROJECTS.map((p) => `${p.name}: ${p.tagline.en}`).join(' · '),
          },
          {
            q: 'Which companies has Alban Pasquelin worked for?',
            a: `${companies().join(', ')}, plus Peugeot and Leroy Merlin through Business Lab.`,
          },
        ]
  )
}

/**
 * Une FAQ n'est balisée que là où elle est lue : Google exige que chaque
 * question et sa réponse soient visibles sur la page qui les déclare.
 */
export function faqPageLd(lang: Lang, qa: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: qa.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function aiTopicLd(topic: AiTopic, lang: Lang, path = `ai/${topic.slug}`) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: topic.title[lang],
    description: topic.description[lang],
    abstract: topic.answer[lang],
    inLanguage: lang,
    url: abs(lang, path),
    image: ogImageUrl(lang, path),
    ...(topic.published ? { datePublished: topic.published } : {}),
    ...modified(path),
    keywords: topic.stack.join(', '),
    proficiencyLevel: 'Expert',
    isPartOf: { '@id': websiteId },
    author: { '@id': personId },
    about: topic.stack.map((name) => ({ '@type': 'Thing', name })),
    citation: topic.links.map((l) => l.href),
  }
}

/**
 * Les pages qui listent : missions, projets, sujets IA. Une `CollectionPage`
 * dont l'`ItemList` donne l'ordre et l'adresse de chaque fiche ; sans elle,
 * ces pages n'ont que le Person du layout et rien ne dit ce qu'elles
 * rassemblent.
 */
export function collectionLd(
  lang: Lang,
  path: string,
  name: string,
  description: string,
  items: readonly { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${abs(lang, path)}#page`,
    url: abs(lang, path),
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    image: ogImageUrl(lang, path),
    ...modified(path),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: abs(lang, item.path),
      })),
    },
  }
}

/** La page de contact : une `ContactPage` qui désigne la personne à joindre. */
export function contactPageLd(lang: Lang, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${abs(lang, 'contact')}#page`,
    url: abs(lang, 'contact'),
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': websiteId },
    mainEntity: { '@id': personId },
    image: ogImageUrl(lang, 'contact'),
    ...modified('contact'),
  }
}
