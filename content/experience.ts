import type { Experience } from './types'

/**
 * Career, from Alban's CV. Nothing here is inferred: every date, title and
 * figure comes from the source document.
 */
export const EXPERIENCE: readonly Experience[] = [
  {
    slug: 'gosecure',
    seoTitle: { fr: "GoSecure : cofondateur et CTO", en: "GoSecure: co-founder and CTO" },
    meta: { fr: "Cofondateur et CTO de GoSecure depuis 2017 : sécurité personnelle connectée, app mobile, montres, console opérateur temps réel. Lauréate Propulse 2026.", en: "Co-founder and CTO of GoSecure since 2017: connected personal safety, mobile app, watches, real-time operator console. Selected by Propulse 2026." },
    company: 'GoSecure',
    brand: 'GoSecure',
    role: { fr: 'Cofondateur et CTO', en: 'Co-founder and CTO' },
    period: { from: 2017, to: 'present' },
    pitch: { fr: 'La plateforme de sécurité personnelle connectée', en: 'The connected personal-safety platform' },
    fn: 'function dispatchAlert(alert: GeolocatedAlert): OperatorResponse',
    answer: {
      fr: "Alban Pasquelin est cofondateur et CTO de GoSecure, plateforme de sécurité personnelle connectée en production depuis 2017 : application mobile, montres, console opérateur temps réel et back-office, lauréate 2026 du programme Propulse de l'Agence Innovation pour les Transports.",
      en: 'Alban Pasquelin is co-founder and CTO of GoSecure, a connected personal-safety platform in production since 2017: a mobile app, watches, a real-time operator console and a back office, selected by the 2026 Propulse programme of the French Transport Innovation Agency.',
    },
    lead: {
      fr: "Je suis cofondateur et CTO de GoSecure, une plateforme de sécurité personnelle connectée en production depuis 2017 chez des entreprises et des collectivités : application mobile, montres, console opérateur temps réel et back-office. Elle est lauréate 2026 du programme Propulse de l'Agence Innovation pour les Transports.",
      en: 'I am co-founder and CTO of GoSecure, a connected personal-safety platform in production since 2017 with companies and local authorities: a mobile app, watches, a real-time operator console and a back office. It was selected by the 2026 Propulse programme of the French Transport Innovation Agency.',
    },
    shots: [
      { file: 'console-operateur', caption: { fr: "La console opérateur : la carte, les zones surveillées et les alertes par priorité", en: 'The operator console: the map, the monitored zones and alerts by priority' } },
      { file: 'alerte-en-direct', caption: { fr: "Une alerte en cours : chat avec photo, statut, visio avec la personne et fiche usager", en: 'A live alert: chat with a photo, status, video call with the person and user record' } },
      { file: 'correlation', caption: { fr: "Plusieurs alertes regroupées en un événement, avec les agents disponibles autour", en: 'Several alerts grouped into one event, with the agents available nearby' } },
      { file: 'application-mobile', caption: { fr: "L'application mobile : le bouton d'urgence, et la consigne qui arrive sur l'écran verrouillé", en: 'The mobile app: the emergency button, and the instruction landing on the lock screen' } },
      { file: 'dispatch', caption: { fr: "Le dispatch : la charge de chaque opérateur et les alertes en attente d'assignation", en: 'Dispatch: each operator’s load and the alerts waiting to be assigned' } },
      { file: 'zones', caption: { fr: "Les zones d'une structure, tracées sur la carte, de la rue au continent", en: 'A client’s zones, drawn on the map, from a street to a continent' } },
      { file: 'back-office', caption: { fr: "Le back-office : entreprises, utilisateurs, contrats et journal d'audit (données de démonstration)", en: 'The back office: companies, users, contracts and audit log (demo data)' } },
      { file: 'console-2018', caption: { fr: "D'où l'on vient : la console de 2018, alerte de population dans un rayon d'un kilomètre", en: 'Where it started: the 2018 console, a population alert within a one-kilometre radius' } },
    ],
    body: {
      fr: [
        "GoSecure relie une personne en danger aux équipes capables d'intervenir. Une alerte géolocalisée part du téléphone ou de la montre, avec photo, vidéo ou appel, et arrive sur une console où un opérateur la reçoit, la qualifie et coordonne la réponse.",
        "J'en ai conçu l'architecture d'ensemble et je la tiens en production depuis 2017. Le plus difficile est de garantir que chaque message arrive, à chaque fois, même sur un mauvais réseau, même à trois heures du matin.",
        "La suite compte six briques : une API GraphQL temps réel, l'application iOS et Android, des applications Wear OS et watchOS (SOS et détection de chute), la console opérateur, un back-office multi-tenant, et un serveur de tuiles cartographiques auto-hébergé.",
        "Côté opérateur : corrélation des alertes proches en un seul événement, dispatch des agents par rayon, visio et audio en direct avec la personne, diffusion de crise par zone (notification, SMS, e-mail) et un assistant IA qui aide à qualifier.",
        "La plateforme se branche par API sur les systèmes du client et remonte des tableaux de bord. Elle a été retenue en 2026 par le programme Propulse de l'Agence Innovation pour les Transports.",
      ],
      en: [
        'GoSecure connects a person in danger to the teams who can reach them. A geolocated alert leaves the phone or the watch, carrying a photo, a video or a call, and lands on a console where an operator receives it, assesses it and coordinates the response.',
        'I designed the whole architecture and have kept it in production since 2017. The hard part is guaranteeing that every message arrives, every single time, on a poor network, at three in the morning.',
        'The suite has six parts: a real-time GraphQL API, the iOS and Android app, Wear OS and watchOS apps (SOS and fall detection), the operator console, a multi-tenant back office, and a self-hosted map tile server.',
        'On the operator side: nearby alerts are correlated into a single event, agents are dispatched by radius, live video and audio reach the person, crisis messages go out by zone (push, SMS, e-mail), and an AI assistant helps assess.',
        'The platform plugs into the client’s systems through APIs and reports into dashboards. It was selected in 2026 by the Propulse programme of the French Transport Innovation Agency.',
      ],
    },
    code: [
      'const alert = mobileApp.raise({ position: gps(), media: [photo, video, call] })',
      'const platform = architect({ from: mobileApp, to: realtimeBackend }).keepUp(since(2017))',
      'const suite = [graphqlApi, mobileApp, watchApps, operatorConsole, backOffice, tileServer]',
      'console.correlate(alerts).dispatch(agents, { radius }).broadcast(zone, [push, sms, email])',
      'clientSystems.integrate({ via: \'api\' }).report(operationDashboards)',
    ],
    metrics: [
      { value: '2017', label: { fr: 'en production depuis', en: 'in production since' } },
      { value: '6', label: { fr: 'applications dans la suite', en: 'apps in the suite' } },
      { value: '2026', label: { fr: 'lauréate Propulse', en: 'Propulse programme' } },
    ],
    stack: ['React Native', 'Expo', 'React 19', 'GraphQL', 'Node.js', 'MySQL', 'Redis', 'RabbitMQ', 'Socket.IO', 'LiveKit', 'Kotlin', 'Swift', 'Keycloak'],
    scene: 'alertNetwork',
    url: 'https://gosecure.fr',
  },
  {
    slug: 'retroroads',
    seoTitle: { fr: "RetroRoads : cofondateur et CTO", en: "RetroRoads: co-founder and CTO" },
    meta: { fr: "Cofondateur et CTO de RetroRoads, le réseau social des passionnés d'automobile sur l'App Store : API GraphQL, app Expo, CarPlay, vingt langues.", en: "Co-founder and CTO of RetroRoads, the social network for car enthusiasts on the App Store: GraphQL API, Expo app, CarPlay, twenty languages." },
    company: 'RetroRoads',
    brand: 'RetroRoads',
    role: { fr: 'Cofondateur et CTO', en: 'Co-founder and CTO' },
    period: { from: 2026, to: 'present' },
    pitch: { fr: "Le réseau social des passionnés d'automobile", en: 'The social network for car enthusiasts' },
    fn: 'function buildRetroRoads(schema: GraphQLSchema): [Api, AdminPanel, MobileApp]',
    answer: {
      fr: "Alban Pasquelin est cofondateur et CTO de RetroRoads depuis mai 2026, le réseau social des passionnés d'automobile publié sur l'App Store, dont il a architecturé l'API GraphQL, le back-office et l'application mobile Expo, avec navigation guidée, CarPlay et vingt langues.",
      en: 'Alban Pasquelin has been co-founder and CTO of RetroRoads since May 2026, the social network for car enthusiasts, live on the App Store, whose three parts he architected: a GraphQL API, a back office and an Expo mobile app with turn-by-turn navigation, CarPlay and content in twenty languages.',
    },
    lead: {
      fr: "Je suis cofondateur et CTO de RetroRoads depuis mai 2026, le réseau social des passionnés d'automobile, publié sur l'App Store. J'en ai architecturé les trois briques : une API GraphQL, un back-office et une application mobile Expo avec navigation guidée, CarPlay et contenus en vingt langues.",
      en: 'I have been co-founder and CTO of RetroRoads since May 2026, the social network for car enthusiasts, live on the App Store. I architected its three parts: a GraphQL API, a back office and an Expo mobile app with turn-by-turn navigation, CarPlay and content in twenty languages.',
    },
    shots: [
      { file: 'application', caption: { fr: "La communauté, le garage et la création rapide : trois écrans de l'application", en: 'Community, garage and quick create: three screens of the app' } },
      { file: 'navigation', caption: { fr: "La navigation guidée virage par virage, pensée pour la balade (visuels de campagne)", en: 'Turn-by-turn navigation, built for the drive (campaign visuals)' } },
      { file: 'garage', caption: { fr: "Le garage numérique et les publications, chacune avec sa visibilité", en: 'The digital garage and posts, each with its own visibility' } },
      { file: 'communaute', caption: { fr: "« La communauté automobile » : la bannière de la fiche Google Play", en: '“The car community”: the Google Play listing banner' } },
    ],
    body: {
      fr: [
        "RetroRoads est le réseau social des passionnés d'automobile : garage numérique, publications, stories, messagerie avec appels audio et vidéo, clubs, agenda des rassemblements et balades enregistrées qui deviennent des parcours partagés. L'application est publiée sur l'App Store.",
        "Le schéma GraphQL est la source de vérité. Les applications clientes consomment un miroir de types généré depuis ce schéma. Quand l'API change, elles le savent dès la compilation, avant qu'un utilisateur ne tombe sur un écran vide.",
        "Un service unique décide de la visibilité de chaque contenu (public, communauté, amis, privé), au lieu de la disperser dans chaque requête. Une règle de confidentialité se change à un seul endroit. Le contenu est traduit en vingt langues, l'interface en sept.",
        "L'application mobile embarque des cartes natives, l'enregistrement GPS des balades en arrière-plan, une navigation guidée virage par virage et CarPlay, parce qu'un carnet de route se consulte au volant. Elle reste utilisable hors ligne et se resynchronise d'elle-même.",
      ],
      en: [
        'RetroRoads is the social network for car enthusiasts: a digital garage, posts, stories, messaging with audio and video calls, clubs, a meet-up calendar and recorded drives that become shared routes. The app is live on the App Store.',
        'The GraphQL schema is the source of truth. Client apps consume a mirror of types generated from that schema. When the API changes, they find out at compile time, before any user hits an empty screen.',
        'Who can see which content (public, community, friends, private) is decided by a single service instead of being scattered across every query. A privacy rule changes in one place. Content is translated into twenty languages, the interface into seven.',
        'The mobile app carries native maps, background GPS recording of drives, turn-by-turn navigation and CarPlay, because a road log gets read at the wheel. It keeps working offline and resyncs on its own.',
      ],
    },
    code: [
      'const [api, adminPanel, mobileApp] = build({ from: schema }).publish(appStore)',
      'type ClientTypes = CodegenMirror<typeof schema> // one source of truth',
      'const visible = visibilityService.resolve(content, viewer, locale)',
      'expoApp.use(nativeMaps, gpsRouteRecorder, turnByTurn, carPlay, offlineQueue)',
    ],
    metrics: [
      { value: '3', label: { fr: 'briques architecturées', en: 'systems architected' } },
      { value: '20', label: { fr: 'langues de contenu', en: 'content languages' } },
      { value: 'iOS', label: { fr: "publiée sur l'App Store", en: 'live on the App Store' } },
    ],
    stack: ['Expo', 'React Native', 'React 19', 'GraphQL', 'Apollo', 'TypeGraphQL', 'TypeORM', 'MySQL', 'Redis', 'RabbitMQ', 'Mapbox', 'CarPlay'],
    url: 'https://retroroads.fr',
  },
  {
    slug: 'ardian',
    seoTitle: { fr: "Ardian : refonte React d'un outil métier", en: "Ardian: React rebuild of a business tool" },
    meta: { fr: "Chez Ardian (2025-2026), refonte React d'un outil métier stratégique : modernisation de la stack, design system, intégration et expérience utilisateur.", en: "At Ardian (2025-2026), a React rebuild of a strategic business tool: a modernised stack, a design system, integration and user experience." },
    company: 'Ardian',
    brand: 'Ardian',
    role: { fr: 'Développeur front-end React sur une refonte applicative', en: 'React front-end developer on an internal tool rebuild' },
    period: { from: 2025, to: 2026 },
    fn: 'function modernizeBusinessTool(tool: InvestmentWorkflow): ReactFrontend',
    answer: {
      fr: "Alban Pasquelin est intervenu chez Ardian de juillet 2025 à janvier 2026 sur la refonte d'un outil métier stratégique : modernisation de la stack et de l'expérience utilisateur, design system et intégration des maquettes Figma.",
      en: 'Alban Pasquelin worked at Ardian from July 2025 to January 2026 on the rebuild of a strategic internal tool: stack and user-experience modernisation, a design system, and Figma implementation.',
    },
    lead: {
      fr: "Chez Ardian, de juillet 2025 à janvier 2026, j'ai travaillé sur la refonte d'un outil métier stratégique : modernisation de la stack et de l'expérience utilisateur, design system et intégration des maquettes Figma.",
      en: "At Ardian, from July 2025 to January 2026, I worked on the rebuild of a strategic internal tool: stack and user-experience modernisation, a design system, and Figma implementation.",
    },
    body: {
      fr: [
        "Ardian est une société d'investissement. L'outil refondu est utilisé quotidiennement par les équipes métier : il ne pouvait pas devenir plus lent ni moins fiable en changeant de peau.",
        "J'ai participé à l'architecture front, monté le design system, intégré les maquettes Figma et branché les APIs REST existantes. Moderniser la stack sans faire perdre leurs repères aux utilisateurs est la moitié du travail.",
        "Le travail s'est fait avec les équipes design et back-end, avec tests, revues de code et documentation : le niveau de qualité qu'exige un outil du secteur financier.",
      ],
      en: [
        'Ardian is an investment firm. The rebuilt tool is used daily by the business teams: it could not become slower or less reliable while changing its skin.',
        'I contributed to the front-end architecture, built the design system, implemented the Figma designs and wired up the existing REST APIs. Modernising the stack without making users lose their bearings is half the job.',
        'The work was done alongside the design and back-end teams, with tests, code reviews and documentation: the quality bar a financial-sector tool demands.',
      ],
    },
    code: [
      'const tool = investmentTeams.dailyDriver // never slower, never less reliable',
      'const ui = designSystem(tailwind, daisyUI).from(figmaSpecs).bind(restApi)',
      'review(ui, { tests, codeReview, docs }) // financial-grade quality',
    ],
    metrics: [],
    stack: ['React', 'Tailwind CSS', 'DaisyUI', 'REST', 'Figma'],
  },
  {
    slug: 'tf1-edito',
    seoTitle: { fr: "e-TF1 : refonte du CMS Edito en React", en: "e-TF1: Edito CMS rebuild in React" },
    meta: { fr: "J'ai piloté la refonte du CMS Edito de TF1 (2024-2025) : migration de Vue.js vers React en TypeScript intégral, sans rupture de données ni de service.", en: "I led the rebuild of TF1's Edito CMS (2024-2025): a move from Vue.js to React in strict TypeScript, with no data loss and no service break." },
    company: 'e-TF1',
    brand: 'TF1',
    role: { fr: 'Responsable de la refonte du CMS Edito', en: 'Edito CMS rebuild lead' },
    period: { from: 2024, to: 2025 },
    fn: 'function rebuildEditoCMS(cms: VueApp): TypedReactCMS',
    answer: {
      fr: "Alban Pasquelin a piloté la refonte du CMS Edito de TF1 de janvier 2024 à juillet 2025, migrant le front de Vue.js vers React avec un TypeScript intégral, sans rupture d'intégrité des données et avec plus de 30 % de temps de chargement gagnés.",
      en: 'Alban Pasquelin led the rebuild of TF1\'s Edito CMS from January 2024 to July 2025, migrating the front end from Vue.js to React with end-to-end TypeScript, preserving data integrity throughout and cutting load times by more than 30%.',
    },
    lead: {
      fr: "De janvier 2024 à juillet 2025, j'ai piloté la refonte du CMS Edito de TF1 : migration du front de Vue.js vers React avec un TypeScript intégral, sans rupture d'intégrité des données, et plus de 30 % de temps de chargement gagnés.",
      en: "From January 2024 to July 2025, I led the rebuild of TF1's Edito CMS: the front end moved from Vue.js to React with end-to-end TypeScript, data integrity held throughout, and load times dropped by more than 30%.",
    },
    body: {
      fr: [
        "Edito est l'outil avec lequel les équipes éditoriales de TF1 fabriquent ce que voient les téléspectateurs. Il ne peut pas s'arrêter : une rédaction publie tous les jours.",
        "La migration de Vue.js vers React s'est donc faite progressivement, l'ancien et le nouveau cohabitant dans la même application. Personne n'a eu à attendre une grande bascule, et l'intégrité des données a été préservée d'un bout à l'autre.",
        "Le passage à TypeScript intégral a fait chuter les régressions en production : une erreur de structure apparaît dès la compilation. Les échanges client-serveur passent par GraphQL avec validation de schéma, et l'interface est construite en composants atomiques.",
        "Les temps de chargement ont baissé de plus de trente pour cent. Pour une rédaction qui publie toute la journée, c'est du temps rendu aux gens.",
      ],
      en: [
        'Edito is the tool TF1\'s editorial teams use to build what viewers see. It cannot stop: a newsroom publishes every day.',
        'So the Vue.js-to-React migration ran incrementally, old and new living side by side in the same application. Nobody had to wait for a big-bang switchover, and data integrity held throughout.',
        'Moving to end-to-end TypeScript sharply cut production regressions: a structural mistake shows up at compile time. Client-server exchange goes through GraphQL with schema validation, and the interface is built from atomic components.',
        'Load times dropped by more than thirty percent. For a newsroom publishing all day, that is time handed back to people.',
      ],
    },
    code: [
      'const cms = editorialTeams.publishTo(viewers) // every single day',
      'for (const screen of cms.screens) migrate(screen, { from: vue, to: react })',
      'type EditoPayload = ApolloCodegen<typeof editoSchema>',
      'expect(loadTime).toBeLessThan(before * 0.7)',
    ],
    metrics: [
      { value: '30 %', label: { fr: 'de temps de chargement gagnés', en: 'faster load times' } },
      { value: '0', label: { fr: 'jour de gel éditorial', en: 'days of editorial freeze' } },
    ],
    stack: ['React', 'TypeScript', 'GraphQL', 'Apollo', 'Tailwind CSS', 'Vue.js'],
    scene: 'migration',
  },
  {
    slug: 'tf1-mytf1',
    seoTitle: { fr: "e-TF1 : architecte IPTV de MyTF1", en: "e-TF1: IPTV architect for MyTF1" },
    meta: { fr: "Architecte IPTV chez e-TF1 (2021-2024) : MyTF1 refondu sur toutes les box opérateurs françaises depuis une seule base de code, Android TV, WebOS et WPE.", en: "IPTV architect at e-TF1 (2021-2024): MyTF1 rebuilt for every French operator set-top box from one codebase, on Android TV, WebOS and WPE." },
    company: 'e-TF1',
    brand: 'TF1',
    role: { fr: 'Architecte IPTV de MyTF1 multi-plateformes', en: 'IPTV architect for MyTF1 across all platforms' },
    period: { from: 2021, to: 2024 },
    fn: 'function unifyMyTF1(fleet: OperatorSetTopBox[]): SingleCodebase',
    answer: {
      fr: "Alban Pasquelin a été architecte IPTV chez e-TF1 de janvier 2021 à janvier 2024, refondant MyTF1 sur l'ensemble des box opérateurs françaises depuis une seule base de code (Android TV, WebOS et WPE), avec publicité dynamique SCTE-35 intégrée à l'écosystème Freewheel.",
      en: 'Alban Pasquelin was IPTV architect at e-TF1 from January 2021 to January 2024, rebuilding MyTF1 across every French operator set-top box from a single codebase (Android TV, WebOS and WPE), with SCTE-35 dynamic ad insertion integrated into the Freewheel stack.',
    },
    lead: {
      fr: "De janvier 2021 à janvier 2024, j'ai été architecte IPTV chez e-TF1 : j'ai refondu MyTF1 sur l'ensemble des box opérateurs françaises depuis une seule base de code (Android TV, WebOS et WPE), avec publicité dynamique SCTE-35 intégrée à l'écosystème Freewheel.",
      en: "From January 2021 to January 2024, I was IPTV architect at e-TF1: I rebuilt MyTF1 across every French operator set-top box from a single codebase (Android TV, WebOS and WPE), with SCTE-35 dynamic ad insertion integrated into the Freewheel stack.",
    },
    body: {
      fr: [
        "L'application TF1 doit tourner sur les box de tous les opérateurs français. Chaque box a son système, sa télécommande et sa puissance, et certaines ont dix ans. La réponse habituelle est d'écrire une application par système, puis de les maintenir séparément.",
        "J'ai refondu l'ensemble en une seule base de code, déployée sur Android TV, WebOS et WPE. Une correction est écrite une fois et arrive partout. Une fonctionnalité sort le même jour sur tout le parc.",
        "Les sites en marque blanche des chaînes thématiques du groupe, comme Ushuaïa TV, sont générés automatiquement depuis la même base : une nouvelle chaîne ne demande plus un nouveau projet.",
        "La publicité est insérée dans le direct au standard SCTE-35, intégré à l'écosystème Freewheel : le flux porte des marqueurs indiquant où placer un spot, et chaque spectateur reçoit le sien sans que l'image ne saute.",
      ],
      en: [
        'The TF1 app has to run on the set-top boxes of every French operator. Each box has its own system, its own remote and its own horsepower, and some are ten years old. The usual answer is one app per system, then maintaining them separately.',
        'I rebuilt all of it into a single codebase deployed on Android TV, WebOS and WPE. A fix is written once and lands everywhere. A feature ships on the same day across the whole fleet.',
        'White-label sites for the group\'s thematic channels, such as Ushuaïa TV, are generated automatically from that same codebase: a new channel no longer means a new project.',
        'Advertising is inserted into the live stream using SCTE-35, integrated with the Freewheel stack: the feed carries markers saying where a spot belongs, and each viewer receives their own without the picture ever stuttering.',
      ],
    },
    code: [
      'const fleet = frenchOperators.flatMap((operator) => operator.setTopBoxes)',
      'const myTF1 = reactNativeWeb.buildOnce().deployTo(androidTV, webOS, wpe)',
      'thematicChannels.forEach((channel) => generateWhiteLabelSite(channel))',
      'liveStream.on(\'scte35\', (cue) => freewheel.insertAd(cue, viewer))',
    ],
    metrics: [
      { value: '1', label: { fr: 'base de code', en: 'codebase' } },
      { value: '3', label: { fr: 'systèmes de box', en: 'set-top box systems' } },
      { value: 'SCTE-35', label: { fr: 'publicité dynamique', en: 'dynamic ad insertion' } },
    ],
    stack: ['React Native', 'React Native Web', 'Android TV', 'WebOS', 'WPE', 'SCTE-35', 'Freewheel'],
    scene: 'convergence',
  },
  {
    slug: 'innso',
    seoTitle: { fr: "Innso : développeur front senior", en: "Innso: senior front-end developer" },
    meta: { fr: "Développeur front senior chez Innso (2019-2020) : refonte de la plateforme de relation client et création d'un studio de conception de chatbots.", en: "Senior front-end developer at Innso (2019-2020): a rebuild of the customer-service platform and a studio for designing chatbots." },
    company: 'Innso',
    role: { fr: 'Développeur front senior', en: 'Senior front-end developer' },
    period: { from: 2019, to: 2020 },
    fn: 'function rebuildCustomerRelations(legacy: SupportPlatform): ChatbotStudio',
    answer: {
      fr: "Alban Pasquelin a été développeur front senior chez Innso de mars 2019 à décembre 2020, refondant la plateforme de relation client et construisant un studio de conception de chatbots.",
      en: 'Alban Pasquelin was a senior front-end developer at Innso from March 2019 to December 2020, rebuilding the customer-relations platform and building a chatbot design studio.',
    },
    lead: {
      fr: "De mars 2019 à décembre 2020, j'ai été développeur front senior chez Innso : j'ai refondu la plateforme de relation client et construit un studio de conception de chatbots.",
      en: "From March 2019 to December 2020, I was a senior front-end developer at Innso: I rebuilt the customer-relations platform and built a chatbot design studio.",
    },
    body: {
      fr: [
        "Refonte de la plateforme de relation client : architecture front, et un studio dans lequel des équipes non techniques dessinent des parcours de chatbot au lieu de les faire coder.",
        "L'application est cross-platform, iOS et Android depuis la même base.",
      ],
      en: [
        'A rebuild of the customer-relations platform: front-end architecture, plus a studio where non-technical teams draw chatbot journeys instead of having them coded.',
        'The application is cross-platform, iOS and Android from the same codebase.',
      ],
    },
    code: [
      'const platform = rebuild(legacy, { with: [vue, vuex, vuetify] })',
      'chatbotStudio.let(supportTeams).design(journeys) // without writing code',
    ],
    metrics: [],
    stack: ['Vue.js', 'Vuex', 'Vuetify', 'iOS', 'Android'],
  },
  {
    slug: 'infopro-digital',
    seoTitle: { fr: "Infopro Digital : webinars en Vue.js", en: "Infopro Digital: Vue.js webinar platform" },
    meta: { fr: "Chez Infopro Digital (2018-2019), une plateforme de webinars temps réel en Vue.js et OpenTok, qui a permis au groupe d'internaliser ses événements.", en: "At Infopro Digital (2018-2019), a real-time webinar platform in Vue.js and OpenTok that let the group bring its online events in-house." },
    company: 'Infopro Digital',
    brand: 'Infopro Digital',
    role: { fr: 'Développeur front-end Vue.js, plateforme de webinars', en: 'Vue.js front-end developer, webinar platform' },
    period: { from: 2018, to: 2019 },
    fn: 'function buildWebinarPlatform(brands: B2BMediaBrand[]): LiveEventsApp',
    answer: {
      fr: "Alban Pasquelin a conçu et développé chez Infopro Digital, de décembre 2018 à mars 2019, une plateforme de webinars en temps réel en Vue.js et OpenTok, qui a permis au groupe d'internaliser les événements virtuels de ses marques médias B2B.",
      en: 'From December 2018 to March 2019, Alban Pasquelin designed and built a real-time webinar platform at Infopro Digital in Vue.js and OpenTok, which let the group bring the virtual events of its B2B media brands in-house.',
    },
    lead: {
      fr: "De décembre 2018 à mars 2019, j'ai conçu et développé chez Infopro Digital une plateforme de webinars en temps réel en Vue.js et OpenTok, qui a permis au groupe d'internaliser les événements virtuels de ses marques médias B2B.",
      en: "From December 2018 to March 2019, I designed and built a real-time webinar platform at Infopro Digital in Vue.js and OpenTok, which let the group bring the virtual events of its B2B media brands in-house.",
    },
    body: {
      fr: [
        "Infopro Digital édite de nombreuses marques médias B2B. Le groupe voulait internaliser ses webinars, pour mieux les personnaliser et réduire leur coût d'exploitation.",
        "J'ai conçu et développé l'application en Vue.js, avec l'API OpenTok pour la vidéo en temps réel : tchat en direct, partage d'écran, diffusion de vidéos, et une interface pour les présentateurs comme pour les participants.",
        "La qualité vidéo a été optimisée pour des réseaux variés, et l'architecture découpée en modules, pour que la plateforme s'adapte aux besoins de chaque marque.",
      ],
      en: [
        'Infopro Digital publishes many B2B media brands. The group wanted to bring its webinars in-house, to tailor them better and cut their running costs.',
        'I designed and built the application in Vue.js, with the OpenTok API for real-time video: live chat, screen sharing, video broadcast, and an interface for presenters as well as attendees.',
        'Video quality was tuned for all kinds of networks, and the architecture split into modules, so the platform adapts to what each brand needs.',
      ],
    },
    code: [
      'const platform = internalise(webinars, { for: infoproBrands })',
      'const room = opentok.session({ video, screenShare, liveChat })',
      'platform.modules(perBrand).tune({ network: "any" })',
    ],
    metrics: [],
    stack: ['Vue.js', 'OpenTok', 'JavaScript'],
  },
  {
    slug: 'staffmatch',
    seoTitle: { fr: "Staffmatch : back-office Angular", en: "Staffmatch: Angular back office" },
    meta: { fr: "Chez Staffmatch (2018), j'ai dirigé le développement Angular du back-office de la plateforme qui met en relation entreprises et intérimaires.", en: "At Staffmatch (2018), I led the Angular development of the admin back office for the platform matching companies with temporary workers." },
    company: 'Staffmatch',
    brand: 'Staffmatch',
    role: { fr: 'Développeur front-end Angular, back-office', en: 'Angular front-end developer, back office' },
    period: { from: 2018, to: 2018 },
    fn: 'function buildStaffingBackOffice(missions: TempMission[]): AdminConsole',
    answer: {
      fr: "Alban Pasquelin a dirigé chez Staffmatch, de février à décembre 2018, le développement en Angular 5 du back-office administrateur de la plateforme qui met en relation entreprises et intérimaires.",
      en: 'From February to December 2018, Alban Pasquelin led the Angular 5 development of the admin back office at Staffmatch, the platform matching companies with temporary staff.',
    },
    lead: {
      fr: "De février à décembre 2018, j'ai dirigé chez Staffmatch le développement en Angular 5 du back-office administrateur de la plateforme qui met en relation entreprises et intérimaires.",
      en: "From February to December 2018, I led the Angular 5 development of the admin back office at Staffmatch, the platform matching companies with temporary staff.",
    },
    body: {
      fr: [
        "Staffmatch met en relation des entreprises et du personnel intérimaire. Le back-office est le cœur du système : c'est là que les missions d'intérim se gèrent et s'optimisent.",
        "J'en ai dirigé le développement en Angular 5 : tableaux de bord, matching automatisé entre candidats et missions, gestion des profils, des missions et des paiements, reporting et statistiques de performance.",
        "L'application est branchée sur les API back-end et sur des services externes de paiement et de géolocalisation, et optimisée pour de gros volumes de données.",
      ],
      en: [
        'Staffmatch connects companies with temporary staff. The back office is the heart of the system: it is where temp assignments are managed and optimised.',
        'I led its development in Angular 5: dashboards, automated matching between candidates and assignments, management of profiles, assignments and payments, reporting and performance statistics.',
        'The application plugs into the back-end APIs and into external payment and geolocation services, and is tuned for large volumes of data.',
      ],
    },
    code: [
      'const backOffice = angular.app({ dashboards, profiles, missions, payments })',
      'match(candidates, missions).rank().report(stats)',
      'integrate([payments, geolocation]).scale({ data: "large" })',
    ],
    metrics: [],
    stack: ['Angular 5', 'TypeScript'],
  },
  {
    slug: 'equidia',
    seoTitle: { fr: "Equidia : refonte du site en Angular", en: "Equidia: Angular site rebuild" },
    meta: { fr: "Refonte complète du site d'Equidia TV (2017-2018), la chaîne des courses hippiques : front-office et back-office en Angular, pour DonkeyCode.", en: "A full rebuild of the Equidia TV website (2017-2018), France's horse-racing channel: front office and back office in Angular, for DonkeyCode." },
    company: 'Equidia',
    brand: 'Equidia',
    role: { fr: 'Développeur front-end Angular, via DonkeyCode', en: 'Angular front-end developer, via DonkeyCode' },
    period: { from: 2017, to: 2018 },
    fn: 'function rebuildEquidiaTv(site: RacingChannel): AngularFrontend',
    answer: {
      fr: "Alban Pasquelin a piloté pour DonkeyCode, d'août 2017 à janvier 2018, la refonte complète du site d'Equidia TV, la chaîne de référence des courses hippiques en France : front-office et back-office en Angular 5, sur une API PHP et Symfony.",
      en: "From August 2017 to January 2018, for DonkeyCode, Alban Pasquelin led the complete rebuild of the Equidia TV website, France's reference channel for horse racing: front office and back office in Angular 5, on a PHP and Symfony API.",
    },
    lead: {
      fr: "D'août 2017 à janvier 2018, pour DonkeyCode, j'ai piloté la refonte complète du site d'Equidia TV, la chaîne de référence des courses hippiques en France : front-office et back-office en Angular 5, sur une API PHP et Symfony.",
      en: "From August 2017 to January 2018, for DonkeyCode, I led the complete rebuild of the Equidia TV website, France's reference channel for horse racing: front office and back office in Angular 5, on a PHP and Symfony API.",
    },
    body: {
      fr: [
        "Equidia est la chaîne de référence des courses hippiques en France. Son site devait être refait de fond en comble, côté public comme côté administration.",
        "J'ai développé le nouveau site en Angular 5 : programmation TV, replay vidéo, statistiques des courses, et les interfaces d'administration pour gérer les contenus et programmer les émissions.",
        "Le front s'appuie sur une API en PHP 5 et Symfony 3. Le développement a été guidé par les tests, au sein d'une équipe mêlant UX, design et back-end.",
      ],
      en: [
        "Equidia is France's reference channel for horse racing. Its website had to be rebuilt from the ground up, on the public side and the admin side alike.",
        'I built the new site in Angular 5: TV schedule, video replay, race statistics, and the admin interfaces to manage content and schedule programmes.',
        'The front end sits on a PHP 5 and Symfony 3 API. Development was test-driven, inside a team mixing UX, design and back end.',
      ],
    },
    code: [
      'const site = rebuild(equidiaTv, { front: angular5, admin: angular5 })',
      'site.add(tvSchedule, videoReplay, raceStats).admin(contentScheduling)',
      'tdd(site).on(symfonyApi)',
    ],
    metrics: [],
    stack: ['Angular 5', 'TypeScript', 'PHP', 'Symfony', 'TDD'],
  },
  {
    slug: 'arte',
    seoTitle: { fr: "Arte : l'application Apple TV", en: "Arte: the Apple TV app" },
    meta: { fr: "Développement et maintenance de l'application Apple TV d'Arte, écrite en TVML et TVJS, pour le compte de Hubee, de septembre à décembre 2017.", en: "Development and maintenance of Arte's Apple TV app, written in TVML and TVJS, working through Hubee, from September to December 2017." },
    company: 'Arte',
    brand: 'Arte',
    role: { fr: "Développeur de l'application Apple TV, via Hubee", en: 'Apple TV app developer, via Hubee' },
    period: { from: 2017, to: 2017 },
    fn: 'function buildArteAppleTv(catalogue: ArteCatalogue): TvOSApp',
    answer: {
      fr: "Alban Pasquelin a développé et maintenu pour Hubee, de septembre à décembre 2017, l'application Apple TV d'Arte, écrite en TVML et TVJS.",
      en: "From September to December 2017, working through Hubee, Alban Pasquelin built and maintained Arte's Apple TV app, written in TVML and TVJS.",
    },
    lead: {
      fr: "De septembre à décembre 2017, pour Hubee, j'ai développé et maintenu l'application Apple TV d'Arte, écrite en TVML et TVJS.",
      en: "From September to December 2017, working through Hubee, I built and maintained Arte's Apple TV app, written in TVML and TVJS.",
    },
    body: {
      fr: [
        "L'application Apple TV d'Arte donne accès au catalogue de la chaîne depuis le salon. Elle est écrite en TVML et TVJS, les technologies d'Apple pour les applications tvOS.",
        "J'en ai conçu les interfaces et l'accès au catalogue, avec une navigation pensée pour la télécommande et branchée sur les API de contenu d'Arte.",
        "J'ai aussi optimisé la lecture vidéo en streaming et suivi les cycles de test et de publication des mises à jour sur l'App Store.",
      ],
      en: [
        "Arte's Apple TV app opens the channel's catalogue from the living room. It is written in TVML and TVJS, Apple's technologies for tvOS apps.",
        "I designed its interfaces and catalogue access, with navigation built for the remote and wired to Arte's content APIs.",
        'I also tuned streaming playback and followed the test and release cycles of updates on the App Store.',
      ],
    },
    code: [
      'const app = tvOS.app({ markup: tvml, script: tvjs, catalogue: arteApi })',
      'app.navigate({ input: "remote" }).browse(catalogue)',
      'player.tune(streaming); appStore.release(update)',
    ],
    metrics: [],
    stack: ['TVML', 'TVJS', 'tvOS', 'REST'],
  },
  {
    slug: 'amplement',
    seoTitle: { fr: "Amplement : directeur R&D et produit", en: "Amplement: R&D and product director" },
    meta: { fr: "Directeur R&D et stratégie produit chez Amplement (2017), à la tête d'une équipe de développeurs, designers et marketeurs pour refondre le produit.", en: "R&D and product strategy director at Amplement (2017), leading developers, designers and marketers through a rebuild of the product." },
    company: 'Amplement',
    role: { fr: 'Directeur R&D et stratégie produit', en: 'R&D and product strategy director' },
    period: { from: 2017, to: 2017 },
    fn: 'function leadProductRnD(platform: Amplement): DataDrivenProduct',
    answer: {
      fr: "Alban Pasquelin a été directeur R&D et stratégie produit chez Amplement de janvier à mai 2017, à la tête d'une équipe de développeurs, de designers et de spécialistes marketing, sur la refonte de l'expérience utilisateur et l'exploitation des données.",
      en: 'Alban Pasquelin was R&D and product strategy director at Amplement from January to May 2017, leading a team of developers, designers and marketing specialists on the user-experience overhaul and the use of data.',
    },
    lead: {
      fr: "De janvier à mai 2017, j'ai été directeur R&D et stratégie produit chez Amplement, à la tête d'une équipe de développeurs, de designers et de spécialistes marketing, sur la refonte de l'expérience utilisateur et l'exploitation des données.",
      en: "From January to May 2017, I was R&D and product strategy director at Amplement, leading a team of developers, designers and marketing specialists on the user-experience overhaul and the use of data.",
    },
    body: {
      fr: [
        "Chez Amplement, j'ai dirigé une équipe pluridisciplinaire, développeurs, designers et marketing, sur deux chantiers : l'expérience utilisateur et l'exploitation des données.",
        "L'interface a été refondue, avec un back-office sur mesure pour administrer et analyser les données, et un bac à sable pour observer le comportement des utilisateurs en temps réel.",
        "Les données de plusieurs sources ont été réunies dans une vue client unique, le référencement repris côté technique comme éditorial, et les tâches répétitives automatisées.",
      ],
      en: [
        'At Amplement, I led a cross-functional team of developers, designers and marketers on two fronts: the user experience and the use of data.',
        'The interface was redesigned, with a custom back office to administer and analyse data, and a sandbox to watch user behaviour in real time.',
        'Data from several sources was brought into a single customer view, search optimisation was reworked on both the technical and editorial sides, and repetitive tasks were automated.',
      ],
    },
    code: [
      'const team = lead([developers, designers, marketing])',
      'redesign(ui); build(backOffice, behaviourSandbox)',
      'unify(dataSources); seo.rework(); automate(operations)',
    ],
    metrics: [],
    stack: ['PHP', 'UX design', 'SEO'],
  },
  {
    slug: 'molotov',
    seoTitle: { fr: "Molotov TV : responsable du pôle TV", en: "Molotov TV: head of the TV division" },
    meta: { fr: "Premier responsable du pôle TV de Molotov (2015-2016), du démarrage jusqu'au lancement, élu Application de l'année 2016 par Apple.", en: "First head of the TV division at Molotov (2015-2016), from the early days through to launch; the service was named Apple App of the Year 2016." },
    company: 'Molotov TV',
    brand: 'Molotov TV',
    role: {
      fr: 'Responsable du pôle TV, puis Head of TV & product design advisor',
      en: 'Head of TV division, then head of TV & product design advisor',
    },
    period: { from: 2015, to: 2016 },
    fn: 'function leadTvDivision(startup: MolotovTV): ConnectedTvApps',
    answer: {
      fr: "Alban Pasquelin a été le premier responsable du pôle TV de Molotov TV de février 2015 à décembre 2016, de la phase de démarrage jusqu'à la sortie du service, qui a reçu le prix Apple Application de l'année 2016.",
      en: 'Alban Pasquelin was the first head of the TV division at Molotov TV from February 2015 to December 2016, from the startup\'s early phase through to the launch of the service, which won Apple App of the Year 2016.',
    },
    lead: {
      fr: "De février 2015 à décembre 2016, j'ai été le premier responsable du pôle TV de Molotov TV, de la phase de démarrage jusqu'à la sortie du service, qui a reçu le prix Apple Application de l'année 2016.",
      en: "From February 2015 to December 2016, I was the first head of the TV division at Molotov TV, from the startup's early phase through to the launch of the service, which won Apple App of the Year 2016.",
    },
    body: {
      fr: [
        "Molotov réinventait la télévision en France. Je suis arrivé au démarrage et j'ai structuré le pôle TV : l'équipe, le backlog produit, la méthode de développement.",
        "J'ai conçu et développé un lecteur vidéo HTML5 compatible DRM, la condition pour diffuser des chaînes protégées dans un navigateur. Puis les applications de télévision connectée (Apple TV, LG, Samsung), en plus d'iPhone, d'iPad et du bureau.",
        "J'ai dirigé l'expérience et l'interface sur l'ensemble des plateformes. Le service a reçu le prix Apple de l'Application de l'année 2016.",
      ],
      en: [
        'Molotov was reinventing television in France. I joined at the beginning and built the TV division: the team, the product backlog, the development method.',
        'I designed and built a DRM-capable HTML5 video player, the precondition for streaming protected channels in a browser. Then the connected-TV apps (Apple TV, LG, Samsung), alongside iPhone, iPad and desktop.',
        'I owned the experience and the interface across every platform. The service won Apple App of the Year 2016.',
      ],
    },
    code: [
      'const tvDivision = build({ team, productBacklog, method })',
      'const player = new Html5Player({ drm: [\'widevine\', \'fairplay\'], live: true })',
      'ship([appleTV, lgWebOS, samsungTizen, iPhone, iPad, desktop])',
    ],
    metrics: [
      { value: '2016', label: { fr: "Apple Application de l'année", en: 'Apple App of the Year' } },
      { value: '6', label: { fr: 'plateformes livrées', en: 'platforms shipped' } },
    ],
    stack: ['React', 'JavaScript ES6', 'HTML5 video', 'DRM', 'Apple TV', 'Smart TV'],
  },
  {
    slug: 'business-lab',
    seoTitle: { fr: "Business Lab : lead développeur", en: "Business Lab: lead developer" },
    meta: { fr: "Lead développeur puis chef de projet technique chez Business Lab (2012-2015), à la tête d'une équipe de dix pour Peugeot et Leroy Merlin.", en: "Lead developer, then technical project manager at Business Lab (2012-2015), leading a team of ten for Peugeot and Leroy Merlin." },
    company: 'Business Lab',
    role: { fr: 'Lead développeur, puis chef de projet technique', en: 'Lead developer, then technical project manager' },
    period: { from: 2012, to: 2015 },
    fn: 'function leadAgencyTeam(team: Team<10>, clients: Brand[]): AwardWinningWork',
    answer: {
      fr: "De 2012 à 2015, chez Business Lab, Alban Pasquelin a été lead développeur puis chef de projet technique, à la tête d'une équipe de dix personnes pour Peugeot, Leroy Merlin et le comparateur de prix d'E.Leclerc, avec deux TOPCOM d'Or et le Grand prix Stratégies du digital.",
      en: "From 2012 to 2015, at Business Lab, Alban Pasquelin was lead developer and then technical project manager, heading a team of ten for Peugeot, Leroy Merlin and the E.Leclerc price comparator, winning two TOPCOM d'Or awards and the Grand prix Stratégies du digital.",
    },
    lead: {
      fr: "De 2012 à 2015, chez Business Lab, j'ai été lead développeur puis chef de projet technique, à la tête d'une équipe de dix personnes pour Peugeot, Leroy Merlin et le comparateur de prix d'E.Leclerc, avec deux TOPCOM d'Or et le Grand prix Stratégies du digital.",
      en: "From 2012 to 2015, at Business Lab, I was lead developer and then technical project manager, heading a team of ten for Peugeot, Leroy Merlin and the E.Leclerc price comparator, winning two TOPCOM d'Or awards and the Grand prix Stratégies du digital.",
    },
    body: {
      fr: [
        "Chez Business Lab, j'ai été lead développeur, puis chef de projet technique, à la tête d'une équipe de dix personnes.",
        "Nous avons travaillé pour Peugeot, Leroy Merlin et le comparateur de prix d'E.Leclerc.",
        "Deux TOPCOM d'Or en sont sortis, en 2012 pour la Peugeot 4008 et en 2013 pour peugeot.com, ainsi que le Grand prix Stratégies du digital.",
      ],
      en: [
        'At Business Lab, I was lead developer, then technical project manager, heading a team of ten.',
        'We worked for Peugeot, Leroy Merlin and the E.Leclerc price comparator.',
        "The work earned two TOPCOM d'Or awards, in 2012 for the Peugeot 4008 and in 2013 for peugeot.com, plus the Grand prix Stratégies du digital.",
      ],
    },
    code: [
      'const team = businessLab.lead(team.of(10))',
      'ship([peugeot, leroyMerlin, leclercPriceComparator])',
      'awards.push(topcomOr(2012), topcomOr(2013), grandPrixStrategies)',
    ],
    metrics: [
      { value: '10', label: { fr: 'personnes encadrées', en: 'people led' } },
      { value: '3', label: { fr: 'distinctions', en: 'awards' } },
    ],
    stack: ['PHP', 'JavaScript'],
  },
]

export const experienceBySlug = (slug: string): Experience | undefined =>
  EXPERIENCE.find((e) => e.slug === slug)

/** Les startups que je construis comme cofondateur et CTO : elles ouvrent la page Projets. */
export const STARTUPS: readonly Experience[] = ['gosecure', 'retroroads'].flatMap((slug) => EXPERIENCE.filter((e) => e.slug === slug))
