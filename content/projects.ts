import type { Project } from './types'

export const PROJECTS: readonly Project[] = [
  {
    slug: 'ai-desktop-studio',
    seoTitle: { fr: "Studio IA local : image, vidéo, 3D et son", en: "Local AI studio: image, video, 3D, audio" },
    meta: { fr: "Une application de bureau pour générer image, vidéo, 3D et son avec 45 modèles locaux, et 310 actions qu'un agent IA pilote par MCP.", en: "A desktop app to generate images, video, 3D and audio with 45 local models, plus 310 actions an AI agent can drive over MCP." },
    name: 'AI Desktop Studio',
    since: { fr: 'depuis août 2026', en: 'since August 2026' },
    tagline: {
      fr: "Image, vidéo, 3D et son, générés sur votre machine",
      en: 'Images, video, 3D and audio, generated on your machine',
    },
    fn: 'function openStudio(workspace: Workspace): GenerativeSession',
    answer: {
      fr: "AI Desktop Studio est une application de bureau de création générative (macOS, Windows, Linux) développée seule par Alban Pasquelin depuis août 2026 : sept ateliers, 45 modèles locaux, 15 langues d'interface et 310 actions qu'un agent IA pilote via MCP.",
      en: 'AI Desktop Studio is a generative creation desktop app (macOS, Windows, Linux) built solo by Alban Pasquelin since August 2026: seven workspaces, 45 local models, 15 interface languages and 310 actions an AI agent can drive over MCP.',
    },
    lead: {
      fr: "AI Desktop Studio est l'application de bureau que je construis seul depuis août 2026 pour générer et retoucher images, vidéos, modèles 3D, sons, matières et ciels au même endroit, avec des modèles qui tournent sur la machine. Un agent IA peut tout y piloter : 310 actions exposées par MCP, en 26 familles.",
      en: "AI Desktop Studio is the desktop app I have been building solo since August 2026 to generate and edit images, video, 3D models, audio, materials and skyboxes in one place, with models that run on your own machine. An AI agent can drive all of it: 310 actions exposed over MCP, in 26 families.",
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
        "Une application de bureau où l'on génère et retravaille images, vidéos, scènes 3D, sons, matières, ciels et scripts, sans changer de logiciel. 45 modèles peuvent tourner sur la machine (Qwen, Wan, TRELLIS, ACE-Step…), ou neuf services en ligne, au choix.",
        "Elle est aussi pilotable par un agent : 310 actions exposées via le protocole MCP, groupées en 26 familles. Une IA peut ouvrir un projet, générer une texture, l'appliquer sur un objet 3D et exporter le résultat, sans qu'un humain touche la souris.",
        "Dans un produit d'IA, l'appel au modèle est la partie facile. Le travail est dans les quatre-vingt-dix pour cent autour : le catalogue indexé, l'éditeur d'image, la timeline vidéo qui décode réellement, la file de tâches qui réessaie après une erreur, et plus de 9 000 tests automatisés.",
      ],
      en: [
        'A desktop app where you generate and rework images, video, 3D scenes, audio, materials, skyboxes and scripts without switching tools. 45 models can run on your own machine (Qwen, Wan, TRELLIS, ACE-Step…), or nine online services, your choice.',
        'It is also drivable by an agent: 310 actions exposed over the MCP protocol, grouped into 26 families. An AI can open a project, generate a texture, apply it to a 3D object and export the result, with no human touching the mouse.',
        'In an AI product, the model call is the easy part. The work lies in the ninety percent around it: the indexed catalogue, the image editor, a video timeline that actually decodes, a job queue that retries after an error, and more than 9,000 automated tests.',
      ],
    },
    code: [
      'const studio = new DesktopStudio({ workspaces: 7, localModels: 45, catalogue: sqlite })',
      'mcp.expose(studio.actions) // 310 actions across 26 families',
      'const texture = await queue.run(model.generate(prompt), { retry: true }); viewport.apply(texture)',
    ],
    metrics: [
      { value: '310', label: { fr: 'actions pilotables par agent', en: 'agent-drivable actions' } },
      { value: '45', label: { fr: 'modèles locaux', en: 'local models' } },
      { value: '7', label: { fr: 'espaces de travail', en: 'workspaces' } },
    ],
    stack: ['Electron', 'React 19', 'Three.js', 'PixiJS', 'SQLite', 'TypeScript', 'MCP', 'llama.cpp'],
    repo: 'https://github.com/pasquelin/AIDesktopStudio',
    site: 'https://www.aidesktopstudio.com/',
    license: 'PolyForm Noncommercial 1.0.0',
    scene: 'mcpConstellation',
  },
  {
    slug: 'trillion3d',
    seoTitle: { fr: "Moteur 3D WebGPU à géométrie virtualisée", en: "WebGPU 3D engine with virtualized geometry" },
    meta: { fr: "Un moteur 3D temps réel pour le web : géométrie virtualisée en grappes de 128 triangles, streaming sous budget mémoire, WebGPU et physique Jolt.", en: "A real-time 3D engine for the web: virtualized geometry in 128-triangle clusters, streaming under a memory budget, WebGPU and Jolt physics." },
    name: 'Trillion3D',
    since: { fr: 'depuis septembre 2026', en: 'since September 2026' },
    tagline: {
      fr: 'La géométrie virtualisée des moteurs de jeu, sur le web',
      en: 'Game-engine virtualized geometry, on the web',
    },
    fn: 'function createWorld(canvas: HTMLCanvasElement): World',
    answer: {
      fr: "Trillion3D est un moteur 3D temps réel pour le navigateur développé par Alban Pasquelin depuis septembre 2026 : géométrie virtualisée en grappes de 128 triangles produites par un compilateur Rust, rendu WebGPU en TypeScript, streaming sous budget mémoire fixe et physique Jolt.",
      en: 'Trillion3D is a real-time 3D engine for the browser built by Alban Pasquelin since September 2026: virtualized geometry in 128-triangle clusters produced by a Rust compiler, WebGPU rendering in TypeScript, streaming under a fixed memory budget and Jolt physics.',
    },
    lead: {
      fr: "Trillion3D est le moteur 3D temps réel pour le web que je développe depuis septembre 2026 : un compilateur en Rust découpe les modèles en grappes de 128 triangles, et un moteur WebGPU en TypeScript n'affiche à chaque image que ce qui se voit, sous un budget mémoire fixe.",
      en: "Trillion3D is the real-time 3D engine for the web I have been building since September 2026: a Rust compiler cuts models into clusters of 128 triangles, and a WebGPU engine in TypeScript draws only what is visible each frame, under a fixed memory budget.",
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
        "La géométrie est découpée en petites grappes, et l'on ne charge, à chaque image, que ce qui se voit : c'est la géométrie virtualisée, popularisée par les moteurs de jeu récents. Trillion3D l'apporte au navigateur à partir de la littérature publiée, pour les contraintes du web : pas de lancer de rayons matériel, une mémoire graphique bornée (512 Mio par défaut).",
        "Le travail est coupé en deux. Un compilateur natif en Rust lit les formats du métier (glTF, FBX, OBJ, USD, Alembic, Blender, Maya ASCII, Unity) et les découpe une fois pour toutes en pages compressées. Dans le navigateur, le moteur WebGPU choisit à chaque image le niveau de détail et écarte ce qui est caché, directement sur la carte graphique.",
        "Aucun chiffre n'est affirmé sans mesure. Un banc automatisé compare deux versions du moteur sur les mêmes points de vue et le même budget. Caméra immobile, le moteur ne redessine rien : zéro commande de dessin, zéro temps GPU, et le banc le vérifie.",
        "Autour du rendu, le moteur a grandi : un module physique branche Jolt Physics derrière une API C en lots, compilée en WebAssembly (personnages, véhicules, ragdolls actifs, corps souples, flottabilité), un éditeur de jeu complet tourne dans le navigateur, et un moteur natif en Rust est en construction.",
      ],
      en: [
        'Geometry is split into small clusters, and each frame only what is visible gets loaded: this is virtualized geometry, popularised by recent game engines. Trillion3D brings it to the browser from the published literature, for the web\'s constraints: no hardware ray tracing, bounded GPU memory (512 MiB by default).',
        'The work is split in two. A native Rust compiler reads the industry formats (glTF, FBX, OBJ, USD, Alembic, Blender, Maya ASCII, Unity) and cuts them once and for all into compressed pages. In the browser, the WebGPU engine picks the level of detail every frame and discards what is hidden, right on the graphics card.',
        'No number is claimed without a measurement. An automated bench compares two versions of the engine from the same viewpoints and under the same budget. With a still camera the engine redraws nothing: zero draw commands, zero GPU time, and the bench checks it.',
        'Around the renderer, the engine has grown: a physics module wraps Jolt Physics behind a batched C API compiled to WebAssembly (characters, vehicles, active ragdolls, soft bodies, buoyancy), a full game editor runs in the browser, and a native Rust engine is under construction.',
      ],
    },
    code: [
      'const pages = await compiler.prepare(source) // Rust: 128-triangle clusters, one DAG',
      'gpu.cull(frustum, hiZ).selectLod(residency({ budget: 512 * MiB })).drawIndirect()',
      'bench.compare(before, after, { viewpoints, budget }) // no claim outlives its measurement',
      'engine.use(joltPhysics.wasm(), browserEditor, nativeRust.inProgress())',
    ],
    metrics: [
      { value: '128', label: { fr: 'triangles par grappe', en: 'triangles per cluster' } },
      { value: '512', label: { fr: 'Mio de mémoire graphique par défaut', en: 'MiB of GPU memory by default' } },
      { value: '0', label: { fr: 'commande de dessin, caméra immobile', en: 'draw commands with a still camera' } },
    ],
    stack: ['Rust', 'TypeScript', 'WebGPU', 'WebAssembly', 'C++', 'Jolt Physics', 'Playwright'],
    repo: 'https://github.com/pasquelin/Trillion3D',
    site: 'https://www.trillion3d.com/',
    license: 'PolyForm Noncommercial 1.0.0',
  },
  {
    slug: 'trillion3d-editor',
    seoTitle: { fr: "Éditeur de jeu vidéo web piloté par IA", en: "Browser game editor driven by AI agents" },
    meta: { fr: "Un éditeur de jeu vidéo dans le navigateur, en WebGPU : niveaux, terrain, physique, scripts, export jouable, et 600 actions qu'une IA pilote par MCP.", en: "A video-game editor in the browser, on WebGPU: levels, terrain, physics, scripts, playable export, and 600 actions an AI agent can drive over MCP." },
    name: 'Trillion3D Editor',
    since: { fr: 'depuis novembre 2026', en: 'since November 2026' },
    tagline: {
      fr: 'Un éditeur de jeu dans le navigateur, pilotable par une IA',
      en: 'A game editor in the browser, open to AI agents',
    },
    fn: 'function runAction(id: ActionId, input: unknown): Promise<ActionResult>',
    answer: {
      fr: "Trillion3D Editor est un éditeur de jeu vidéo qui tourne dans le navigateur, développé par Alban Pasquelin depuis novembre 2026 sur son moteur WebGPU : niveaux, terrain, physique, scripts, mode jeu et export en jeu web jouable, avec environ 600 actions qu'un agent IA pilote par MCP ou WebMCP.",
      en: 'Trillion3D Editor is a video-game editor that runs in the browser, built by Alban Pasquelin since November 2026 on his WebGPU engine: levels, terrain, physics, scripts, play mode and export to a playable web game, with about 600 actions an AI agent can drive over MCP or WebMCP.',
    },
    lead: {
      fr: "Trillion3D Editor est l'éditeur de jeu vidéo que je construis depuis novembre 2026, dans le navigateur, sur mon moteur WebGPU : niveaux, terrain, matériaux, lumières, physique, scripts et mode jeu, jusqu'à l'export d'un jeu web jouable. Ses quelque 600 actions passent par un registre unique, que les menus, les raccourcis et les agents IA empruntent tous.",
      en: 'Trillion3D Editor is the video-game editor I have been building since November 2026, in the browser, on my WebGPU engine: levels, terrain, materials, lights, physics, scripts and play mode, all the way to exporting a playable web game. Its 600 or so actions go through a single registry that menus, shortcuts and AI agents all use.',
    },
    shots: [
      { file: 'niveau', caption: { fr: "Un niveau ouvert : acteurs à placer, vue 3D, organiseur de scène, détails et navigateur de contenu", en: 'An open level: actors to place, 3D view, scene outliner, details and content browser' } },
      { file: 'mode-jeu', caption: { fr: "Le mode jeu, sans quitter l'éditeur : l'avatar en troisième personne, la physique en marche", en: 'Play mode without leaving the editor: the third-person avatar, physics running' } },
      { file: 'nouveau-document', caption: { fr: "Tout ce qui se crée : scènes, interfaces, animations, séquences, ciels, matières, particules, scripts", en: 'Everything you can create: scenes, UIs, animations, sequences, skies, materials, particles, scripts' } },
    ],
    body: {
      fr: [
        "Faire un jeu demande d'ordinaire d'installer un éditeur de plusieurs gigaoctets. Trillion3D Editor tient dans un onglet : on ouvre une adresse, on choisit l'un des onze modèles de départ (première ou troisième personne, vue de dessus, voiture, avion, studio photo…) et l'on construit son niveau, jusqu'au mode jeu et à l'export d'un jeu web complet, en archive zip, qui tourne dans tout navigateur WebGPU.",
        "Chaque capacité est une action déclarée une seule fois dans un registre. Le menu, le raccourci clavier, le serveur MCP local et WebMCP passent tous par la même porte : ce qu'un humain fait à la souris, un agent IA le fait par appel d'outil, avec la même validation et la même annulation.",
        "Le fichier de niveau est la seule source de vérité, et une action vaut une étape d'annulation. Les formulaires de l'inspecteur sont générés depuis le schéma que le moteur publie, si bien qu'une propriété ajoutée au moteur apparaît dans l'éditeur sans une ligne d'interface.",
      ],
      en: [
        'Making a game usually means installing an editor of several gigabytes. Trillion3D Editor fits in a tab: open an address, pick one of eleven starting templates (first or third person, top-down, car, plane, photo studio…) and build your level, all the way to play mode and the export of a complete web game, as a zip, that runs in any WebGPU browser.',
        'Every capability is an action declared once in a registry. The menu, the keyboard shortcut, the local MCP server and WebMCP all go through the same door: what a person does with the mouse, an AI agent does with a tool call, with the same validation and the same undo.',
        'The level file is the only source of truth, and one action is one undo step. The inspector forms are generated from the schema the engine publishes, so a property added to the engine shows up in the editor without a line of UI.',
      ],
    },
    code: [
      'openInBrowser({ template: thirdPerson, engine: trillion3d.webgpu }).play().exportGame(\'zip\')',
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
    seoTitle: { fr: "Carte 3D pour React : Google 3D Tiles", en: "React 3D map library on Google 3D Tiles" },
    meta: { fr: "Une bibliothèque React de cartographie 3D : globe photoréaliste Google 3D Tiles jusqu'à la rue, marqueurs regroupés, dessin GeoJSON, symboles MIL-STD.", en: "A React library for 3D maps: a photorealistic Google 3D Tiles globe down to street level, clustered markers, GeoJSON drawing, MIL-STD symbols." },
    name: 'map3D',
    since: { fr: 'depuis juillet 2026', en: 'since July 2026' },
    npm: '@pasquelin/map3d',
    tagline: {
      fr: 'Cartographie 3D temps réel pour React',
      en: 'Real-time 3D mapping for React',
    },
    fn: 'function renderGlobe(tiles: Photorealistic3DTiles): Map3DSurface',
    answer: {
      fr: "map3D est une bibliothèque React de cartographie 3D publiée sur npm par Alban Pasquelin depuis juillet 2026 : globe photoréaliste sur les Google Photorealistic 3D Tiles jusqu'au niveau de la rue, marqueurs DOM regroupés, éditeur de dessin GeoJSON et symbologie MIL-STD-2525D.",
      en: 'map3D is a React 3D mapping library published on npm by Alban Pasquelin since July 2026: a photorealistic globe on Google Photorealistic 3D Tiles down to street level, clustered DOM markers, a GeoJSON drawing editor and MIL-STD-2525D symbology.',
    },
    lead: {
      fr: "map3D est ma bibliothèque de cartographie 3D pour React, publiée sur npm : un globe photoréaliste sur les tuiles 3D de Google, que l'on traverse de l'orbite jusqu'à la rue, avec marqueurs regroupés, éditeur de dessin et symbologie militaire.",
      en: "map3D is my 3D mapping library for React, published on npm: a photorealistic globe on Google's 3D tiles that you travel from orbit down to the street, with clustered markers, a drawing editor and military symbology.",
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
        "On y pose des marqueurs, regroupés automatiquement quand ils se chevauchent, et l'on descend en mode piéton, à hauteur d'yeux, avec gravité et collisions. On dessine dessus comme dans Figma (lignes, polygones, cercles, flèches, mesures, symboles militaires), avec import et export GeoJSON.",
        "Dessous, un moteur Three.js impératif et optimisé. Dessus, une API React déclarative où l'on écrit des composants. Le développeur ne voit jamais le moteur, sauf s'il en a besoin.",
      ],
      en: [
        'A photorealistic globe you can travel from orbit to pavement without a seam. The buildings are the real buildings, textured from Google 3D Tiles.',
        'You place markers on it, clustered automatically when they overlap, and drop into pedestrian mode at eye height, with gravity and collisions. You draw on it the way you would in Figma (lines, polygons, circles, arrows, measurements, military symbols), with GeoJSON import and export.',
        'Underneath, an imperative and heavily optimised Three.js engine. On top, a declarative React API made of components. The developer never sees the engine unless they need it.',
      ],
    },
    code: [
      '<Map3D tiles={googlePhotorealistic3DTiles} mode=\'pedestrian\' />',
      'map.add(<Markers cluster />).add(<DrawingEditor geojson />)',
      'export const surface = declarative(imperativeThreeEngine)',
    ],
    metrics: [
      { value: '~950', label: { fr: 'tests automatisés', en: 'automated tests' } },
      { value: 'MIL-STD-2525D', label: { fr: 'symbologie supportée', en: 'symbology supported' } },
    ],
    stack: ['TypeScript', 'React 19', 'Three.js', 'WebGL', 'Google 3D Tiles', 'Cesium ion', 'GeoJSON'],
    repo: 'https://github.com/pasquelin/map3D',
    demo: 'https://pasquelin.github.io/map3D/',
    license: 'PolyForm Noncommercial 1.0.0',
  },
  {
    slug: 'panels',
    seoTitle: { fr: "Panneaux redimensionnables React, headless", en: "Headless resizable panel layout for React" },
    meta: { fr: "Une bibliothèque React headless pour le châssis d'une app outil : rails d'icônes, zones redimensionnables au clavier, disposition mémorisée. MIT.", en: "A headless React library for the chassis of a tool app: icon rails, keyboard-resizable zones, a layout that survives a reload. MIT, no dependencies." },
    name: 'panels',
    since: { fr: 'depuis septembre 2026', en: 'since September 2026' },
    npm: '@pasquelin/panels',
    tagline: {
      fr: "Le châssis d'une application outil, sans dépendance",
      en: 'The chassis of a tool application, no dependencies',
    },
    fn: 'function mountChassis(layout: WorkbenchLayout): PanelTree',
    answer: {
      fr: "panels est une bibliothèque React headless publiée sur npm par Alban Pasquelin en septembre 2026 : rails d'icônes, zones redimensionnables à la souris ou au clavier autour d'un centre libre, disposition gardée d'une session à l'autre, sans dépendance, sous licence MIT.",
      en: 'panels is a headless React library published on npm by Alban Pasquelin in September 2026: icon rails, zones resizable by pointer or keyboard around a free centre, a layout kept across sessions, no dependencies, MIT licensed.',
    },
    lead: {
      fr: "panels est ma bibliothèque React qui fournit le châssis d'une application outil : des rails d'icônes sur les bords, des zones que l'on redimensionne à la souris ou au clavier autour d'un centre libre, et une disposition qui survit au rechargement. Sans dépendance, sous licence MIT.",
      en: "panels is my React library providing the chassis of a tool application: icon rails on the edges, zones you resize by pointer or keyboard around a free centre, and a layout that survives a reload. No dependencies, MIT licensed.",
    },
    shots: [
      { file: 'chassis', caption: { fr: "Le châssis en direct : rails d'icônes, zones redimensionnables et un centre libre", en: "The live chassis: icon rails, resizable zones and a free centre" } },
      { file: 'theme-brass', caption: { fr: "Le même châssis, palette Brass : gris chauds et accent ambre", en: "The same chassis, Brass palette: warm greys and an amber accent" } },
      { file: 'theme-plum', caption: { fr: "Palette Plum : rayons plus grands, rail plus large, en-tête plus haut", en: "Plum palette: larger radius, wider rail, roomier header" } },
      { file: 'theme-paper', caption: { fr: "Palette Paper : thème clair, sans remplacer un seul composant", en: "Paper palette: a light theme, without replacing a single component" } },
      { file: 'accueil', caption: { fr: "La page du projet : le châssis, sans aucune dépendance", en: "The project page: the chassis, with no dependencies" } },
    ],
    body: {
      fr: [
        "Les applications outil se ressemblent : des barres d'icônes sur les côtés, des panneaux que l'on redimensionne, et au centre l'espace de travail. Cette mécanique est longue à bien faire : le clavier, la mémoire de la disposition, les tailles minimales.",
        "panels la fournit une fois pour toutes, sans imposer d'apparence : la mécanique est fournie, le style reste le vôtre. Pour des onglets que l'on glisse d'un groupe à l'autre, un adaptateur optionnel branche Dockview au centre.",
        "Aucune dépendance à l'exécution, licence MIT, environ 9 kB compressés : le poids est surveillé dès la conception.",
      ],
      en: [
        'Tool applications look alike: icon bars down the sides, panels you resize, and the workspace in the middle. That mechanism takes time to get right: keyboard support, remembering the layout, minimum sizes.',
        'panels supplies it once and for all, without imposing a look: the mechanics come with it, the styling stays yours. For tabs you drag from one group to another, an optional adapter plugs Dockview into the centre.',
        'No runtime dependencies, MIT licence, about 9 kB compressed: weight is watched from the design stage.',
      ],
    },
    code: [
      '<Panels rails={[leftIcons, rightIcons]} center={<Workspace />} persist keyboardResize />',
      'const chassis = headless(Panels) // optional: center={<DockviewAdapter />}',
      'expect(gzipSize).toBeLessThan(10_000); expect(dependencies).toHaveLength(0)',
    ],
    metrics: [
      { value: '~9 kB', label: { fr: 'compressé', en: 'gzipped' } },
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
    seoTitle: { fr: "SDK de montage vidéo React Native et Expo", en: "React Native and Expo video editing SDK" },
    meta: { fr: "Un SDK React Native et Expo, en alpha, pour capturer, monter et exporter photo et vidéo : filtres, textes animés, autocollants, timeline, cœur headless.", en: "An alpha React Native and Expo SDK to capture, edit and export photo and video: filters, animated text, stickers, a timeline and a headless core." },
    name: 'media-studio',
    since: { fr: 'depuis juin 2026', en: 'since June 2026' },
    tagline: {
      fr: 'Capture et montage vidéo pour React Native, en alpha',
      en: 'Video capture and editing for React Native, in alpha',
    },
    fn: 'function captureAndExport(session: CaptureSession): ExportedClip',
    answer: {
      fr: "media-studio est un SDK React Native et Expo de capture, de montage et d'export photo et vidéo, commencé en juin 2026 par Alban Pasquelin et encore en alpha : 21 paquets (caméra, filtres, texte animé, autocollants, transitions, timeline) autour d'un cœur sans interface, testable sous Node.",
      en: 'media-studio is a React Native and Expo SDK for photo and video capture, editing and export, started in June 2026 by Alban Pasquelin and still in alpha: 21 packages (camera, filters, animated text, stickers, transitions, timeline) around a headless core testable in Node.',
    },
    lead: {
      fr: "media-studio est le SDK React Native et Expo que je construis depuis juin 2026 pour la capture, le montage et l'export photo et vidéo : caméra, filtres, textes animés, autocollants, transitions et timeline, autour d'un cœur sans interface. Il est en alpha.",
      en: "media-studio is the React Native and Expo SDK I have been building since June 2026 for photo and video capture, editing and export: camera, filters, animated text, stickers, transitions and a timeline, around a headless core. It is in alpha.",
    },
    body: {
      fr: [
        "Ce qu'attend l'utilisateur d'une application mobile : filmer, couper, ajouter du texte animé, des autocollants, des transitions, puis exporter. Le SDK découpe ce travail en 21 paquets, de la caméra à la timeline, que l'on prend séparément.",
        "Le cœur est sans interface et se teste sous Node, sans téléphone. Une équipe branche son propre design par-dessus au lieu de subir celui du SDK. L'export natif, prévu en tâche de fond, est l'étape en cours.",
      ],
      en: [
        'What a mobile app user expects: shoot, cut, add animated text, stickers, transitions, then export. The SDK splits that work into 21 packages, from camera to timeline, that you take separately.',
        'The core is headless and tested in Node, with no phone. A team plugs their own design on top instead of inheriting the SDK\'s. Native export, planned to run in the background, is the step in progress.',
      ],
    },
    code: [
      'const clip = await camera.capture({ photo: true, video: true }) // 21 packages, take only what you need',
      'timeline.add(filters, animatedText, stickers, transitions) // headless, tested in Node; native export: next step',
    ],
    metrics: [
      { value: '21', label: { fr: 'paquets', en: 'packages' } },
      { value: 'iOS + Android', label: { fr: 'une seule base de code', en: 'one codebase' } },
    ],
    stack: ['React Native', 'Expo', 'Skia', 'TypeScript', 'Turborepo'],
    repo: 'https://github.com/pasquelin/media-studio',
    scene: 'timelineDepth',
  },
  {
    slug: 'enigma-cube',
    seoTitle: { fr: "Enigma Cube : RPG en WebGL, codé en 2013", en: "Enigma Cube: a WebGL puzzle RPG from 2013" },
    meta: { fr: "Un jeu de rôle et d'énigmes en WebGL, codé en 2013 avec son propre moteur Three.js : PNJ, quêtes, combats, nage, et un éditeur de cartes 3D.", en: "A WebGL puzzle role-playing game built in 2013 on its own Three.js engine: NPCs, quests, combat, swimming, and a 3D map editor in its back office." },
    name: 'Enigma Cube',
    tagline: {
      fr: 'Un RPG-puzzle en WebGL dès 2013, moteur compris',
      en: 'A WebGL puzzle RPG back in 2013, engine included',
    },
    fn: 'function runEngine(world: VoxelWorld): Frame',
    answer: {
      fr: "Enigma Cube est un jeu de rôle et d'énigmes en WebGL développé par Alban Pasquelin jusqu'en mai 2013, avec son propre moteur Three.js (héros, PNJ, collisions, combats, quêtes, cycle jour-nuit) et un back-office PHP doté d'un éditeur de cartes 3D ; le code est publié sous licence MIT.",
      en: 'Enigma Cube is a WebGL puzzle role-playing game Alban Pasquelin developed until May 2013, on his own Three.js engine (hero, NPCs, collisions, combat, quests, day-night cycle) with a PHP back office holding a 3D map editor; the code is published under the MIT licence.',
    },
    lead: {
      fr: "Enigma Cube est un jeu de rôle et d'énigmes en WebGL que j'ai développé jusqu'en mai 2013, avec mon propre moteur Three.js : héros, personnages non joueurs, combats, quêtes, nage, cycle jour-nuit, et un back-office où un éditeur de cartes 3D construit les niveaux à la souris.",
      en: "Enigma Cube is a WebGL puzzle role-playing game I developed until May 2013, on my own Three.js engine: hero, non-player characters, combat, quests, swimming, a day-night cycle, and a back office where a 3D map editor builds levels with the mouse.",
    },
    shots: [
      { file: 'donjon', caption: { fr: "En jeu, en 2013 : un donjon de cubes rendu en WebGL", en: "In game, in 2013: a dungeon of cubes rendered in WebGL" } },
    ],
    body: {
      fr: [
        "Un monde fait de cubes, où l'on résout des énigmes, parle aux habitants et affronte quelques animaux hostiles. En 2013, WebGL était tout neuf : le moteur, l'éditeur de cartes 3D, les modules de jeu (dialogues, quêtes, pièges) et les 42 objets 3D ont été construits pour l'occasion.",
        "Faire un jeu apprend ce qu'aucune application métier n'enseigne : tenir la cadence d'affichage, libérer la mémoire de la géométrie, et concevoir un outil que l'on utilise soi-même tous les jours.",
      ],
      en: [
        'A world made of cubes where you solve puzzles, talk to the inhabitants and face a few hostile animals. In 2013 WebGL was brand new: the engine, the 3D map editor, the gameplay modules (dialogue, quests, traps) and the 42 3D objects were all built for it.',
        'Making a game teaches what no business application ever will: holding the frame rate, freeing geometry memory, and designing a tool you use yourself every day.',
      ],
    },
    code: [
      'const world = voxelEngine.generate({ objects: 42, npcs, quests, traps })',
      'engine.tick(render); scene.remove(mesh); mesh.geometry.dispose()',
    ],
    metrics: [
      { value: '42', label: { fr: 'objets 3D', en: '3D objects' } },
      { value: '2013', label: { fr: 'dernière version, r12', en: 'last release, r12' } },
    ],
    stack: ['Three.js', 'WebGL', 'JavaScript', 'PHP', 'Kohana', 'MySQL', 'Voxel'],
    repo: 'https://github.com/pasquelin/enigma-cube',
    scene: 'codeCube',
  },
  {
    slug: 'map3d-plugins',
    seoTitle: { fr: "Plugins map3D : BD TOPO IGN et webcams", en: "map3D plugins: IGN BD TOPO and webcams" },
    meta: { fr: "Des plugins npm pour map3D : bâtiments 3D enrichis au clic par la BD TOPO de l'IGN (Géoplateforme) et webcams publiques Windy autour de la vue.", en: "npm plugins for map3D: 3D buildings enriched on click with IGN BD TOPO data (Géoplateforme) and public Windy webcams around the current view." },
    name: 'map3D plugins',
    tagline: {
      fr: "Des données IGN et des webcams sur la carte 3D",
      en: 'IGN data and live webcams on the 3D map',
    },
    fn: 'function registerPlugins(map: Map3D): GeographicSources',
    answer: {
      fr: "Les plugins map3D d'Alban Pasquelin sont un monorepo pnpm publié sur npm sous licence MIT : un plugin enrichit au clic les bâtiments 3D avec la BD TOPO de l'IGN via la Géoplateforme, un autre affiche les webcams publiques Windy autour de la vue.",
      en: 'Alban Pasquelin\'s map3D plugins are a pnpm monorepo published on npm under the MIT licence: one plugin enriches 3D buildings on click with IGN BD TOPO data from the Géoplateforme, another shows public Windy webcams around the view.',
    },
    lead: {
      fr: "Mes plugins map3D ajoutent des données à la carte sans toucher à la bibliothèque : un clic sur un bâtiment affiche ses attributs BD TOPO de l'IGN, et les webcams publiques de Windy apparaissent autour de la vue. Un plugin, un paquet npm.",
      en: "My map3D plugins add data to the map without touching the library: a click on a building shows its IGN BD TOPO attributes, and public Windy webcams appear around the view. One plugin, one npm package.",
    },
    body: {
      fr: [
        "Un plugin, un paquet. On installe la donnée dont on a besoin (les attributs des bâtiments français de la BD TOPO, ou les webcams publiques du monde entier), et rien d'autre. Chaque paquet est publié avec une provenance signée.",
        "C'est la preuve qu'une bibliothèque est bien découpée : si l'on peut lui ajouter des capacités depuis l'extérieur sans la modifier, les frontières étaient justes.",
      ],
      en: [
        'One plugin, one package. You install the data you need (attributes of French buildings from BD TOPO, or public webcams worldwide), and nothing else. Each package is published with signed provenance.',
        'This is the proof a library is well split: if capabilities can be added from the outside without touching it, the boundaries were drawn correctly.',
      ],
    },
    code: [
      'import geopf from \'@pasquelin/map3d-plugin-geopf\'',
      'map.use(geopf, windy)',
    ],
    metrics: [
      { value: '2', label: { fr: 'plugins publiés sur npm', en: 'plugins on npm' } },
    ],
    stack: ['TypeScript', 'React 19', 'Three.js', 'pnpm', 'IGN', 'WFS'],
    repo: 'https://github.com/pasquelin/plugingsMap3D',
  },
  {
    slug: 'local-llm-finetuning',
    seoTitle: { fr: "Fine-tuning LoRA d'un modèle Qwen sur Mac", en: "LoRA fine-tuning of a Qwen model on a Mac" },
    meta: { fr: "Préparer et évaluer un assistant local qui pilote AI Desktop Studio : 5 165 cas conçus en 15 langues, tests en VM macOS jetables, LoRA MLX sur Qwen.", en: "Preparing and evaluating a local assistant that drives AI Desktop Studio: 5,165 designed cases in 15 languages, disposable macOS VMs, MLX LoRA on Qwen." },
    name: 'LLM fine-tuning',
    tagline: {
      fr: 'Préparer et évaluer un assistant qui tourne hors ligne',
      en: 'Preparing and evaluating an assistant that runs offline',
    },
    fn: 'function specialiseModel(base: Qwen): LocalAssistant',
    answer: {
      fr: "Alban Pasquelin développe depuis septembre 2026 le banc de préparation et d'évaluation d'un assistant local pour AI Desktop Studio : 5 165 cas conçus en 15 langues sur 310 actions, essais en machines virtuelles macOS jetables (Tart) et entraînement LoRA avec MLX sur Apple Silicon.",
      en: 'Since September 2026 Alban Pasquelin has been building the preparation and evaluation bench for a local assistant for AI Desktop Studio: 5,165 designed cases in 15 languages over 310 actions, runs in disposable macOS virtual machines (Tart) and LoRA training with MLX on Apple Silicon.',
    },
    lead: {
      fr: "Je construis le banc qui prépare et évalue un petit modèle Qwen chargé de piloter AI Desktop Studio sans connexion : 5 165 cas conçus sur ses 310 actions, des essais dans des machines virtuelles macOS jetables, et un entraînement LoRA avec MLX sur Apple Silicon.",
      en: "I am building the bench that prepares and evaluates a small Qwen model meant to drive AI Desktop Studio offline: 5,165 designed cases over its 310 actions, runs inside disposable macOS virtual machines, and LoRA training with MLX on Apple Silicon.",
    },
    shots: [
      { file: 'vm-en-direct', caption: { fr: "Le bureau de la VM jetable à gauche, étapes et journaux en direct à droite", en: "The disposable VM's desktop on the left, live steps and logs on the right" } },
      { file: 'vue-d-ensemble', caption: { fr: "La vue d'ensemble : 5 165 cas conçus, 63 parcours, couverture par langue", en: "The overview: 5,165 designed cases, 63 journeys, coverage per language" } },
      { file: 'scenarios', caption: { fr: "Le catalogue des scénarios et son éditeur, parcours par parcours", en: "The scenario catalogue and its editor, journey by journey" } },
      { file: 'campagne-qa', caption: { fr: "Une campagne de QA guidée : choix du modèle local et des scénarios", en: "A guided QA campaign: choosing the local model and the scenarios" } },
    ],
    body: {
      fr: [
        "Un modèle généraliste ne sait pas piloter une application précise. L'objectif est un petit modèle Qwen, assez léger pour tourner sur la machine, qui transforme une demande en langage courant en l'une des 310 actions d'AI Desktop Studio, dans quinze langues.",
        "Avant d'entraîner, il faut savoir mesurer. Le banc rejoue des parcours complets dans une machine virtuelle macOS jetable, capture chaque étape, et fixe les seuils à atteindre : au moins 90 % de réussite, aucune famille d'actions sous 80 %, et un entraînement gardé seulement s'il gagne dix points. Sans cette mesure, le fine-tuning relève de la superstition.",
      ],
      en: [
        'A general model cannot drive a specific application. The goal is a small Qwen model, light enough to run on the machine, that turns a plain-language request into one of AI Desktop Studio\'s 310 actions, in fifteen languages.',
        'Before training, you need to be able to measure. The bench replays complete journeys inside a disposable macOS virtual machine, captures each step, and sets the bar: at least 90% success, no action family under 80%, and a training run kept only if it gains ten points. Without that measurement, fine-tuning is superstition.',
      ],
    },
    code: [
      'const target = qwen.lora({ via: mlx, actions: 310, languages: 15 }) // the goal, not yet measured',
      'if (score < 0.9 || minFamilyScore < 0.8 || gain < 10) reject(candidate)',
    ],
    metrics: [
      { value: '5 165', label: { fr: 'cas conçus', en: 'designed cases' } },
      { value: '15', label: { fr: 'langues visées', en: 'target languages' } },
    ],
    stack: ['Qwen', 'MLX', 'LoRA', 'Apple Silicon', 'Tart', 'Node.js', 'TypeScript', 'Vitest'],
    repo: 'https://github.com/pasquelin/ai-desktop-studio-finetuning',
  },
]

export const projectBySlug = (slug: string): Project | undefined =>
  PROJECTS.find((p) => p.slug === slug)
