import type { Project } from './types'

export const PROJECTS: readonly Project[] = [
  {
    slug: 'ai-desktop-studio',
    seoTitle: { fr: "AI Desktop Studio : studio IA local", en: "AI Desktop Studio: local AI studio" },
    meta: { fr: "Un studio de création générative sur votre machine : image, vidéo, 3D et audio, 310 actions MCP qu'un agent IA pilote, et un modèle qui tourne hors ligne.", en: "A generative creation studio on your own machine: image, video, 3D and audio, 310 MCP actions an AI agent can drive, and a model that runs offline." },
    name: 'AI Desktop Studio',
    since: { fr: 'depuis août 2026', en: 'since August 2026' },
    tagline: {
      fr: "Un studio de création générative qui tourne sur votre machine",
      en: 'A generative creation studio that runs on your own machine',
    },
    fn: 'function openStudio(workspace: Workspace): GenerativeSession',
    answer: {
      fr: "AI Desktop Studio est un studio de création générative pour ordinateur de bureau, construit seul par Alban Pasquelin : 310 actions MCP réparties en 26 familles, sept espaces de travail pour l'image, la vidéo, la 3D, l'audio, les matières et les ciels, en Electron, React 19, Three.js, PixiJS et SQLite.",
      en: 'AI Desktop Studio is a desktop generative creation studio built solo by Alban Pasquelin: 310 MCP actions across 26 families, seven workspaces covering image, video, 3D, audio, materials and skyboxes, in Electron, React 19, Three.js, PixiJS and SQLite.',
    },
    lead: {
      fr: "AI Desktop Studio est un studio de création générative pour ordinateur de bureau, que j'ai construit seul : 310 actions MCP réparties en 26 familles, sept espaces de travail pour l'image, la vidéo, la 3D, l'audio, les matières et les ciels, en Electron, React 19, Three.js, PixiJS et SQLite.",
      en: "AI Desktop Studio is a desktop generative creation studio I built solo: 310 MCP actions across 26 families, seven workspaces covering image, video, 3D, audio, materials and skyboxes, in Electron, React 19, Three.js, PixiJS and SQLite.",
    },
    shots: [
      { file: 'modele-3d', caption: { fr: "Un personnage 3D dans la visionneuse, avec ses animations et son inspecteur", en: "A 3D character in the viewer, with its animations and inspector" } },
      { file: 'scene', caption: { fr: "Une scène 3D assemblée : le personnage posé dans un décor, éclairé en temps réel", en: "An assembled 3D scene: the character placed in a set, lit in real time" } },
      { file: 'skyboxes', caption: { fr: "L'atelier des skyboxes : un panorama, son soleil et des sphères test éclairées sur place", en: "The skybox workshop: a panorama, its sun and test spheres lit on the spot" } },
      { file: 'image', caption: { fr: "L'éditeur d'image : un canevas à calques, avec document, calque et transformation dans l'inspecteur", en: "The image editor: a layered canvas, with document, layer and transform in the inspector" } },
      { file: 'accueil', caption: { fr: "L'accueil : les projets, les outils et ce que couvrent les modèles installés", en: "Home: the projects, the tools and what the installed models cover" } },
    ],
    body: {
      fr: [
        "Une application de bureau où l'on génère et retravaille des images, des vidéos, des scènes 3D, du son, des matières et des ciels, sans quitter la fenêtre. Les modèles peuvent tourner en local, sur la machine, plutôt que dans un service distant.",
        "Elle est aussi pilotable par un agent : 310 actions exposées via le protocole MCP, groupées en 26 familles. Une IA peut ouvrir un projet, générer une texture, l'appliquer sur un objet 3D et exporter le résultat, sans qu'un humain touche la souris.",
        "Dans un produit d'IA, l'appel au modèle est la partie facile. Le travail est dans les quatre-vingt-dix pour cent autour : le catalogue indexé, l'éditeur d'image, la timeline vidéo qui décode réellement, la reprise après erreur.",
      ],
      en: [
        'A desktop application where you generate and rework images, video, 3D scenes, audio, materials and skyboxes without leaving the window. Models can run locally, on your own machine, rather than in a remote service.',
        'It is also drivable by an agent: 310 actions exposed over the MCP protocol, grouped into 26 families. An AI can open a project, generate a texture, apply it to a 3D object and export the result, with no human touching the mouse.',
        'In an AI product, the model call is the easy part. The work lies in the ninety percent around it: the indexed catalogue, the image editor, a video timeline that actually decodes, recovery when something fails.',
      ],
    },
    code: [
      'const studio = new DesktopStudio({ workspaces: 7, catalogue: sqlite })',
      'mcp.expose(studio.actions) // 310 actions across 26 families',
      'const texture = await model.generate(prompt); viewport.apply(texture)',
    ],
    metrics: [
      { value: '310', label: { fr: 'actions pilotables par agent', en: 'agent-drivable actions' } },
      { value: '26', label: { fr: "familles d'actions", en: 'action families' } },
      { value: '7', label: { fr: 'espaces de travail', en: 'workspaces' } },
    ],
    stack: ['Electron', 'React 19', 'Three.js', 'PixiJS', 'SQLite', 'TypeScript', 'MCP', 'llama.cpp'],
    repo: 'https://github.com/pasquelin/AIDesktopStudio',
    demo: 'https://www.aidesktopstudio.com',
    license: 'PolyForm Noncommercial 1.0.0',
    scene: 'mcpConstellation',
  },
  {
    slug: 'trillion3d',
    seoTitle: { fr: "Trillion3D : moteur 3D WebGPU", en: "Trillion3D: WebGPU 3D engine" },
    meta: { fr: "Un moteur 3D temps réel pour le web : géométrie virtualisée façon moteur de jeu, WebGPU, physique Jolt, éclairage, particules et animation.", en: "A real-time 3D engine for the web: game-engine virtualised geometry, WebGPU, Jolt physics, lighting, particles and animation." },
    name: 'Trillion3D',
    since: { fr: 'depuis septembre 2026', en: 'since September 2026' },
    tagline: {
      fr: 'La géométrie des moteurs de jeu, dans le navigateur',
      en: 'Game-engine virtualized geometry, in the browser',
    },
    fn: 'function createWorld(canvas: HTMLCanvasElement): World',
    answer: {
      fr: "Trillion3D est un moteur de rendu temps réel pour le web construit par Alban Pasquelin : un compilateur natif en Rust découpe les modèles 3D en grappes de 128 triangles, et un moteur WebGPU en TypeScript, avec repli WebGL2, les diffuse sous un budget mémoire fixe, avec tri par la carte graphique, antialiasing temporel et éclairage dynamique.",
      en: 'Trillion3D is a real-time rendering engine for the web built by Alban Pasquelin: a native Rust compiler splits 3D models into clusters of 128 triangles, and a WebGPU engine in TypeScript, with a WebGL2 fallback, streams them under a fixed memory budget with GPU-driven culling, temporal antialiasing and dynamic lighting.',
    },
    lead: {
      fr: "Trillion3D est le moteur de rendu temps réel pour le web que j'ai construit : un compilateur natif en Rust découpe les modèles 3D en grappes de 128 triangles, et un moteur WebGPU en TypeScript, avec repli WebGL2, les diffuse sous un budget mémoire fixe, avec tri par la carte graphique, antialiasing temporel et éclairage dynamique.",
      en: "Trillion3D is the real-time rendering engine for the web I built: a native Rust compiler splits 3D models into clusters of 128 triangles, and a WebGPU engine in TypeScript, with a WebGL2 fallback, streams them under a fixed memory budget with GPU-driven culling, temporal antialiasing and dynamic lighting.",
    },
    shots: [
      { file: 'a-walk-down-the-bistro-street', caption: { fr: "Une rue de bistro parisien : géométrie virtualisée, streamée dans le navigateur", en: "A Parisian bistro street: virtualised geometry streamed into the browser" } },
      { file: 'an-atmospheric-sky', caption: { fr: "Un ciel calculé par le moteur, soleil couchant et ombres longues", en: "A sky the engine computes, low sun and long shadows" } },
      { file: 'rays-through-the-trees', caption: { fr: "Des rayons volumétriques qui traversent la forêt", en: "Volumetric light shafts through the forest" } },
      { file: 'rain-and-snow', caption: { fr: "Pluie et neige de nuit, reflets sur les pavés mouillés", en: "Rain and snow at night, reflections on wet cobbles" } },
      { file: 'ten-thousand-lamps', caption: { fr: "Dix mille lampes dynamiques dans une rue, en temps réel", en: "Ten thousand dynamic lights in a street, in real time" } },
      { file: 'lit-by-an-hdr-image', caption: { fr: "Des matériaux éclairés par une image HDR : métal, verre, céramique", en: "Materials lit by an HDR image: metal, glass, ceramic" } },
      { file: 'a-window-that-lights-the-room', caption: { fr: "Une fenêtre qui éclaire toute la pièce : lumière indirecte", en: "A window that lights the whole room: indirect light" } },
      { file: 'shadows-in-the-corners', caption: { fr: "Un salon et ses ombres de contact dans les recoins", en: "A living room and its contact shadows in the corners" } },
      { file: 'reflections-blurred-by-roughness', caption: { fr: "Des reflets que la rugosité du sol vient flouter", en: "Reflections blurred by the floor's roughness" } },
      { file: 'a-material-of-layers', caption: { fr: "Un matériau en couches : métal, vernis, patine", en: "A layered material: metal, clear coat, patina" } },
      { file: 'depth-of-field', caption: { fr: "Profondeur de champ et bokeh, comme un objectif", en: "Depth of field and bokeh, like a real lens" } },
      { file: 'lens-flares', caption: { fr: "Éoliennes au soleil couchant, reflets d'objectif", en: "Wind turbines at sunset, lens flares" } },
      { file: 'fog-on-the-ground', caption: { fr: "Un brouillard au sol qui noie le village", en: "Ground fog drowning the village" } },
      { file: 'a-million-particles', caption: { fr: "Un million de particules : feu d'artifice sur la scène", en: "A million particles: fireworks over the stage" } },
      { file: 'ten-thousand-bodies', caption: { fr: "Dix mille corps physiques empilés, simulés en temps réel", en: "Ten thousand stacked physics bodies, simulated in real time" } },
      { file: 'a-robot-arm-on-joints', caption: { fr: "Un bras robot sur articulations, qui trie des caisses", en: "A robot arm on joints, sorting crates" } },
      { file: 'a-galloping-horse', caption: { fr: "Un cheval au galop : animation squelettique", en: "A galloping horse: skeletal animation" } },
      { file: 'motion-retargeting', caption: { fr: "Une même animation portée sur trois squelettes différents", en: "One animation carried onto three different skeletons" } },
      { file: 'hair-cards', caption: { fr: "Des cheveux en cartes, avec transparence et reflets", en: "Hair cards, with transparency and sheen" } },
      { file: 'wind-in-the-leaves', caption: { fr: "Le vent dans les feuilles et l'herbe", en: "Wind in the leaves and the grass" } },
      { file: 'a-walk-across-emerald-square', caption: { fr: "Une place arborée : une scène complète, de jour", en: "A tree-lined square: a complete scene, by day" } },
      { file: 'toon-shading', caption: { fr: "Le même moteur en rendu cartoon", en: "The same engine in toon shading" } },
      { file: 'stylised-filters', caption: { fr: "Un filtre de trame façon bande dessinée", en: "A comic-book halftone filter" } },
      { file: 'voxel-models', caption: { fr: "Un château en voxels", en: "A castle made of voxels" } },
    ],
    body: {
      fr: [
        "Les meilleurs moteurs de jeu savent afficher des scènes de milliards de triangles : la géométrie est découpée en petites grappes, et à chaque image on ne charge et on ne dessine que ce qui se voit vraiment. Rien de cela n'existait pour le navigateur. Trillion3D le construit à partir de la seule littérature publiée, pour les contraintes du web : pas de lancer de rayons matériel, une mémoire graphique bornée, une seule image à la fois.",
        "Le travail est coupé en deux. Un compilateur natif en Rust lit les formats du métier (glTF, FBX, OBJ, USD, Alembic, Blender, Maya, Unity) et les découpe une fois pour toutes en pages compressées. Dans le navigateur, un moteur WebGPU choisit à chaque image le niveau de détail, élimine ce qui est caché, et dessine toute la scène en six commandes au plus.",
        "Aucun chiffre n'est affirmé sans mesure. Un banc automatisé compare chaque version à la précédente, et au même rendu fait avec Three.js seul, sur les mêmes points de vue et le même budget. Une caméra immobile ne redessine aucune page, et le banc le mesure.",
        "Autour du rendu, le moteur a grandi : un module physique branche Jolt Physics derrière une API C en lots, compilée en WebAssembly (personnages, véhicules, ragdolls actifs, corps souples, flottabilité), un éditeur de jeu complet tourne dans le navigateur, et un moteur natif en Rust est en construction.",
      ],
      en: [
        'The best game engines can draw scenes of billions of triangles: geometry is split into small clusters, and each frame only what is actually visible is loaded and drawn. None of that existed for the browser. Trillion3D builds it from the published literature alone, for the web\'s constraints: no hardware ray tracing, bounded GPU memory, one frame at a time.',
        'The work is split in two. A native Rust compiler reads the industry formats (glTF, FBX, OBJ, USD, Alembic, Blender, Maya, Unity) and cuts them once and for all into compressed pages. In the browser, a WebGPU engine picks the level of detail every frame, discards what is hidden, and draws the whole scene in six commands at most.',
        'No number is claimed without a measurement. An automated bench compares each version with the previous one, and with the same render done in plain Three.js, from the same viewpoints and under the same budget. A still camera redraws zero pages, and the bench measures it.',
        'Around the renderer, the engine has grown: a physics module wraps Jolt Physics behind a batched C API compiled to WebAssembly (characters, vehicles, active ragdolls, soft bodies, buoyancy), a full game editor runs in the browser, and a native Rust engine is under construction.',
      ],
    },
    code: [
      'const pages = await compiler.prepare(source) // Rust: 128-triangle clusters, one DAG',
      'gpu.cull(frustum, hiZ).drawIndirect({ maxCommands: 6 }).resolve(taa)',
      'bench.compare(before, after, threeJs) // no claim outlives its measurement',
      'engine.use(joltPhysics.wasm(), browserEditor, nativeRust.inProgress())',
    ],
    metrics: [
      { value: '128', label: { fr: 'triangles par grappe', en: 'triangles per cluster' } },
      { value: '6', label: { fr: 'commandes de dessin par image, au plus', en: 'draw commands per frame, at most' } },
      { value: '0', label: { fr: 'page redessinée caméra immobile', en: 'pages redrawn with a still camera' } },
    ],
    stack: ['Rust', 'TypeScript', 'WebGPU', 'WebGL2', 'WebAssembly', 'C++', 'Jolt Physics', 'Playwright'],
    repo: 'https://github.com/pasquelin/Trillion3D',
    demo: 'https://www.trillion3d.com',
    license: 'PolyForm Noncommercial 1.0.0',
  },
  {
    slug: 'trillion3d-editor',
    seoTitle: { fr: "Trillion3D Editor : éditeur de jeu web", en: "Trillion3D Editor: AI-driven game editor" },
    meta: { fr: "Un éditeur de jeu vidéo dans le navigateur : niveaux, terrain, lumières, physique et scripts, et environ 600 actions qu'un agent IA pilote via MCP.", en: "A video-game editor in the browser: levels, terrain, lighting, physics and scripts, with about 600 actions an AI agent can drive over MCP." },
    name: 'Trillion3D Editor',
    since: { fr: 'depuis novembre 2026', en: 'since November 2026' },
    tagline: {
      fr: 'Un éditeur de jeu dans le navigateur, entièrement pilotable par une IA',
      en: 'A game editor in the browser, every capability open to AI agents',
    },
    fn: 'function runAction(id: ActionId, input: unknown): Promise<ActionResult>',
    answer: {
      fr: "Trillion3D Editor est un éditeur de jeu vidéo qui tourne dans le navigateur sur le moteur WebGPU Trillion3D, construit par Alban Pasquelin : niveaux, terrain, matériaux, lumières, ciel, physique, scripts, interface et mode jeu, avec environ 600 actions passant par un registre unique, exposées aussi par MCP et WebMCP à des agents IA.",
      en: 'Trillion3D Editor is a video-game editor that runs in the browser on the Trillion3D WebGPU engine, built by Alban Pasquelin: levels, terrain, materials, lights, sky, physics, scripts, UI and play mode, with about 600 actions going through a single registry, also exposed to AI agents over MCP and WebMCP.',
    },
    lead: {
      fr: "Trillion3D Editor est l'éditeur de jeu vidéo que je construis dans le navigateur, sur mon moteur WebGPU : niveaux, terrain, matériaux, lumières, ciel, physique, scripts, interface et mode jeu. Ses quelque 600 actions passent par un registre unique, que les menus, les raccourcis et les agents IA (par MCP et WebMCP) empruntent tous.",
      en: 'Trillion3D Editor is the video-game editor I am building in the browser, on my WebGPU engine: levels, terrain, materials, lights, sky, physics, scripts, UI and play mode. Its 600 or so actions go through a single registry that menus, shortcuts and AI agents (over MCP and WebMCP) all use.',
    },
    shots: [
      { file: 'niveau', caption: { fr: "Un niveau ouvert : acteurs à placer, vue 3D, organiseur de scène, détails et navigateur de contenu", en: 'An open level: actors to place, 3D view, scene outliner, details and content browser' } },
      { file: 'mode-jeu', caption: { fr: "Le mode jeu, sans quitter l'éditeur : l'avatar en troisième personne, la physique en marche", en: 'Play mode without leaving the editor: the third-person avatar, physics running' } },
      { file: 'nouveau-document', caption: { fr: "Tout ce qui se crée : scènes, interfaces, animations, séquences, ciels, matières, particules, scripts", en: 'Everything you can create: scenes, UIs, animations, sequences, skies, materials, particles, scripts' } },
    ],
    body: {
      fr: [
        "Faire un jeu demande d'ordinaire d'installer un éditeur de plusieurs gigaoctets. Trillion3D Editor tient dans un onglet : on ouvre une adresse, on choisit un modèle (première personne, troisième personne, vue de dessus, voiture), et l'on construit son niveau sur le moteur WebGPU, jusqu'au mode jeu et à l'export.",
        "Chaque capacité est une action déclarée une seule fois dans un registre. Le menu, le raccourci clavier, le serveur MCP local et WebMCP passent tous par la même porte : ce qu'un humain fait à la souris, un agent IA le fait par appel d'outil, avec la même validation et la même annulation.",
        "Le fichier de niveau est la seule source de vérité, et une action vaut une étape d'annulation. Les formulaires de l'inspecteur sont générés depuis le schéma que le moteur publie, si bien qu'une propriété ajoutée au moteur apparaît dans l'éditeur sans une ligne d'interface.",
      ],
      en: [
        'Making a game usually means installing an editor of several gigabytes. Trillion3D Editor fits in a tab: open an address, pick a template (first person, third person, top-down, car), and build your level on the WebGPU engine, all the way to play mode and export.',
        'Every capability is an action declared once in a registry. The menu, the keyboard shortcut, the local MCP server and WebMCP all go through the same door: what a person does with the mouse, an AI agent does with a tool call, with the same validation and the same undo.',
        'The level file is the only source of truth, and one action is one undo step. The inspector forms are generated from the schema the engine publishes, so a property added to the engine shows up in the editor without a line of UI.',
      ],
    },
    code: [
      'const editor = openInBrowser({ template: thirdPerson, engine: trillion3d.webgpu })',
      'registry.define(action) // menu, shortcut, MCP and WebMCP: one door',
      'inspector.forms = fromSchema(engine.schema) // one action, one undo step',
    ],
    metrics: [
      { value: '~600', label: { fr: 'actions dans un registre unique', en: 'actions in a single registry' } },
      { value: '15', label: { fr: "langues d'interface", en: 'interface languages' } },
      { value: '981', label: { fr: 'fichiers de tests', en: 'test files' } },
    ],
    stack: ['TypeScript', 'React', 'WebGPU', 'MCP', 'WebMCP', 'Zod', 'Vite', 'Rust'],
    repo: 'https://github.com/pasquelin/Trillion3D-editor',
    demo: 'https://editor.trillion3d.com',
    license: 'PolyForm Noncommercial 1.0.0',
  },
  {
    slug: 'map3d',
    seoTitle: { fr: "map3D : cartographie 3D pour React", en: "map3D: real-time 3D maps for React" },
    meta: { fr: "Une bibliothèque de cartographie 3D temps réel pour React : globe photoréaliste jusqu'à la rue, marqueurs, regroupements, couches de données.", en: "A real-time 3D mapping library for React: a photorealistic globe down to street level, markers, clustering and data layers." },
    name: 'map3D',
    since: { fr: 'depuis juillet 2026', en: 'since July 2026' },
    npm: '@pasquelin/map3d',
    tagline: {
      fr: 'Cartographie 3D temps réel pour React',
      en: 'Real-time 3D mapping for React',
    },
    fn: 'function renderGlobe(tiles: Photorealistic3DTiles): Map3DSurface',
    answer: {
      fr: "map3D est une bibliothèque de cartographie 3D temps réel pour React, écrite par Alban Pasquelin : globe photoréaliste sur les tuiles 3D Google jusqu'au niveau de la rue, marqueurs et regroupements en DOM, éditeur de dessin géospatial, moteur Three.js impératif sous une surface déclarative.",
      en: 'map3D is a real-time 3D mapping library for React by Alban Pasquelin: a photorealistic globe on Google 3D Tiles down to street level, DOM markers and clusters, a geospatial drawing editor, an imperative Three.js engine under a declarative surface.',
    },
    lead: {
      fr: "map3D est ma bibliothèque de cartographie 3D temps réel pour React : globe photoréaliste sur les tuiles 3D Google jusqu'au niveau de la rue, marqueurs et regroupements en DOM, éditeur de dessin géospatial, moteur Three.js impératif sous une surface déclarative.",
      en: "map3D is my real-time 3D mapping library for React: a photorealistic globe on Google 3D Tiles down to street level, DOM markers and clusters, a geospatial drawing editor, an imperative Three.js engine under a declarative surface.",
    },
    shots: [
      { file: 'paris-photorealiste', caption: { fr: "Paris en 3D photoréaliste, avec zones dessinées et marqueurs regroupés", en: "Photorealistic 3D Paris, with drawn zones and clustered markers" } },
      { file: 'globe', caption: { fr: "Le globe entier, les regroupements de marqueurs suivent le zoom", en: "The whole globe, marker clusters following the zoom" } },
      { file: 'clusters', caption: { fr: "Des regroupements de marqueurs en anneaux, colorés par catégorie", en: "Ring-shaped marker clusters, coloured by category" } },
      { file: 'dessin', caption: { fr: "L'éditeur de dessin géospatial : sélection de formes sur la carte", en: "The geospatial drawing editor: selecting shapes on the map" } },
      { file: 'horizon', caption: { fr: "Vue rasante sur la ville, les marqueurs restent lisibles à l'horizon", en: "A low view over the city, markers still readable on the horizon" } },
    ],
    body: {
      fr: [
        "Un globe photoréaliste que l'on traverse de l'orbite jusqu'au trottoir, sans coupure. Les bâtiments sont les vrais bâtiments, texturés depuis les tuiles 3D de Google.",
        "On y pose des marqueurs, on les regroupe automatiquement quand ils se chevauchent, et on descend en mode piéton. On dessine dessus comme dans Figma : formes, mesures, annotations géolocalisées, avec import et export GeoJSON.",
        "Dessous, un moteur Three.js impératif et optimisé. Dessus, une API React déclarative où l'on écrit des composants. Le développeur ne voit jamais le moteur, sauf s'il en a besoin.",
      ],
      en: [
        'A photorealistic globe you can travel from orbit to pavement without a seam. The buildings are the real buildings, textured from Google 3D Tiles.',
        'You place markers on it, they cluster automatically when they overlap, and you can drop into pedestrian mode. You draw on top of it the way you would in Figma: shapes, measurements, geolocated annotations, with GeoJSON import and export.',
        'Underneath, an imperative and heavily optimised Three.js engine. On top, a declarative React API made of components. The developer never sees the engine unless they need it.',
      ],
    },
    code: [
      '<Map3D tiles={googlePhotorealistic3DTiles} mode=\'pedestrian\' />',
      'map.add(<Markers cluster />).add(<DrawingEditor geojson />)',
      'export const surface = declarative(imperativeThreeEngine)',
    ],
    metrics: [
      { value: 'React 19', label: { fr: 'API déclarative', en: 'declarative API' } },
      { value: 'MIL-STD-2525D', label: { fr: 'symbologie supportée', en: 'symbology supported' } },
    ],
    stack: ['TypeScript', 'React 19', 'Three.js', 'WebGL', 'Google 3D Tiles', 'Cesium ion', 'GeoJSON'],
    repo: 'https://github.com/pasquelin/map3D',
    demo: 'https://pasquelin.github.io/map3D/',
  },
  {
    slug: 'panels',
    seoTitle: { fr: "panels : châssis d'app React en 8 kB", en: "panels: React tool-app chassis in 8 kB" },
    meta: { fr: "Le châssis d'une application outil en React : rails d'icônes, zones redimensionnables, onglets déplaçables, le tout en 8 kB compressés.", en: "The chassis of a React tool application: icon rails, resizable zones, a free centre with draggable tabs, all in 8 kB compressed and fully typed." },
    name: 'panels',
    since: { fr: 'depuis septembre 2026', en: 'since September 2026' },
    npm: '@pasquelin/panels',
    tagline: {
      fr: "Le châssis d'une application outil, en 8 kB",
      en: 'The chassis of a tool application, in 8 kB',
    },
    fn: 'function mountChassis(layout: WorkbenchLayout): PanelTree',
    answer: {
      fr: "panels est une bibliothèque React d'Alban Pasquelin qui fournit le châssis d'une application outil (rails d'icônes, zones redimensionnables, centre libre avec onglets déplaçables) en 8 kB compressés, sans aucune dépendance, sous licence MIT.",
      en: 'panels is a React library by Alban Pasquelin providing the chassis of a tool application (icon rails, resizable zones, a free centre with draggable tabs) in 8 kB gzipped, with zero dependencies, MIT licensed.',
    },
    lead: {
      fr: "panels est ma bibliothèque React qui fournit le châssis d'une application outil (rails d'icônes, zones redimensionnables, centre libre avec onglets déplaçables) en 8 kB compressés, sans aucune dépendance, sous licence MIT.",
      en: "panels is my React library providing the chassis of a tool application (icon rails, resizable zones, a free centre with draggable tabs) in 8 kB gzipped, with zero dependencies, MIT licensed.",
    },
    shots: [
      { file: 'chassis', caption: { fr: "Le châssis en direct : rails d'icônes, zones redimensionnables et un centre libre", en: "The live chassis: icon rails, resizable zones and a free centre" } },
      { file: 'theme-brass', caption: { fr: "Le même châssis, palette Brass : gris chauds et accent ambre", en: "The same chassis, Brass palette: warm greys and an amber accent" } },
      { file: 'theme-plum', caption: { fr: "Palette Plum : rayons plus grands, rail plus large, en-tête plus haut", en: "Plum palette: larger radius, wider rail, roomier header" } },
      { file: 'theme-paper', caption: { fr: "Palette Paper : thème clair, sans remplacer un seul composant", en: "Paper palette: a light theme, without replacing a single component" } },
      { file: 'accueil', caption: { fr: "La page du projet : 8 kB compressés, aucune dépendance", en: "The project page: 8 kB gzipped, no dependencies" } },
    ],
    body: {
      fr: [
        "Toutes les applications outil se ressemblent : des barres d'icônes sur les côtés, des panneaux que l'on redimensionne, et au centre des documents en onglets que l'on déplace. Tout le monde le réécrit, mal, à chaque projet.",
        "panels fournit ce châssis une fois pour toutes. Il est sans interface imposée : la mécanique est fournie, l'apparence reste la vôtre.",
        "8 kB compressés, zéro dépendance, MIT. Ce poids a été choisi dès la conception.",
      ],
      en: [
        'Every tool application looks the same: icon rails down the sides, panels you resize, and tabbed documents in the middle that you drag around. Everyone rewrites it, badly, on every project.',
        'panels supplies that chassis once and for all. It is headless: the mechanics come with it, the appearance stays yours.',
        '8 kB gzipped, zero dependencies, MIT. That weight was chosen at design time.',
      ],
    },
    code: [
      '<Panels rails={[leftIcons, rightIcons]} center={<Documents tabs />} />',
      'const chassis = headless(Panels) // mechanics included, appearance yours',
      'expect(gzipSize).toBe(\'8 kB\'); expect(dependencies).toHaveLength(0)',
    ],
    metrics: [
      { value: '8 kB', label: { fr: 'compressé', en: 'gzipped' } },
      { value: '0', label: { fr: 'dépendance', en: 'dependencies' } },
      { value: 'MIT', label: { fr: 'licence', en: 'licence' } },
    ],
    stack: ['TypeScript', 'React', 'Headless UI'],
    repo: 'https://github.com/pasquelin/panels',
    demo: 'https://pasquelin.github.io/panels/',
    license: 'MIT',
    scene: 'panelChassis',
  },
  {
    slug: 'media-studio',
    seoTitle: { fr: "media-studio : SDK vidéo React Native", en: "media-studio: React Native video SDK" },
    meta: { fr: "Un SDK React Native et Expo pour capturer, monter et exporter photo et vidéo sur iOS et Android : filtres, textes animés, timeline.", en: "A React Native and Expo SDK to capture, edit and export photo and video on iOS and Android: filters, animated text, a timeline." },
    name: 'media-studio',
    tagline: {
      fr: 'Capture, montage et export vidéo sur mobile',
      en: 'Capture, editing and video export on mobile',
    },
    fn: 'function captureAndExport(session: CaptureSession): ExportedClip',
    answer: {
      fr: "media-studio est un SDK React Native et Expo d'Alban Pasquelin pour la capture photo et vidéo, le montage et l'export sur iOS et Android : filtres, textes animés, autocollants, transitions, timeline et export en tâche de fond, avec un cœur entièrement sans interface.",
      en: 'media-studio is a React Native and Expo SDK by Alban Pasquelin for photo and video capture, editing and export on iOS and Android: filters, animated text, stickers, transitions, a timeline and background export, with a fully headless core.',
    },
    lead: {
      fr: "media-studio est mon SDK React Native et Expo pour la capture photo et vidéo, le montage et l'export sur iOS et Android : filtres, textes animés, autocollants, transitions, timeline et export en tâche de fond, avec un cœur entièrement sans interface.",
      en: "media-studio is my React Native and Expo SDK for photo and video capture, editing and export on iOS and Android: filters, animated text, stickers, transitions, a timeline and background export, with a fully headless core.",
    },
    body: {
      fr: [
        "Tout ce qu'attend un utilisateur d'application mobile en 2026 : filmer, couper, ajouter du texte animé, des autocollants, des transitions, puis exporter, sans que l'application ne bloque pendant le rendu.",
        "Le cœur est sans interface. Une équipe branche son propre design par-dessus au lieu de subir celui du SDK.",
      ],
      en: [
        'Everything a mobile app user expects in 2026: shoot, cut, add animated text, stickers, transitions, then export, without the app freezing during the render.',
        'The core is headless. A team plugs their own design on top instead of inheriting the SDK\'s.',
      ],
    },
    code: [
      'const clip = await camera.capture({ photo: true, video: true })',
      'timeline.add(filters, animatedText, stickers, transitions).exportInBackground()',
    ],
    metrics: [
      { value: 'iOS + Android', label: { fr: 'une seule base de code', en: 'one codebase' } },
    ],
    stack: ['React Native', 'Expo', 'Skia', 'FFmpeg', 'TypeScript', 'Turborepo'],
    repo: 'https://github.com/pasquelin/media-studio',
    scene: 'timelineDepth',
  },
  {
    slug: 'enigma-cube',
    seoTitle: { fr: "Enigma Cube : RPG-puzzle en WebGL", en: "Enigma Cube: a WebGL puzzle RPG" },
    meta: { fr: "Un jeu de rôle et de réflexion en WebGL avec son propre moteur Three.js : héros, personnages et leur IA, éditeur de niveaux et de dialogues.", en: "A role-playing puzzle game in WebGL with its own Three.js engine: heroes, characters and their AI, a level editor and a dialogue editor." },
    name: 'Enigma Cube',
    tagline: {
      fr: 'Un RPG-puzzle en WebGL, moteur compris',
      en: 'A WebGL puzzle RPG, engine included',
    },
    fn: 'function runEngine(world: VoxelWorld): Frame',
    answer: {
      fr: "Enigma Cube est un jeu de rôle et de réflexion en WebGL construit par Alban Pasquelin, avec son propre moteur Three.js : héros, personnages non joueurs et leur intelligence, éditeur de niveaux, éditeur de cartes et banque de 43 modèles 3D.",
      en: 'Enigma Cube is a WebGL puzzle role-playing game built by Alban Pasquelin with its own Three.js engine: hero, non-player characters and their behaviour, a level editor, a map editor and a bank of 43 3D models.',
    },
    lead: {
      fr: "Enigma Cube est un jeu de rôle et de réflexion en WebGL que j'ai construit avec mon propre moteur Three.js : héros, personnages non joueurs et leur intelligence, éditeur de niveaux, éditeur de cartes et banque de 43 modèles 3D.",
      en: "Enigma Cube is a WebGL puzzle role-playing game I built with my own Three.js engine: hero, non-player characters and their behaviour, a level editor, a map editor and a bank of 43 3D models.",
    },
    shots: [
      { file: 'donjon', caption: { fr: "En jeu, en 2013 : un donjon de cubes rendu en WebGL à 60 images par seconde", en: "In game, in 2013: a dungeon of cubes rendered in WebGL at 60 frames per second" } },
    ],
    body: {
      fr: [
        "Un monde fait de cubes, où l'on résout des énigmes. Le moteur, l'éditeur de niveaux, l'éditeur de cartes et les modèles 3D ont été construits pour l'occasion.",
        "Faire un jeu apprend ce qu'aucune application métier n'enseigne : tenir soixante images par seconde, gérer la mémoire, et concevoir un outil que l'on utilise soi-même tous les jours.",
      ],
      en: [
        'A world made of cubes where you solve puzzles. The engine, the level editor, the map editor and the 3D models were all built for it.',
        'Making a game teaches what no business application ever will: holding sixty frames a second, managing memory, and designing a tool you use yourself every day.',
      ],
    },
    code: [
      'const world = voxelEngine.generate({ models: 43, npcs, quests })',
      'engine.tick(() => expect(framesPerSecond).toBe(60))',
    ],
    metrics: [
      { value: '43', label: { fr: 'modèles 3D', en: '3D models' } },
      { value: '60 fps', label: { fr: 'cible tenue', en: 'target held' } },
    ],
    stack: ['Three.js', 'WebGL', 'JavaScript', 'PHP', 'MySQL', 'Voxel'],
    repo: 'https://github.com/pasquelin/enigma-cube',
    scene: 'codeCube',
  },
  {
    slug: 'map3d-plugins',
    seoTitle: { fr: "Plugins map3D : IGN, webcams, Windy", en: "map3D plugins: IGN, webcams, Windy" },
    meta: { fr: "L'écosystème officiel de map3D : chaque source géographique (IGN, BD TOPO, Géoplateforme, webcams, Windy) devient un paquet indépendant.", en: "The official map3D ecosystem: each geographic data source (IGN, BD TOPO, Géoplateforme, webcams, Windy) becomes its own package." },
    name: 'map3D plugins',
    tagline: {
      fr: "L'écosystème officiel de map3D",
      en: 'The official map3D ecosystem',
    },
    fn: 'function registerPlugins(map: Map3D): GeographicSources',
    answer: {
      fr: "Les plugins map3D d'Alban Pasquelin forment un monorepo pnpm où chaque source de données géographiques (IGN, BD TOPO, Géoplateforme, webcams, Windy) devient un paquet indépendant.",
      en: 'Alban Pasquelin\'s map3D plugins form a pnpm monorepo where each geographic data source (IGN, BD TOPO, Géoplateforme, webcams, Windy) becomes an independent package.',
    },
    lead: {
      fr: "Mes plugins map3D forment un monorepo pnpm où chaque source de données géographiques (IGN, BD TOPO, Géoplateforme, webcams, Windy) devient un paquet indépendant.",
      en: "My map3D plugins form a pnpm monorepo where each geographic data source (IGN, BD TOPO, Géoplateforme, webcams, Windy) becomes an independent package.",
    },
    body: {
      fr: [
        "Un plugin, un paquet. On installe la donnée dont on a besoin (cadastre français, webcams, météo), et rien d'autre.",
        "C'est la preuve qu'une bibliothèque est bien découpée : si l'on peut lui ajouter des capacités depuis l'extérieur sans la modifier, les frontières étaient justes.",
      ],
      en: [
        'One plugin, one package. You install the data you need (French land registry, webcams, weather), and nothing else.',
        'This is the proof a library is well split: if capabilities can be added from the outside without touching it, the boundaries were drawn correctly.',
      ],
    },
    code: [
      'import ign from \'@pasquelin/map3d-plugin-ign\'',
      'map.use(ign, bdTopo, geoplateforme, webcams, windy)',
    ],
    metrics: [],
    stack: ['TypeScript', 'React 19', 'Three.js', 'pnpm', 'IGN', 'WFS'],
    repo: 'https://github.com/pasquelin/plugingsMap3D',
  },
  {
    slug: 'local-llm-finetuning',
    seoTitle: { fr: "Fine-tuning local d'un modèle Qwen", en: "Local fine-tuning of a Qwen model" },
    meta: { fr: "Préparer, spécialiser et évaluer un modèle Qwen qui pilote AI Desktop Studio hors ligne, sur Apple Silicon, mesuré dans des machines virtuelles.", en: "Preparing, specialising and evaluating a Qwen model that drives AI Desktop Studio offline on Apple Silicon, measured in virtual machines." },
    name: 'Fine-tuning local',
    tagline: {
      fr: 'Entraîner et évaluer un assistant qui tourne hors ligne',
      en: 'Training and evaluating an assistant that runs offline',
    },
    fn: 'function specialiseModel(base: Qwen): LocalAssistant',
    answer: {
      fr: "Alban Pasquelin a construit un harnais de préparation et d'évaluation pour spécialiser un modèle Qwen multilingue destiné à piloter AI Desktop Studio, exécuté localement sur Apple Silicon dans des machines virtuelles Tart.",
      en: 'Alban Pasquelin built a preparation and evaluation harness to specialise a multilingual Qwen model driving AI Desktop Studio, run locally on Apple Silicon inside Tart virtual machines.',
    },
    lead: {
      fr: "J'ai construit un harnais de préparation et d'évaluation pour spécialiser un modèle Qwen multilingue destiné à piloter AI Desktop Studio, exécuté localement sur Apple Silicon dans des machines virtuelles Tart.",
      en: "I built a preparation and evaluation harness to specialise a multilingual Qwen model driving AI Desktop Studio, run locally on Apple Silicon inside Tart virtual machines.",
    },
    shots: [
      { file: 'vm-en-direct', caption: { fr: "Le bureau de la VM jetable à gauche, étapes et journaux en direct à droite", en: "The disposable VM's desktop on the left, live steps and logs on the right" } },
      { file: 'vue-d-ensemble', caption: { fr: "La vue d'ensemble : 5 165 fiches, 63 parcours, couverture par langue", en: "The overview: 5,165 sheets, 63 journeys, coverage per language" } },
      { file: 'scenarios', caption: { fr: "Le catalogue des scénarios et son éditeur, parcours par parcours", en: "The scenario catalogue and its editor, journey by journey" } },
      { file: 'campagne-qa', caption: { fr: "Une campagne de QA guidée : choix du modèle local et des scénarios", en: "A guided QA campaign: choosing the local model and the scenarios" } },
    ],
    body: {
      fr: [
        "Un modèle généraliste ne sait pas piloter une application précise. Celui-ci est spécialisé pour comprendre les 310 actions d'AI Desktop Studio, dans plusieurs langues.",
        "Tout se passe sur la machine : préparation des données, entraînement, puis évaluation automatisée qui mesure si la nouvelle version fait réellement mieux que l'ancienne. Sans cette mesure, le fine-tuning relève de la superstition.",
      ],
      en: [
        'A general model cannot drive a specific application. This one is specialised to understand the 310 actions of AI Desktop Studio, across several languages.',
        'Everything happens on the machine: data preparation, training, then an automated evaluation measuring whether the new version genuinely beats the old one. Without that measurement, fine-tuning is superstition.',
      ],
    },
    code: [
      'const model = qwen.specialise({ actions: 310, languages: \'multi\' })',
      'if (evaluate(candidate) <= evaluate(shipped)) reject(candidate)',
    ],
    metrics: [
      { value: '100 %', label: { fr: 'exécution locale', en: 'run locally' } },
    ],
    stack: ['Qwen', 'Apple Silicon', 'Tart', 'Node.js', 'TypeScript', 'Vitest'],
    repo: 'https://github.com/pasquelin/ai-desktop-studio-finetuning',
  },
]

export const projectBySlug = (slug: string): Project | undefined =>
  PROJECTS.find((p) => p.slug === slug)
