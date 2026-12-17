import type { I18n, Lang } from './types'

export const t = (s: I18n, lang: Lang): string => s[lang]

export const UI = {
  // Navigation — file names in dev mode, plain words in human mode.
  nav: {
    whoami: { file: 'whoami.ts', label: { fr: 'Profil', en: 'Profile' } },
    experience: { file: 'experience/', label: { fr: 'Parcours', en: 'Experience' } },
    projects: { file: 'projects/', label: { fr: 'Projets', en: 'Projects' } },
    ai: { file: 'ai.md', label: { fr: 'IA', en: 'AI' } },
    contact: { file: 'contact.sh', label: { fr: 'Contact', en: 'Contact' } },
  },

  mode: {
    human: { fr: 'humain', en: 'human' },
    dev: { fr: 'dev', en: 'dev' },
    switchTo: {
      fr: 'Basculer la présentation',
      en: 'Switch presentation',
    },
  },

  available: { fr: 'Disponible', en: 'Available' },
  availableLong: {
    fr: 'Disponible maintenant, en freelance ou en CDI, à Paris ou à distance.',
    en: 'Available now, freelance or permanent, in Paris or remote.',
  },

  /** Shown in human mode only, so the developer reading over a manager's shoulder finds the rest. */
  devHint: {
    question: { fr: 'Vous êtes développeur ?', en: 'Are you a developer?' },
    action: { fr: 'Passez en mode dev', en: 'Switch to dev mode' },
  },

  actions: {
    newTab: { fr: '(nouvel onglet)', en: '(opens in a new tab)' },
    contact: { fr: 'Me contacter', en: 'Get in touch' },
    downloadCv: { fr: 'Télécharger le CV', en: 'Download CV' },
    engagements: { fr: 'Missions et tarifs', en: 'Engagements and rates' },
    cvPdf: { fr: 'CV en PDF', en: 'CV as PDF' },
    viewSource: { fr: 'Voir le code source', en: 'View source' },
    liveDemo: { fr: 'Démo en ligne', en: 'Live demo' },
    officialSite: { fr: 'Site officiel', en: 'Official site' },
    openScene: { fr: 'Visualiser', en: 'Visualise' },
    closeScene: { fr: 'Fermer la visualisation', en: 'Close visualisation' },
    openTerminal: { fr: 'Ouvrir le terminal', en: 'Open terminal' },
    closeTerminal: { fr: 'Réduire le terminal', en: 'Collapse terminal' },
    back: { fr: 'Retour', en: 'Back' },
    showMore: { fr: 'Voir plus', en: 'Show more' },
    showLess: { fr: 'Voir moins', en: 'Show less' },
  },

  headings: {
    images: { fr: 'Images', en: 'Images' },
    experience: { fr: 'Parcours', en: 'Experience' },
    projects: { fr: 'Projets personnels', en: 'Personal projects' },
    projectsPage: { fr: 'Projets', en: 'Projects' },
    startups: { fr: 'Startups que je construis', en: 'Startups I build' },
    stack: { fr: 'Technologies', en: 'Technologies' },
    awards: { fr: 'Distinctions', en: 'Awards' },
    clients: { fr: 'Clients', en: 'Clients' },
    trustedBy: { fr: "Ils m'ont fait confiance", en: 'Trusted by' },
    doctrine: { fr: 'Méthode', en: 'Method' },
    results: { fr: 'Résultats', en: 'Results' },
    elsewhere: { fr: 'Ailleurs', en: 'Elsewhere' },
    inspector: { fr: 'Inspecteur', en: 'Inspector' },
    related: { fr: 'Voir aussi', en: 'See also' },
    cv: { fr: 'CV', en: 'CV' },
    links: { fr: 'Liens', en: 'Links' },
    availability: { fr: 'Disponibilité', en: 'Availability' },
    rates: { fr: 'Tarifs', en: 'Rates' },
    services: { fr: 'Prestations', en: 'Services' },
    edge: { fr: "Quand m'appeler", en: 'When to call me' },
    ways: { fr: 'Comment je travaille', en: 'How I work' },
    engagements: { fr: 'Missions', en: 'Engagements' },
    testimonials: { fr: 'Témoignages', en: 'Testimonials' },
    start: { fr: 'Démarrage', en: 'Start' },
    zones: { fr: 'Où', en: 'Where' },
    education: { fr: 'Formation', en: 'Education' },
    languages: { fr: 'Langues', en: 'Languages' },
    faq: { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
    aiTopics: { fr: 'Expertises IA', en: 'AI expertise' },
  },

  contact: {
    imagesLicense: {
      fr: "Les captures d'écran et les images de ce site sont © Alban Pasquelin, tous droits réservés. Pour en réutiliser une, écrivez-moi avec le formulaire ci-dessus.",
      en: 'The screenshots and images on this site are © Alban Pasquelin, all rights reserved. To reuse one, write to me with the form above.',
    },
    title: { fr: 'Parlons de votre projet', en: "Let's talk about your project" },
    ctaLead: {
      fr: 'Un produit à faire évoluer, une équipe à épauler ?',
      en: 'A product to move forward, a team to back up?',
    },
    intro: {
      fr: "Décrivez le besoin en quelques lignes. Je réponds sous 24 heures ouvrées.",
      en: 'Describe the need in a few lines. I reply within one working day.',
    },
    description: {
      fr: "Contacter Alban Pasquelin, lead dev front-end et IA, pour une mission ou un CDI : formulaire, email ou téléphone, réponse sous 24 h.",
      en: "Contact Alban Pasquelin, lead front-end and AI developer, for a contract or a permanent role: form, email or phone, reply within one working day.",
    },
    name: { fr: 'Votre nom', en: 'Your name' },
    email: { fr: 'Votre email', en: 'Your email' },
    company: { fr: 'Société (facultatif)', en: 'Company (optional)' },
    message: { fr: 'Votre message', en: 'Your message' },
    messagePlaceholder: {
      fr: 'Le contexte, ce que vous cherchez à construire, et le calendrier si vous en avez un.',
      en: 'The context, what you are trying to build, and the timeline if you have one.',
    },
    send: { fr: 'Envoyer le message', en: 'Send message' },
    sending: { fr: 'Envoi en cours', en: 'Sending' },
    sent: { fr: 'Message envoyé. Je reviens vers vous sous 24 heures ouvrées.', en: 'Message sent. I will come back to you within one working day.' },
    failed: {
      fr: "L'envoi a échoué. Écrivez-moi directement à",
      en: 'Sending failed. Write to me directly at',
    },
    errName: { fr: 'Indiquez votre nom.', en: 'Enter your name.' },
    errEmail: { fr: 'Indiquez une adresse email valide.', en: 'Enter a valid email address.' },
    errMessage: { fr: 'Écrivez quelques mots sur votre projet.', en: 'Write a few words about your project.' },
    orDirect: { fr: 'Ou directement', en: 'Or directly' },
    throttled: {
      fr: 'Trop de messages envoyés depuis cette connexion. Réessayez dans quelques minutes, ou écrivez à',
      en: 'Too many messages from this connection. Try again in a few minutes, or write to',
    },
  },

  testimonial: {
    translated: { fr: "Traduit de l'anglais", en: 'Translated from French' },
    via: { fr: 'sur', en: 'on' },
  },

  meta: {
    experienceIntro: {
      fr: 'Les missions et les entreprises, avec ce qui en est sorti.',
      en: 'The engagements and the companies, and what came out of them.',
    },
    /** Titres d'onglet des pages liste, distincts de leur h1 : des mots qu'on cherche. */
    experienceTitle: { fr: 'Parcours : lead dev, architecte, CTO', en: 'Career: lead developer, architect, CTO' },
    projectsTitle: { fr: 'Projets : startups, IA, 3D Three.js', en: 'Projects: startups, AI, Three.js 3D' },
    contactTitle: { fr: 'Contacter un lead dev front-end et IA', en: 'Contact a lead front-end and AI developer' },
    experienceDescription: {
      fr: "Vingt ans de missions : CTO de GoSecure et RetroRoads, architecte IPTV de MyTF1, refonte du CMS de TF1, pôle TV de Molotov, Ardian, Arte.",
      en: "Twenty years of work: CTO of GoSecure and RetroRoads, IPTV architect for MyTF1, TF1's CMS rebuild, head of TV at Molotov, Ardian, Arte.",
    },
    startupsIntro: {
      fr: "Deux produits en production dont je tiens l'architecture de bout en bout, comme cofondateur et CTO : le mobile, les montres, les consoles temps réel, l'API et l'exploitation.",
      en: 'Two products in production whose architecture I own end to end as co-founder and CTO: mobile, watches, real-time consoles, the API and operations.',
    },
    projectsIntro: {
      fr: "Coder reste ma passion, et c'est ici que je teste les technologies avant de les proposer à un client. Ces projets, je les mène seul et sur mon temps libre : des produits complets, du moteur jusqu'à l'interface.",
      en: 'Coding is still my passion, and this is where I try technologies out before I bring them to a client. I build these projects alone, in my own time: whole products, from the engine up to the interface.',
    },
    projectsDescription: {
      fr: "Mes startups GoSecure et RetroRoads, et mes projets open source : AI Desktop Studio, le moteur 3D WebGPU Trillion3D, map3D et panels.",
      en: "My startups GoSecure and RetroRoads, and my open-source projects: AI Desktop Studio, the Trillion3D WebGPU engine, map3D and panels.",
    },
  },
} as const
