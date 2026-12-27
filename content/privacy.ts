import { PERSON } from './site.ts'
import type { I18n, I18nList } from './types'

/**
 * La page « Confidentialité et mentions légales ».
 *
 * Chaque phrase décrit ce que le code fait vraiment. Si l'un de ces points
 * change, change aussi ce fichier et sa date :
 *  - le formulaire : `components/ui/ContactForm.tsx` et le relais du serveur ;
 *  - la mesure d'audience : `lib/analytics.ts`, `public/shared/consent.v1.js` ;
 *  - les réglages gardés dans le navigateur : `ide-context.tsx`, `Shell.tsx`, `useEggs.ts`.
 */
export const PRIVACY_PATH = 'privacy'

/** Date de la dernière révision du texte, affichée sur la page. */
export const PRIVACY_UPDATED = '2026-12-27'

export interface PrivacySection {
  readonly id: string
  readonly title: I18n
  readonly paragraphs: I18nList
  readonly links?: readonly { readonly label: I18n; readonly href: string }[]
}

export const PRIVACY = {
  title: { fr: 'Confidentialité et mentions légales', en: 'Privacy and legal notice' },
  description: {
    fr: "Quelles données ce site utilise, pourquoi, combien de temps, qui les reçoit, et comment exercer vos droits ou retirer votre accord aux cookies.",
    en: 'Which data this site uses, why, for how long, who receives it, and how to exercise your rights or withdraw your consent to cookies.',
  },
  intro: {
    fr: "Je n'utilise que les données nécessaires pour vous répondre et, avec votre accord, pour compter les visites. Je ne vends aucune donnée. Je n'affiche aucune publicité.",
    en: 'I only use the data I need to answer you and, with your permission, to count visits. I sell no data. I show no advertising.',
  },
  updated: { fr: 'Dernière mise à jour :', en: 'Last updated:' },
  /** Le rappel sous le formulaire, à l'endroit où les données sont demandées. */
  formNotice: {
    fr: "Vos réponses servent uniquement à traiter votre demande. Le nom, l'email et le message sont nécessaires pour vous répondre.",
    en: 'Your answers are used only to handle your request. The name, email and message are needed to reply to you.',
  },
  formLink: { fr: 'Vos données et vos droits', en: 'Your data and your rights' },
  footerLink: { fr: 'Confidentialité', en: 'Privacy' },
} as const

export const PRIVACY_SECTIONS: readonly PrivacySection[] = [
  {
    id: 'controller',
    title: { fr: 'Qui est responsable', en: 'Who is responsible' },
    paragraphs: {
      fr: [
        `${PERSON.name} est responsable de l'utilisation de vos données. Pour toute question, écrivez à ${PERSON.email}.`,
        "Cette page s'applique à pasquelin.com, aidesktopstudio.com et trillion3d.com, ainsi qu'aux pages de présentation de map3D et de panels (pasquelin.github.io).",
      ],
      en: [
        `${PERSON.name} is the controller of your data. For any question, write to ${PERSON.email}.`,
        'This page applies to pasquelin.com, aidesktopstudio.com and trillion3d.com, and to the map3D and panels presentation pages (pasquelin.github.io).',
      ],
    },
  },
  {
    id: 'contact-form',
    title: { fr: 'Quand vous me contactez', en: 'When you contact me' },
    paragraphs: {
      fr: [
        "Le formulaire de pasquelin.com demande votre nom, votre email et votre message. La société est facultative. J'utilise ces données pour vous répondre et préparer une éventuelle mission.",
        "La base légale est l'article 6.1.b du RGPD si vous préparez un contrat avec moi. Dans les autres cas, c'est mon intérêt légitime à répondre aux messages que je reçois (article 6.1.f).",
        "Le message passe par mon propre serveur de messagerie. Si vous écrivez à mon adresse Gmail, ou si l'échange continue par cette adresse, Google traite aussi les emails.",
        "Je garde nos échanges 3 ans au plus après le dernier contact. Si une mission commence, je garde les documents du contrat pendant la durée que la loi impose.",
      ],
      en: [
        'The form on pasquelin.com asks for your name, email and message. The company is optional. I use this data to answer you and to prepare a possible engagement.',
        'The legal basis is Article 6(1)(b) GDPR if you are preparing a contract with me. In other cases, it is my legitimate interest in answering the messages I receive (Article 6(1)(f)).',
        'The message goes through my own mail server. If you write to my Gmail address, or if the conversation continues through it, Google also processes the emails.',
        'I keep our exchanges for 3 years at most after the last contact. If an engagement starts, I keep the contract documents for the period the law requires.',
      ],
    },
  },
  {
    id: 'audience',
    title: { fr: "Mesure d'audience", en: 'Audience measurement' },
    paragraphs: {
      fr: [
        "Google Analytics ne se charge qu'après votre accord (article 6.1.a du RGPD). Sans accord, aucune mesure ne part vers Google. Un refus ne change rien à l'utilisation du site.",
        "Avec votre accord, Google reçoit les pages vues, les clics, le défilement, la langue, des données techniques sur votre navigateur et votre adresse IP. Les textes que vous saisissez ne lui sont pas transmis.",
        "Les cookies « _ga » identifient votre navigateur. Ils durent 6 mois sur pasquelin.com, et 2 ans au plus sur les autres sites. Google garde les données détaillées 14 mois au plus.",
        "Google peut traiter ces données aux États-Unis. Google LLC adhère au cadre de protection des données UE–États-Unis, que la Commission européenne reconnaît comme adéquat.",
        "Pour retirer votre accord, ouvrez « Cookies » en bas de page. Le site efface alors les cookies de mesure.",
      ],
      en: [
        'Google Analytics only loads after you accept (Article 6(1)(a) GDPR). Without your consent, no measurement goes to Google. Declining changes nothing in how the site works.',
        'If you accept, Google receives page views, clicks, scrolling, the language, technical data about your browser, and your IP address. The text you type is not sent to it.',
        'The “_ga” cookies identify your browser. They last 6 months on pasquelin.com, and 2 years at most on the other sites. Google keeps detailed data for 14 months at most.',
        'Google may process this data in the United States. Google LLC takes part in the EU–US Data Privacy Framework, which the European Commission recognises as adequate.',
        'To withdraw your consent, open “Cookies” at the bottom of the page. The site then deletes the measurement cookies.',
      ],
    },
    links: [
      {
        label: { fr: 'Utilisation des données par Google', en: 'How Google uses data' },
        href: 'https://policies.google.com/technologies/partner-sites',
      },
    ],
  },
  {
    id: 'browser-storage',
    title: { fr: 'Ce qui reste dans votre navigateur', en: 'What stays in your browser' },
    paragraphs: {
      fr: [
        "Le cookie « site-analytics » garde votre choix pendant 6 mois. Il évite de vous reposer la question.",
        "Le site garde aussi vos réglages d'affichage : mode humain ou dev, terminal ouvert, hauteur du terminal, commandes cachées trouvées. Ces réglages restent sur votre appareil et ne me sont pas envoyés. Vous pouvez les effacer dans votre navigateur.",
      ],
      en: [
        'The “site-analytics” cookie keeps your choice for 6 months. It avoids asking you again.',
        'The site also keeps your display settings: human or dev mode, terminal open, terminal height, hidden commands found. These settings stay on your device and are not sent to me. You can delete them in your browser.',
      ],
    },
  },
  {
    id: 'hosting',
    title: { fr: 'Hébergement et journaux', en: 'Hosting and logs' },
    paragraphs: {
      fr: [
        "Le serveur enregistre l'adresse IP, la page demandée, la date et le navigateur. Ces journaux servent à la sécurité et au dépannage : c'est mon intérêt légitime (article 6.1.f). Ils sont gardés 12 mois au plus.",
        "pasquelin.com, aidesktopstudio.com et trillion3d.com sont hébergés par Scaleway dans l'Union européenne. Les pages de map3D et de panels sont hébergées par GitHub, qui reçoit votre adresse IP, y compris aux États-Unis.",
      ],
      en: [
        'The server records the IP address, the page requested, the date and the browser. These logs serve security and troubleshooting, which is my legitimate interest (Article 6(1)(f)). They are kept for 12 months at most.',
        'pasquelin.com, aidesktopstudio.com and trillion3d.com are hosted by Scaleway in the European Union. The map3D and panels pages are hosted by GitHub, which receives your IP address, including in the United States.',
      ],
    },
    links: [
      {
        label: { fr: 'Confidentialité chez GitHub', en: 'GitHub privacy statement' },
        href: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement',
      },
    ],
  },
  {
    id: 'rights',
    title: { fr: 'Vos droits', en: 'Your rights' },
    paragraphs: {
      fr: [
        "Vous pouvez demander l'accès à vos données, leur correction, leur effacement, leur limitation ou leur copie. Vous pouvez vous opposer aux utilisations fondées sur mon intérêt légitime, et retirer votre accord à tout moment.",
        `Écrivez à ${PERSON.email}. Je réponds en un mois au plus. Je ne prends aucune décision automatisée à partir de vos données.`,
        "Si ma réponse ne vous convient pas, vous pouvez déposer une réclamation à la CNIL.",
      ],
      en: [
        'You can ask to access, correct, erase, restrict or receive a copy of your data. You can object to uses based on my legitimate interest, and withdraw your consent at any time.',
        `Write to ${PERSON.email}. I answer within one month. I make no automated decision from your data.`,
        'If my answer does not satisfy you, you can lodge a complaint with the CNIL, the French authority, or with the authority of your country.',
      ],
    },
    links: [{ label: { fr: 'Déposer une réclamation à la CNIL', en: 'Lodge a complaint with the CNIL' }, href: 'https://www.cnil.fr/fr/plaintes' }],
  },
  {
    id: 'legal-notice',
    title: { fr: 'Mentions légales', en: 'Legal notice' },
    paragraphs: {
      fr: [
        `Éditeur et directeur de la publication : ${PERSON.name}, ${PERSON.email}, ${PERSON.phone}.`,
        "Hébergeur : Scaleway SAS, 8 rue de la Ville-l'Évêque, 75008 Paris, France, +33 1 84 13 00 42.",
      ],
      en: [
        `Publisher and publication director: ${PERSON.name}, ${PERSON.email}, ${PERSON.phone}.`,
        "Host: Scaleway SAS, 8 rue de la Ville-l'Évêque, 75008 Paris, France, +33 1 84 13 00 42.",
      ],
    },
  },
]
