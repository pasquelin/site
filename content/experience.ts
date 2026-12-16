import type { Experience } from './types'

/**
 * Career, from Alban's CV. Nothing here is inferred: every date, title and
 * figure comes from the source document.
 */
export const EXPERIENCE: readonly Experience[] = [
  {
    slug: 'gosecure',
    seoTitle: { fr: "GoSecure : CTO, sécurité personnelle", en: "GoSecure: CTO, personal safety platform" },
    meta: { fr: "Cofondateur et CTO de GoSecure depuis sa création en 2017 : alerte géolocalisée du téléphone ou de la montre, console opérateur. Lauréate Propulse 2026.", en: "Co-founder and CTO of GoSecure since it was founded in 2017: geolocated alerts from a phone or a watch, a real-time operator console. Propulse 2026 laureate." },
    company: 'GoSecure',
    brand: 'GoSecure',
    role: { fr: 'Cofondateur et CTO', en: 'Co-founder and CTO' },
    period: { from: 2017, to: 'present' },
    pitch: { fr: 'La plateforme de sécurité personnelle connectée', en: 'The connected personal-safety platform' },
    fn: 'function dispatchAlert(alert: GeolocatedAlert): OperatorResponse',
    answer: {
      fr: "Alban Pasquelin est cofondateur et CTO de GoSecure, société créée en 2017 qui édite une plateforme de sécurité personnelle pour entreprises, collectivités et transports : application mobile, montres, console opérateur temps réel et back-office, lauréate 2026 du programme Propulse.",
      en: 'Alban Pasquelin is co-founder and CTO of GoSecure, a company founded in 2017 that runs a personal-safety platform for companies, local authorities and transport: a mobile app, watches, a real-time operator console and a back office. It was a 2026 laureate of the French Propulse programme.',
    },
    lead: {
      fr: "Je suis cofondateur et CTO de GoSecure depuis sa création en 2017. La plateforme protège les personnes en mobilité, pour des entreprises, des collectivités et des opérateurs de transport : une alerte part du téléphone ou de la montre, et un opérateur la traite en temps réel. Elle est lauréate 2026 du programme Propulse de l'Agence de l'innovation pour les transports.",
      en: 'I have been co-founder and CTO of GoSecure since it was founded in 2017. The platform protects people on the move, for companies, local authorities and transport operators: an alert leaves the phone or the watch, and an operator handles it in real time. It was a 2026 laureate of the Propulse programme run by France’s transport innovation agency.',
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
        "J'en ai conçu l'architecture d'ensemble, en production depuis la création de la société en 2017, et je la fais évoluer depuis. Le plus difficile est de garantir que chaque message arrive, à chaque fois, même sur un mauvais réseau, même à trois heures du matin.",
        "La suite compte six briques : une API GraphQL temps réel, l'application iOS et Android, des applications Wear OS et watchOS (SOS et détection de chute), la console opérateur, un back-office multi-tenant, et un serveur de tuiles cartographiques auto-hébergé.",
        "Côté opérateur : corrélation des alertes proches en un seul événement, dispatch des agents par rayon, visio et audio en direct avec la personne, diffusion de crise par zone (notification, SMS, e-mail) et un assistant IA qui aide à qualifier.",
        "La plateforme se branche par API sur les systèmes du client et remonte des tableaux de bord. En février 2026, son projet de sécurité personnelle dans les transports publics a été retenu parmi les 21 lauréats de la cinquième édition du programme Propulse de l'Agence de l'innovation pour les transports.",
      ],
      en: [
        'GoSecure connects a person in danger to the teams who can reach them. A geolocated alert leaves the phone or the watch, carrying a photo, a video or a call, and lands on a console where an operator receives it, assesses it and coordinates the response.',
        'I designed the whole architecture, in production since the company was founded in 2017, and have evolved it ever since. The hard part is guaranteeing that every message arrives, every single time, on a poor network, at three in the morning.',
        'The suite has six parts: a real-time GraphQL API, the iOS and Android app, Wear OS and watchOS apps (SOS and fall detection), the operator console, a multi-tenant back office, and a self-hosted map tile server.',
        'On the operator side: nearby alerts are correlated into a single event, agents are dispatched by radius, live video and audio reach the person, crisis messages go out by zone (push, SMS, e-mail), and an AI assistant helps assess.',
        'The platform plugs into the client’s systems through APIs and reports into dashboards. In February 2026, its personal-safety project for public transport was one of the 21 laureates of the fifth Propulse programme run by France’s transport innovation agency.',
      ],
    },
    code: [
      'const alert = mobileApp.raise({ position: gps(), media: [photo, video, call] })',
      'const platform = architect({ from: mobileApp, to: realtimeBackend }).evolve(sinceFounding(2017))',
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
    seoTitle: { fr: "RetroRoads : CTO, voitures de collection", en: "RetroRoads: CTO, classic-car community" },
    meta: { fr: "Cofondateur et CTO de RetroRoads, l'appli iOS des passionnés de voitures de collection : garage, clubs, balades GPS, navigation guidée et CarPlay.", en: "Co-founder and CTO of RetroRoads, the iOS app for classic-car enthusiasts: a digital garage, clubs, GPS-recorded drives, turn-by-turn navigation and CarPlay." },
    company: 'RetroRoads',
    brand: 'RetroRoads',
    role: { fr: 'Cofondateur et CTO', en: 'Co-founder and CTO' },
    period: { from: 2026, to: 'present' },
    pitch: { fr: "L'application de la communauté des voitures de collection", en: 'The app for the classic-car community' },
    fn: 'function buildRetroRoads(schema: GraphQLSchema): [Api, AdminPanel, MobileApp]',
    answer: {
      fr: "Alban Pasquelin est cofondateur et CTO de RetroRoads depuis 2026, l'application de la communauté des voitures de collection publiée sur l'App Store en novembre 2026, dont il a conçu l'API GraphQL, le back-office et l'application Expo (garage, clubs, balades GPS, CarPlay).",
      en: 'Alban Pasquelin has been co-founder and CTO of RetroRoads since 2026, the classic-car community app released on the App Store in November 2026; he designed its GraphQL API, back office and Expo app (garage, clubs, GPS drives, CarPlay).',
    },
    lead: {
      fr: "Je suis cofondateur et CTO de RetroRoads depuis 2026, l'application des passionnés de voitures de collection et de prestige, publiée sur l'App Store en novembre 2026. J'en ai conçu les trois briques : une API GraphQL, un back-office et une application mobile Expo avec balades enregistrées, navigation guidée et CarPlay.",
      en: 'I have been co-founder and CTO of RetroRoads since 2026, the app for classic and prestige car enthusiasts, released on the App Store in November 2026. I designed its three parts: a GraphQL API, a back office and an Expo mobile app with recorded drives, turn-by-turn navigation and CarPlay.',
    },
    shots: [
      { file: 'application', caption: { fr: "La communauté, le garage et la création rapide : trois écrans de l'application", en: 'Community, garage and quick create: three screens of the app' } },
      { file: 'navigation', caption: { fr: "La navigation guidée virage par virage, pensée pour la balade (visuels de campagne)", en: 'Turn-by-turn navigation, built for the drive (campaign visuals)' } },
      { file: 'garage', caption: { fr: "Le garage numérique et les publications, chacune avec sa visibilité", en: 'The digital garage and posts, each with its own visibility' } },
      { file: 'communaute', caption: { fr: "« La communauté automobile » : la bannière de la fiche Google Play", en: '“The car community”: the Google Play listing banner' } },
    ],
    body: {
      fr: [
        "RetroRoads réunit les passionnés de voitures de collection, de prestige et de youngtimers : garage numérique, publications, stories, messagerie avec appels audio et vidéo, clubs, agenda des rassemblements et balades enregistrées qui deviennent des parcours partagés. L'application est sur l'App Store depuis novembre 2026, en sept langues.",
        "Le schéma GraphQL est la source de vérité. Les applications clientes consomment un miroir de types généré depuis ce schéma. Quand l'API change, elles le savent dès la compilation, avant qu'un utilisateur ne tombe sur un écran vide.",
        "Un service unique décide de la visibilité de chaque contenu (public, communauté, amis, privé), au lieu de la disperser dans chaque requête. Une règle de confidentialité se change à un seul endroit.",
        "L'application mobile enregistre les balades par GPS en arrière-plan, affiche les parcours sur une carte native, propose sur iPhone une navigation guidée virage par virage et CarPlay, parce qu'un carnet de route se consulte au volant. Elle reste utilisable hors ligne et se resynchronise d'elle-même.",
      ],
      en: [
        'RetroRoads brings together classic, prestige and youngtimer car enthusiasts: a digital garage, posts, stories, messaging with audio and video calls, clubs, a meet-up calendar and recorded drives that become shared routes. The app has been on the App Store since November 2026, in seven languages.',
        'The GraphQL schema is the source of truth. Client apps consume a mirror of types generated from that schema. When the API changes, they find out at compile time, before any user hits an empty screen.',
        'Who can see which content (public, community, friends, private) is decided by a single service instead of being scattered across every query. A privacy rule changes in one place.',
        'The mobile app records drives by GPS in the background, shows routes on a native map, and offers turn-by-turn navigation and CarPlay on iPhone, because a road log gets read at the wheel. It keeps working offline and resyncs on its own.',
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
      { value: '7', label: { fr: "langues d'interface", en: 'interface languages' } },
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
    seoTitle: { fr: "Innso : front Vue.js et studio de chat", en: "Innso: Vue.js front end and chat studio" },
    meta: { fr: "Chez Innso, filiale de Sitel (2019-2020) : le front Vue.js d'une plateforme de relation client, un studio de chat et un framework mobile iOS et Android.", en: "At Innso, a Sitel company (2019-2020): the Vue.js front end of a customer-service platform, a chat design studio and an iOS and Android framework." },
    company: 'Innso',
    role: { fr: 'Développeur front senior', en: 'Senior front-end developer' },
    period: { from: 2019, to: 2020 },
    fn: 'function rebuildCustomerRelations(legacy: SupportPlatform): ChatbotStudio',
    answer: {
      fr: "Alban Pasquelin a été développeur front senior chez Innso, filiale de Sitel Group, de mars 2019 à décembre 2020 : front Vue.js de la plateforme omnicanale de relation client, studio de conception du chat et framework iOS et Android pour les applications des clients.",
      en: "Alban Pasquelin was a senior front-end developer at Innso, a Sitel Group company, from March 2019 to December 2020: the Vue.js front end of its omnichannel customer-service platform, a chat design studio and an iOS and Android framework for clients' apps.",
    },
    lead: {
      fr: "De mars 2019 à décembre 2020, j'ai été développeur front senior chez Innso, la filiale de Sitel Group qui édite une plateforme omnicanale de relation client : j'en ai refondu le front en Vue.js, construit le studio de conception du chat et un framework mobile iOS et Android.",
      en: "From March 2019 to December 2020, I was a senior front-end developer at Innso, the Sitel Group company behind an omnichannel customer-service platform: I rebuilt its front end in Vue.js and built the chat design studio and an iOS and Android mobile framework.",
    },
    body: {
      fr: [
        "Innso édite le bureau unifié des conseillers de service client : courriels, chat, réseaux sociaux et téléphone dans un même outil. J'ai piloté le front de la nouvelle version, en Vue.js, Vuex et Vuetify, avec des composants réutilisables.",
        "J'ai construit le studio dans lequel les clients d'Innso dessinent l'apparence et le comportement de leur chat, puis un framework iOS et Android (Swift, Kotlin, React Native) pour l'intégrer dans leurs propres applications mobiles.",
        "J'ai aussi fait monter une bonne partie de l'équipe en JavaScript moderne, mis en place les tests unitaires, et conseillé l'équipe sur les méthodes de développement, la gestion de projet et l'interface.",
      ],
      en: [
        "Innso builds the unified desktop for customer-service agents: email, chat, social media and phone in one tool. I led the front end of the new version, in Vue.js, Vuex and Vuetify, with reusable components.",
        "I built the studio where Innso's clients design the look and behaviour of their chat, then an iOS and Android framework (Swift, Kotlin, React Native) to embed it in their own mobile apps.",
        "I also brought a good part of the team up to speed on modern JavaScript, set up unit testing, and advised on development practice, project management and interface design.",
      ],
    },
    code: [
      'const desk = rebuild(legacy, { with: [vue, vuex, vuetify] })',
      'chatStudio.let(clients).design(chat); mobileSdk.ship([ios, android])',
      'team.upskill(es2015); tests.unit.enable()',
    ],
    metrics: [],
    stack: ['Vue.js', 'Vuex', 'Vuetify', 'TypeScript', 'Swift', 'Kotlin', 'React Native'],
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
        "En parallèle, comme lead développeur et formateur, j'ai fait monter une bonne partie de l'équipe en JavaScript moderne, mis en place les tests unitaires et fonctionnels, et introduit Firebase et Firestore pour les données en temps réel.",
      ],
      en: [
        'Infopro Digital publishes many B2B media brands. The group wanted to bring its webinars in-house, to tailor them better and cut their running costs.',
        'I designed and built the application in Vue.js, with the OpenTok API for real-time video: live chat, screen sharing, video broadcast, and an interface for presenters as well as attendees.',
        'Video quality was tuned for all kinds of networks, and the architecture split into modules, so the platform adapts to what each brand needs.',
        'Alongside, as lead developer and trainer, I brought a good part of the team up to speed on modern JavaScript, set up unit and functional tests, and brought in Firebase and Firestore for real-time data.',
      ],
    },
    code: [
      'const platform = internalise(webinars, { for: infoproBrands })',
      'const room = opentok.session({ video, screenShare, liveChat })',
      'platform.modules(perBrand).tune({ network: "any" })',
      'team.upskill(es2015); tests.enable(["unit", "functional"]); sync(firestore)',
    ],
    metrics: [],
    stack: ['Vue.js', 'OpenTok', 'WebRTC', 'Firebase', 'Firestore', 'JavaScript'],
  },
  {
    slug: 'staffmatch',
    seoTitle: { fr: "Staffmatch : back-office Angular", en: "Staffmatch: Angular back office" },
    meta: { fr: "Chez Staffmatch (2018), plateforme d'intérim : migration d'Angular 2 à 4, back-office administrateur, import des fiches de paie et version Electron.", en: "At Staffmatch (2018), a temp-staffing platform: an Angular 2 to 4 migration, the admin back office, payslip import and an Electron desktop build." },
    company: 'Staffmatch',
    brand: 'Staffmatch',
    role: { fr: 'Développeur front-end Angular, back-office', en: 'Angular front-end developer, back office' },
    period: { from: 2018, to: 2018 },
    fn: 'function buildStaffingBackOffice(missions: TempMission[]): AdminConsole',
    answer: {
      fr: "Alban Pasquelin a développé chez Staffmatch, en 2018, le back-office administrateur de la plateforme qui met en relation entreprises et intérimaires : migration d'Angular 2 à Angular 4, import des fiches de paie, nouvelle charte graphique et version de bureau Electron.",
      en: "In 2018, Alban Pasquelin built the admin back office at Staffmatch, the platform matching companies with temporary staff: a migration from Angular 2 to Angular 4, payslip import, a new visual identity and an Electron desktop build.",
    },
    lead: {
      fr: "En 2018, j'ai développé chez Staffmatch le back-office administrateur de la plateforme qui met en relation entreprises et intérimaires : migration d'Angular 2 à Angular 4, nouvelles fonctionnalités comme l'import des fiches de paie, et une version de bureau en Electron.",
      en: "In 2018, I built the admin back office at Staffmatch, the platform matching companies with temporary staff: a migration from Angular 2 to Angular 4, new features such as payslip import, and an Electron desktop build.",
    },
    body: {
      fr: [
        "Staffmatch met en relation des entreprises et des intérimaires. Le back-office administrateur est le cœur du système : c'est là que se gèrent les missions, les profils et les paiements.",
        "J'ai fait migrer l'application d'Angular 2 à Angular 4, puis ajouté des fonctionnalités au back-office, dont l'import des fiches de paie, sur une infrastructure AWS.",
        "J'ai revu la charte graphique pour un outil utilisé toute la journée, plus lisible et plus doux à l'œil, et porté le site en application de bureau Electron, fonctionnelle mais restée inachevée.",
      ],
      en: [
        'Staffmatch connects companies with temporary staff. The admin back office is the heart of the system: it is where assignments, profiles and payments are managed.',
        'I migrated the application from Angular 2 to Angular 4, then added features to the back office, including payslip import, on AWS infrastructure.',
        'I reworked the visual identity for a tool used all day long, easier to read and easier on the eye, and ported the site to an Electron desktop app, working but left unfinished.',
      ],
    },
    code: [
      'const backOffice = angular.app({ missions, profiles, payments })',
      'migrate(backOffice, { from: "angular@2", to: "angular@4" }).add(importPayslips)',
      'restyle(backOffice); electron.wrap(backOffice)',
    ],
    metrics: [],
    stack: ['Angular', 'TypeScript', 'Electron', 'AWS'],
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
        "Le front s'appuie sur une API en PHP et Symfony 3, avec une recherche Elasticsearch et MySQL, et des environnements de développement Vagrant. Le développement a été guidé par les tests, au sein d'une équipe mêlant UX, design et back-end.",
        "J'y étais lead développeur JavaScript : j'ai conçu le back-office d'administration des données et le front public, et tenu la cohérence entre les deux, qui partagent les mêmes contenus.",
      ],
      en: [
        "Equidia is France's reference channel for horse racing. Its website had to be rebuilt from the ground up, on the public side and the admin side alike.",
        'I built the new site in Angular 5: TV schedule, video replay, race statistics, and the admin interfaces to manage content and schedule programmes.',
        'The front end sits on a PHP and Symfony 3 API, with Elasticsearch search and MySQL, and Vagrant development environments. Development was test-driven, inside a team mixing UX, design and back end.',
        'I was the lead JavaScript developer: I designed the data admin back office and the public front end, and kept the two consistent, since they share the same content.',
      ],
    },
    code: [
      'const site = rebuild(equidiaTv, { front: angular5, admin: angular5 })',
      'site.add(tvSchedule, videoReplay, raceStats).admin(contentScheduling)',
      'tdd(site).on(symfonyApi, { search: elasticsearch, db: mysql })',
      'lead(javascript).own([backOffice, publicFront])',
    ],
    metrics: [],
    stack: ['Angular 5', 'TypeScript', 'PHP', 'Symfony', 'Elasticsearch', 'MySQL', 'TDD'],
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
    meta: { fr: "Directeur R&D et stratégie produit chez Amplement (2017), réseau social professionnel français : back-office, données, référencement et cache CDN.", en: "R&D and product strategy director at Amplement (2017), a French professional social network: back office, data imports, SEO and CDN caching." },
    company: 'Amplement',
    role: { fr: 'Directeur R&D et stratégie produit', en: 'R&D and product strategy director' },
    period: { from: 2017, to: 2017 },
    fn: 'function leadProductRnD(platform: Amplement): DataDrivenProduct',
    answer: {
      fr: "Alban Pasquelin a été directeur R&D et stratégie produit chez Amplement, réseau social professionnel français, de janvier à mai 2017 : interface, back-office d'administration des données, import depuis d'autres plateformes, référencement, cache CDN et correction de fuites mémoire.",
      en: "Alban Pasquelin was R&D and product strategy director at Amplement, a French professional social network, from January to May 2017: interface, a data back office, imports from other platforms, SEO, CDN caching and memory-leak fixes.",
    },
    lead: {
      fr: "De janvier à mai 2017, j'ai été directeur R&D et stratégie produit chez Amplement, réseau social professionnel français lancé en 2013. À la tête d'une équipe de développeurs, de designers et de marketeurs, j'ai repris l'interface, les données et le référencement.",
      en: "From January to May 2017, I was R&D and product strategy director at Amplement, a French professional social network launched in 2013. Leading developers, designers and marketers, I reworked the interface, the data and search optimisation.",
    },
    body: {
      fr: [
        "Amplement était un réseau social professionnel français, lancé en 2013. Ma mission : rendre l'interface plus simple à utiliser et faire venir plus de visiteurs, avec une équipe mêlant développeurs, designers et marketing.",
        "J'ai conçu et développé un back-office pour administrer les données et un bac à sable pour observer le comportement des utilisateurs. J'ai organisé l'import des données venues d'autres plateformes et automatisé les tâches répétitives par des scripts.",
        "Côté technique, j'ai repris le référencement, étudié la mise en cache par CDN et Varnish, et corrigé des fuites mémoire, sur une pile PHP 7 et Symfony 3, React et Node.js, MySQL, RethinkDB et Elasticsearch.",
      ],
      en: [
        'Amplement was a French professional social network, launched in 2013. My brief: make the interface simpler to use and bring in more visitors, with a team mixing developers, designers and marketing.',
        'I designed and built a back office to administer the data and a sandbox to watch user behaviour. I organised imports of data from other platforms and automated repetitive tasks with scripts.',
        'On the technical side, I reworked SEO, studied caching through a CDN and Varnish, and fixed memory leaks, on a stack of PHP 7 and Symfony 3, React and Node.js, MySQL, RethinkDB and Elasticsearch.',
      ],
    },
    code: [
      'const team = lead([developers, designers, marketing])',
      'build(backOffice, behaviourSandbox); importFrom(otherPlatforms); automate(chores)',
      'seo.rework(); cache.study([cdn, varnish]); fix(memoryLeaks)',
    ],
    metrics: [],
    stack: ['PHP 7', 'Symfony', 'React', 'Node.js', 'RethinkDB', 'Elasticsearch', 'Varnish'],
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
        "En R&D, j'ai monté un bac à sable vidéo pour comparer les réglages d'encodage, testé la DRM avec une authentification OAuth par jetons JWT, et construit un mur de vignettes à défilement infini qui tienne la charge sans fuite mémoire. Pour Netino, j'ai aussi développé un outil de statistiques d'audience par chaîne.",
        "À partir de mars 2016, comme Head of TV, j'ai dirigé une équipe de deux développeurs sur les applications Apple TV, LG, Samsung et PlayStation, en JavaScript, TVML et TVJS, et conseillé l'interface sur l'ensemble des plateformes. Le service a reçu le prix Apple de l'Application de l'année 2016.",
      ],
      en: [
        'Molotov was reinventing television in France. I joined at the beginning and built the TV division: the team, the product backlog, the development method.',
        'I designed and built a DRM-capable HTML5 video player, the precondition for streaming protected channels in a browser. Then the connected-TV apps (Apple TV, LG, Samsung), alongside iPhone, iPad and desktop.',
        'On the R&D side, I set up a video sandbox to compare encoding settings, tested DRM with OAuth authentication on JWT tokens, and built an infinite-scroll thumbnail wall that holds the load without leaking memory. For Netino, I also built an audience statistics tool per TV channel.',
        'From March 2016, as Head of TV, I led a team of two developers on the Apple TV, LG, Samsung and PlayStation apps, in JavaScript, TVML and TVJS, and advised on the interface across every platform. The service won Apple App of the Year 2016.',
      ],
    },
    code: [
      'const tvDivision = build({ team, productBacklog, method })',
      'const player = new Html5Player({ drm: [\'widevine\', \'fairplay\'], live: true })',
      'rnd([videoSandbox, drm.oauth(jwt), infiniteWall({ leaks: 0 })])',
      'ship([appleTV, lgWebOS, samsungTizen, playStation, iPhone, iPad, desktop])',
    ],
    metrics: [
      { value: '2016', label: { fr: "Apple Application de l'année", en: 'Apple App of the Year' } },
      { value: '7', label: { fr: 'plateformes livrées', en: 'platforms shipped' } },
    ],
    stack: ['React', 'JavaScript ES6', 'HTML5 video', 'DRM', 'TVML', 'TVJS', 'Apple TV', 'Smart TV', 'Tizen', 'WebOS'],
  },
  {
    slug: 'business-lab',
    seoTitle: { fr: "Business Lab : lead développeur", en: "Business Lab: lead developer" },
    meta: { fr: "Lead développeur puis chef de projet technique chez Business Lab (2012-2015) : peugeot.com, E.Leclerc, Hop!, SACEM, et deux TOPCOM d'Or.", en: "Lead developer, then technical project manager at Business Lab (2012-2015): peugeot.com, E.Leclerc, Hop!, SACEM, and two TOPCOM d'Or awards." },
    company: 'Business Lab',
    role: { fr: 'Lead développeur, puis chef de projet technique', en: 'Lead developer, then technical project manager' },
    period: { from: 2012, to: 2015 },
    fn: 'function leadAgencyTeam(team: Team<10>, clients: Brand[]): AwardWinningWork',
    answer: {
      fr: "De 2012 à 2015, chez Business Lab, Alban Pasquelin a été lead développeur puis chef de projet technique, à la tête de dix développeurs : peugeot.com, le comparateur d'E.Leclerc, Hop!, la SACEM, avec deux TOPCOM d'Or et le Grand prix Stratégies du digital.",
      en: "From 2012 to 2015, at Business Lab, Alban Pasquelin was lead developer and then technical project manager, heading ten developers: peugeot.com, the E.Leclerc price comparator, Hop!, SACEM, with two TOPCOM d'Or awards and the Grand prix Stratégies du digital.",
    },
    lead: {
      fr: "De 2012 à 2015, chez Business Lab, agence de communication, j'ai été lead développeur puis chef de projet technique, à la tête de dix développeurs : peugeot.com, le comparateur d'E.Leclerc, Hop!, la SACEM, avec deux TOPCOM d'Or et le Grand prix Stratégies du digital.",
      en: "From 2012 to 2015, at the communications agency Business Lab, I was lead developer and then technical project manager, heading ten developers: peugeot.com, the E.Leclerc price comparator, Hop!, SACEM, with two TOPCOM d'Or awards and the Grand prix Stratégies du digital.",
    },
    body: {
      fr: [
        "Business Lab est une agence de communication à 360 degrés. J'y suis entré comme lead développeur, puis je suis devenu chef de projet technique en gardant ce rôle, à la tête d'une équipe de dix développeurs front et back.",
        "Nous avons construit peugeot.com, le lancement digital de la Peugeot 4008 et le site de Peugeot Design Lab, Qui est le moins cher, le comparateur de prix d'E.Leclerc, le site et l'application kiosque de Hop!, branchés sur les flux Amadeus, ainsi que les sites de la SACEM, du CFC, du groupe Flo et la communauté Leroy Merlin.",
        "Mon directeur technique m'a laissé une part de recherche : reconnaissance faciale pour suivre les consommations d'un frigo, reconnaissance de gestes avec la Kinect rendue en WebGL, cartographie 3D. J'ai monté quatre dossiers de crédit d'impôt sur ces travaux.",
        "Deux TOPCOM d'Or en sont sortis, en 2012 pour la Peugeot 4008 et en 2013 pour peugeot.com, ainsi que le Grand prix Stratégies du digital.",
      ],
      en: [
        'Business Lab is a full-service communications agency. I joined as lead developer, then became technical project manager while keeping that role, heading a team of ten front-end and back-end developers.',
        "We built peugeot.com, the digital launch of the Peugeot 4008 and the Peugeot Design Lab site, Qui est le moins cher, E.Leclerc's price comparator, the Hop! website and kiosk app, fed by Amadeus data, plus the websites of SACEM, the CFC, Groupe Flo and the Leroy Merlin community.",
        'My technical director gave me room for research: face recognition to track what was taken from a fridge, gesture recognition with Kinect rendered in WebGL, 3D mapping. I put together four tax-credit files on that work.',
        "The work earned two TOPCOM d'Or awards, in 2012 for the Peugeot 4008 and in 2013 for peugeot.com, plus the Grand prix Stratégies du digital.",
      ],
    },
    code: [
      'const team = businessLab.lead(team.of(10))',
      'ship([peugeot, leclercPriceComparator, hop, sacem, cfc, groupeFlo, leroyMerlin])',
      'rnd([faceRecognition, kinect.gestures(webgl), mapping3d])',
      'awards.push(topcomOr(2012), topcomOr(2013), grandPrixStrategies)',
    ],
    metrics: [
      { value: '10', label: { fr: 'développeurs encadrés', en: 'developers led' } },
      { value: '3', label: { fr: 'distinctions', en: 'awards' } },
    ],
    stack: ['PHP', 'Symfony', 'JavaScript', 'three.js', 'WebGL', 'Kinect', 'PhoneGap', 'Drupal'],
  },
]

export const experienceBySlug = (slug: string): Experience | undefined =>
  EXPERIENCE.find((e) => e.slug === slug)

/** Les startups que je construis comme cofondateur et CTO : elles ouvrent la page Projets. */
export const STARTUPS: readonly Experience[] = ['gosecure', 'retroroads'].flatMap((slug) => EXPERIENCE.filter((e) => e.slug === slug))
