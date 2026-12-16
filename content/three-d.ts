import type { AiTopic } from './ai-topics'

/**
 * La page pivot « 3D temps réel » : la seule spécialité qu'un recruteur
 * cherche (« développeur Three.js », « WebGL developer ») qui n'avait pas de
 * page à elle.
 *
 * Elle ne contient aucun fait nouveau : tout vient des fiches projets et de la
 * mission Business Lab, et chaque affirmation renvoie à la fiche qui la prouve.
 * Elle reprend la forme d'une page d'expertise IA, si bien que la même mise en
 * page, le même JSON-LD et les mêmes vérifications de build la couvrent.
 */
export const THREE_D: AiTopic = {
  slug: '3d',
  published: '2026-12-16',
  title: {
    fr: '3D temps réel sur le web : Three.js, WebGL et WebGPU',
    en: 'Real-time 3D on the web: Three.js, WebGL and WebGPU',
  },
  seoTitle: { fr: 'Développeur 3D Three.js, WebGL et WebGPU', en: 'Three.js, WebGL and WebGPU 3D developer' },
  eyebrow: {
    fr: 'Moteurs, éditeurs et cartographie 3D dans le navigateur',
    en: 'Engines, editors and 3D mapping in the browser',
  },
  meta: {
    fr: 'Développeur 3D Three.js, WebGL et WebGPU : moteur Trillion3D, éditeur de jeu dans le navigateur, globe photoréaliste map3D, du WebGL depuis 2013.',
    en: 'Three.js, WebGL and WebGPU developer: the Trillion3D engine, a game editor in the browser, the map3D photorealistic globe, and WebGL since 2013.',
  },
  description: {
    fr: "Alban Pasquelin, développeur 3D temps réel pour le web : un moteur WebGPU (Trillion3D), un éditeur de jeu qui tourne dans un onglet, une bibliothèque React de cartographie 3D sur Three.js (map3D), et des scènes WebGL depuis 2013.",
    en: 'Alban Pasquelin, real-time 3D developer for the web: a WebGPU engine (Trillion3D), a game editor that runs in a browser tab, a React 3D mapping library on Three.js (map3D), and WebGL scenes since 2013.',
  },
  answer: {
    fr: "Alban Pasquelin développe de la 3D temps réel pour le web depuis 2013. Il a écrit Trillion3D, un moteur WebGPU à géométrie virtualisée avec un compilateur Rust ; Trillion3D Editor, un éditeur de jeu qui tourne dans le navigateur ; map3D, une bibliothèque React de cartographie 3D sur Three.js et les tuiles 3D photoréalistes de Google ; et Enigma Cube, un jeu WebGL avec son propre moteur Three.js.",
    en: 'Alban Pasquelin has built real-time 3D for the web since 2013. He wrote Trillion3D, a WebGPU engine with virtualised geometry and a Rust compiler; Trillion3D Editor, a game editor that runs in the browser; map3D, a React 3D mapping library on Three.js and Google’s photorealistic 3D tiles; and Enigma Cube, a WebGL game with its own Three.js engine.',
  },
  lead: {
    fr: "Je développe de la 3D temps réel pour le web depuis 2013. J'ai écrit Trillion3D, un moteur WebGPU à géométrie virtualisée avec un compilateur Rust ; Trillion3D Editor, un éditeur de jeu qui tourne dans le navigateur ; map3D, une bibliothèque React de cartographie 3D sur Three.js et les tuiles 3D photoréalistes de Google ; et Enigma Cube, un jeu WebGL avec son propre moteur Three.js.",
    en: 'I have built real-time 3D for the web since 2013. I wrote Trillion3D, a WebGPU engine with virtualised geometry and a Rust compiler; Trillion3D Editor, a game editor that runs in the browser; map3D, a React 3D mapping library on Three.js and Google’s photorealistic 3D tiles; and Enigma Cube, a WebGL game with its own Three.js engine.',
  },
  sections: [
    {
      title: { fr: 'Un moteur WebGPU écrit de zéro', en: 'A WebGPU engine written from scratch' },
      paragraphs: {
        fr: [
          "Trillion3D découpe la géométrie en grappes de 128 triangles et ne charge, à chaque image, que ce qui se voit, sous une mémoire graphique bornée (512 Mio par défaut). Un compilateur natif en Rust lit les formats du métier (glTF, FBX, OBJ, USD, Blender…) et les prépare une fois pour toutes ; dans le navigateur, le moteur WebGPU en TypeScript choisit le niveau de détail et écarte ce qui est caché, directement sur la carte graphique.",
          "Aucun chiffre n'est affirmé sans mesure : un banc automatisé compare deux versions du moteur sur les mêmes points de vue et le même budget. Autour du rendu, un module physique branche Jolt Physics compilé en WebAssembly.",
        ],
        en: [
          'Trillion3D splits geometry into clusters of 128 triangles and, each frame, loads only what can be seen, within a bounded GPU memory budget (512 MiB by default). A native Rust compiler reads production formats (glTF, FBX, OBJ, USD, Blender…) and prepares them once; in the browser, the TypeScript WebGPU engine picks the level of detail and discards what is hidden, directly on the GPU.',
          'No figure is claimed without a measurement: an automated bench compares two versions of the engine on the same viewpoints and the same budget. Around the renderer, a physics module wires in Jolt Physics compiled to WebAssembly.',
        ],
      },
    },
    {
      title: { fr: 'Un éditeur de jeu dans un onglet', en: 'A game editor in a browser tab' },
      paragraphs: {
        fr: [
          "Trillion3D Editor tient dans le navigateur : niveaux, terrain, physique, scripts, mode jeu, et l'export d'un jeu web jouable. Chaque capacité est une action déclarée une seule fois ; le menu, le raccourci clavier et l'agent IA (par MCP ou WebMCP) passent par la même porte, avec la même validation et la même annulation.",
          "Les formulaires de l'inspecteur sont générés depuis le schéma que publie le moteur : une propriété ajoutée au moteur apparaît dans l'éditeur sans une ligne d'interface.",
        ],
        en: [
          'Trillion3D Editor lives in the browser: levels, terrain, physics, scripts, play mode, and export to a playable web game. Every capability is an action declared once; the menu, the keyboard shortcut and the AI agent (over MCP or WebMCP) all go through the same door, with the same validation and the same undo.',
          'The inspector forms are generated from the schema the engine publishes: a property added to the engine shows up in the editor without a line of UI code.',
        ],
      },
    },
    {
      title: { fr: 'Cartographie 3D avec Three.js et React', en: '3D mapping with Three.js and React' },
      paragraphs: {
        fr: [
          "map3D est une bibliothèque React publiée sur npm : un globe photoréaliste sur les tuiles 3D de Google, de l'orbite jusqu'au trottoir, avec marqueurs regroupés, mode piéton, éditeur de dessin GeoJSON et symbologie militaire MIL-STD-2525D. Dessous, un moteur Three.js impératif ; dessus, une API React déclarative. Environ 950 tests automatisés la couvrent.",
          "Deux plugins publiés à part l'étendent sans la modifier : les bâtiments français de la BD TOPO de l'IGN, et les webcams publiques autour de la vue.",
        ],
        en: [
          'map3D is a React library published on npm: a photorealistic globe on Google’s 3D tiles, from orbit down to street level, with clustered markers, a pedestrian mode, a GeoJSON drawing editor and MIL-STD-2525D military symbology. Underneath, an imperative Three.js engine; on top, a declarative React API. About 950 automated tests cover it.',
          'Two separately published plugins extend it without changing it: French buildings from the IGN BD TOPO, and public webcams around the view.',
        ],
      },
    },
    {
      title: { fr: 'Du WebGL depuis 2013', en: 'WebGL since 2013' },
      paragraphs: {
        fr: [
          "En 2013, WebGL était tout neuf. Enigma Cube, un jeu de rôle et d'énigmes, avait son propre moteur Three.js (collisions, combats, quêtes, cycle jour-nuit), un éditeur de cartes 3D et 42 objets 3D construits pour l'occasion. Chez Business Lab, j'ai mené des travaux de recherche avec la Kinect rendue en WebGL et de la cartographie 3D.",
          "Aujourd'hui, la même compétence sert dans mes produits : AI Desktop Studio s'appuie aussi sur Three.js. Sur un produit client, j'apporte ce qu'enseigne la 3D : tenir la cadence d'affichage, borner la mémoire, mesurer avant d'optimiser, et intégrer le moteur dans une application React sans que l'équipe ait à le connaître.",
        ],
        en: [
          'In 2013, WebGL was brand new. Enigma Cube, a role-playing puzzle game, had its own Three.js engine (collisions, combat, quests, a day-night cycle), a 3D map editor and 42 3D objects built for it. At Business Lab, I led research work with Kinect rendered in WebGL and with 3D mapping.',
          'Today the same skill goes into my products: AI Desktop Studio also relies on Three.js. On a client product, I bring what 3D teaches: hold the frame rate, bound memory, measure before optimising, and fit the engine into a React application without the team having to learn it.',
        ],
      },
    },
  ],
  faq: [
    {
      q: { fr: 'Three.js ou WebGPU : que choisir pour un projet ?', en: 'Three.js or WebGPU: which one for a project?' },
      a: {
        fr: "Three.js reste le bon choix pour la plupart des produits : écosystème mûr, compatible partout, et il sait déjà rendre en WebGPU. On écrit directement en WebGPU quand le rendu lui-même est le produit, comme dans Trillion3D, où il faut piloter la carte graphique image par image.",
        en: 'Three.js is still the right choice for most products: a mature ecosystem, works everywhere, and it can already render through WebGPU. Writing WebGPU directly pays off when rendering is the product itself, as in Trillion3D, where the GPU has to be driven frame by frame.',
      },
    },
    {
      q: { fr: 'Peut-on intégrer une scène 3D dans une application React existante ?', en: 'Can a 3D scene be added to an existing React application?' },
      a: {
        fr: "Oui. C'est l'approche de map3D : le moteur Three.js reste impératif et isolé, et l'application ne voit que des composants React déclaratifs. L'équipe continue d'écrire du React ; la 3D se teste et évolue à part.",
        en: 'Yes. That is how map3D works: the Three.js engine stays imperative and isolated, and the application only sees declarative React components. The team keeps writing React; the 3D is tested and evolves on its own.',
      },
    },
    {
      q: { fr: "Alban Pasquelin est-il disponible pour un projet 3D ?", en: 'Is Alban Pasquelin available for a 3D project?' },
      a: {
        fr: "Oui, en freelance ou en CDI, à Paris ou à distance. Le formulaire de contact est le plus rapide : réponse sous 24 heures ouvrées.",
        en: 'Yes, freelance or as a permanent hire, in Paris or remote. The contact form is the quickest way: reply within one working day.',
      },
    },
  ],
  metrics: [
    { value: '2013', label: { fr: 'premier jeu WebGL publié', en: 'first WebGL game released' } },
    { value: '128', label: { fr: 'triangles par grappe dans Trillion3D', en: 'triangles per cluster in Trillion3D' } },
    { value: '~950', label: { fr: 'tests automatisés sur map3D', en: 'automated tests on map3D' } },
  ],
  stack: ['Three.js', 'WebGL', 'WebGPU', 'TypeScript', 'React', 'Rust', 'WebAssembly', 'Jolt Physics', 'Google 3D Tiles', 'GeoJSON'],
  links: [
    { label: 'Trillion3D', href: 'https://github.com/pasquelin/Trillion3D' },
    { label: 'Trillion3D Editor', href: 'https://github.com/pasquelin/Trillion3D-editor' },
    { label: 'map3D', href: 'https://github.com/pasquelin/map3D' },
    { label: 'Enigma Cube', href: 'https://github.com/pasquelin/enigma-cube' },
  ],
}

/** Les fiches projets que la page cite, dans l'ordre où elle les cite. */
export const THREE_D_PROJECTS = ['trillion3d', 'trillion3d-editor', 'map3d', 'map3d-plugins', 'enigma-cube', 'ai-desktop-studio'] as const
