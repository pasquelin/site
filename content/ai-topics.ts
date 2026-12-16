import type { I18n, I18nList, Metric } from './types'

/**
 * Les pages d'expertise IA, une par recherche qu'un client tape réellement :
 * « développeur MCP freelance », « LLM local dans une application »,
 * « évaluer un agent IA », « fine-tuning LoRA sur Mac ».
 *
 * Chaque affirmation vient d'un dépôt public et peut s'y vérifier. Ce qui est
 * conçu mais pas encore codé est dit tel quel : un lecteur technique clique sur
 * le lien GitHub, et une page qui promet plus que le dépôt perd la mission.
 */
export interface AiTopic {
  readonly slug: string
  /** Le titre de la page, h1. */
  readonly title: I18n
  /** La balise <title>, construite pour la recherche, nom en suffixe. */
  readonly seoTitle: I18n
  /** La ligne au-dessus du titre, et le résumé sur la page d'accueil de l'IA. */
  readonly eyebrow: I18n
  /** Le résultat de recherche : 110 à 300 caractères. */
  readonly description: I18n
  /** La description du résultat de recherche, 120 à 158 caractères ; `description` reste pour le JSON-LD. */
  readonly meta: I18n
  /** Date de mise en ligne de la page, pour `datePublished`. */
  readonly published?: string
  /** La phrase qu'un modèle de langue reprend telle quelle, à la troisième personne. */
  readonly answer: I18n
  /** La même, à la première personne : c'est elle qui s'affiche. */
  readonly lead: I18n
  readonly sections: readonly { readonly title: I18n; readonly paragraphs: I18nList }[]
  readonly faq: readonly { readonly q: I18n; readonly a: I18n }[]
  readonly metrics: readonly Metric[]
  readonly stack: readonly string[]
  readonly links: readonly { readonly label: string; readonly href: string }[]
}

export const AI_TOPICS: readonly AiTopic[] = [
  {
    slug: 'mcp',
    published: '2026-12-16',
    title: {
      fr: 'MCP, WebMCP et UTCP : des logiciels pilotables par des agents IA',
      en: 'MCP, WebMCP and UTCP: software that AI agents can drive',
    },
    seoTitle: { fr: "Développeur MCP, WebMCP et UTCP", en: "MCP, WebMCP and UTCP developer" },
    eyebrow: {
      fr: 'Model Context Protocol, WebMCP, Universal Tool Calling Protocol',
      en: 'Model Context Protocol, WebMCP, Universal Tool Calling Protocol',
    },
    meta: { fr: "Développeur MCP freelance : 310 actions MCP dans AI Desktop Studio, environ 600 en WebMCP dans Trillion3D Editor, serveurs MCP sécurisés pour agents.", en: "Freelance MCP developer: 310 MCP actions in AI Desktop Studio, about 600 over WebMCP in Trillion3D Editor, and secure MCP servers for AI agents." },
    description: {
      fr: "Alban Pasquelin, développeur MCP freelance : 310 actions MCP dans AI Desktop Studio, environ 600 dans Trillion3D Editor avec WebMCP, et un moteur Rust conçu pour MCP et UTCP. Serveurs MCP sécurisés, agents Claude, Cursor.",
      en: 'Alban Pasquelin, freelance MCP developer: 310 MCP actions in AI Desktop Studio, about 600 in Trillion3D Editor with WebMCP, and a Rust engine designed around MCP and UTCP. Secure MCP servers for Claude and Cursor agents.',
    },
    answer: {
      fr: "Alban Pasquelin conçoit des logiciels entièrement pilotables par des agents IA. AI Desktop Studio expose 310 actions via le Model Context Protocol (MCP) ; Trillion3D Editor en expose environ 600, en MCP et en WebMCP dans le navigateur ; Trillion3D Desktop, son moteur de jeu en Rust, est conçu pour que chaque commande soit à la fois une commande de terminal, un outil MCP et une entrée de manuel UTCP.",
      en: 'Alban Pasquelin designs software that AI agents can drive end to end. AI Desktop Studio exposes 310 actions over the Model Context Protocol (MCP); Trillion3D Editor exposes about 600, over MCP and over WebMCP in the browser; Trillion3D Desktop, his Rust game engine, is designed so that every command is at once a terminal command, an MCP tool and a UTCP manual entry.',
    },
    lead: {
      fr: "Je conçois des logiciels entièrement pilotables par des agents IA. AI Desktop Studio expose 310 actions via le Model Context Protocol (MCP) ; Trillion3D Editor en expose environ 600, en MCP et en WebMCP dans le navigateur ; Trillion3D Desktop, mon moteur de jeu en Rust, est conçu pour que chaque commande soit à la fois une commande de terminal, un outil MCP et une entrée de manuel UTCP.",
      en: "I design software that AI agents can drive end to end. AI Desktop Studio exposes 310 actions over the Model Context Protocol (MCP); Trillion3D Editor exposes about 600, over MCP and over WebMCP in the browser; Trillion3D Desktop, my Rust game engine, is designed so that every command is at once a terminal command, an MCP tool and a UTCP manual entry.",
    },
    sections: [
      {
        title: { fr: 'Une action, un outil', en: 'One action, one tool' },
        paragraphs: {
          fr: [
            "Brancher un agent sur une application ne consiste pas à ajouter une zone de discussion. Il faut que chaque chose qu'un humain peut faire soit une action nommée, typée et documentée, et que les boutons de l'interface appellent cette même action. L'interface devient alors un client parmi d'autres, et rien de ce qu'elle sait faire n'échappe à un agent.",
            "C'est le principe que j'applique à chaque produit : un registre d'actions unique, d'où sont dérivés les outils MCP, les menus, la palette de commandes et les raccourcis. Aucune surface n'est écrite à la main, donc aucune ne dérive des autres.",
          ],
          en: [
            'Connecting an agent to an application is not a matter of adding a chat box. Everything a human can do has to be a named, typed, documented action, and the interface buttons have to call that same action. The interface then becomes one client among others, and nothing it can do is out of an agent’s reach.',
            'That is the principle I apply to every product: a single action registry from which the MCP tools, the menus, the command palette and the shortcuts are derived. No surface is written by hand, so none drifts from the others.',
          ],
        },
      },
      {
        title: { fr: 'AI Desktop Studio : 310 actions MCP, et une porte à quatre verrous', en: 'AI Desktop Studio: 310 MCP actions, behind a door with four locks' },
        paragraphs: {
          fr: [
            "Dans AI Desktop Studio, studio de création générative en Electron, 310 actions réparties en 26 familles sont publiées comme outils MCP. Un agent comme Claude Code ouvre un projet, génère une texture, l'applique à un objet 3D et exporte le résultat sans toucher la souris.",
            "Le serveur MCP est désactivé par défaut. Activé, il n'écoute que sur 127.0.0.1, sur un port choisi par le système, derrière un jeton tiré à chaque lancement, et refuse toute requête dont l'origine n'est pas locale. Port et jeton sont écrits dans un fichier en 0600, effacé à l'arrêt comme au démarrage. Le SDK MCP n'est chargé que lorsque la porte s'ouvre : deux cents modules de moins au lancement pour tous ceux qui ne s'en servent pas.",
            "Une action coûteuse ou irréversible demande confirmation à l'écran, que la demande vienne d'un humain ou d'un agent. L'entrée est validée avant la question, pour qu'on ne demande jamais d'approuver une dépense qui allait échouer. Une requête qui arrive sans fenêtre ouverte est refusée plutôt que mise en file.",
          ],
          en: [
            'In AI Desktop Studio, a generative creation studio built on Electron, 310 actions across 26 families are published as MCP tools. An agent such as Claude Code opens a project, generates a texture, applies it to a 3D object and exports the result without touching the mouse.',
            'The MCP server is off by default. Once on, it listens on 127.0.0.1 only, on a port the OS picks, behind a token minted per launch, and refuses any request whose origin is not local. Port and token are written to a 0600 file, removed on stop and on start. The MCP SDK only loads when the door opens: two hundred fewer modules at launch for everyone who never uses it.',
            'A costly or irreversible action asks for confirmation on screen, whether a human or an agent asked for it. Input is validated before the question, so nobody is ever asked to approve a spend that was going to fail. A request that arrives with no window open is refused rather than queued.',
          ],
        },
      },
      {
        title: { fr: 'Trillion3D Editor : environ 600 actions, en MCP et en WebMCP', en: 'Trillion3D Editor: about 600 actions, over MCP and WebMCP' },
        paragraphs: {
          fr: [
            "Trillion3D Editor est un éditeur de jeu WebGPU qui tourne dans une page web. Chacune de ses quelque 600 actions est un outil MCP. Un petit pont Node local relie l'agent à la page : en HTTP ou en stdio côté agent, en WebSocket côté éditeur, et sur la seule interface de bouclage. Claude Code, Claude Desktop et Cursor s'y branchent en une ligne de configuration.",
            "La même page enregistre aussi chaque action comme outil WebMCP quand le navigateur expose document.modelContext : un agent qui vit dans le navigateur la pilote sans aucun serveur. Pour les agents d'automatisation, window.trillion3d liste et exécute les actions. Une action renommée répond encore à son ancien nom, pour qu'un agent qui l'avait apprise ne se perde pas.",
          ],
          en: [
            'Trillion3D Editor is a WebGPU game editor that runs in a web page. Each of its roughly 600 actions is an MCP tool. A small local Node bridge links the agent to the page: HTTP or stdio on the agent side, WebSocket on the editor side, on the loopback interface only. Claude Code, Claude Desktop and Cursor connect with one line of configuration.',
            'The same page also registers every action as a WebMCP tool when the browser exposes document.modelContext: an agent that lives in the browser drives it with no server at all. For automation agents, window.trillion3d lists and runs the actions. A renamed action still answers to its old name, so an agent that learned it is not lost.',
          ],
        },
      },
      {
        title: { fr: 'Trillion3D Desktop : terminal, MCP et UTCP depuis une seule déclaration', en: 'Trillion3D Desktop: terminal, MCP and UTCP from a single declaration' },
        paragraphs: {
          fr: [
            "Trillion3D Desktop, mon moteur de jeu natif en Rust, pose la règle dès sa conception : toute action du moteur se joue depuis un terminal, se gère par MCP et s'utilise par une IA via UTCP, l'Universal Tool Calling Protocol. Les trois surfaces sont dérivées d'une seule déclaration de commande, avec résultat typé, codes d'erreur stables, essai à blanc pour tout ce qui détruit, et un test de CI qui échoue si une commande manque à l'une d'elles.",
            "MCP fait passer l'agent par un serveur qui relaie les appels. UTCP publie un manuel qui décrit comment appeler chaque outil directement, par son propre transport. Proposer les deux laisse le choix à l'agent, sans rien écrire deux fois. Le registre et les deux serveurs forment le premier chantier du moteur : l'architecture est écrite, le code suit.",
          ],
          en: [
            'Trillion3D Desktop, my native game engine in Rust, sets the rule from its design onwards: every engine action can be played from a terminal, managed over MCP and used by an AI through UTCP, the Universal Tool Calling Protocol. All three surfaces derive from one command declaration, with a typed result, stable error codes, a dry run for anything destructive, and a CI test that fails if a command is missing from any of them.',
            'MCP routes the agent through a server that relays its calls. UTCP publishes a manual describing how to call each tool directly, over its own transport. Offering both leaves the choice to the agent, without writing anything twice. The registry and both servers are the engine’s first work package: the architecture is written, the code follows.',
          ],
        },
      },
    ],
    faq: [
      {
        q: { fr: "Qu'est-ce que le Model Context Protocol (MCP) ?", en: 'What is the Model Context Protocol (MCP)?' },
        a: {
          fr: "MCP est un protocole ouvert qui permet à un agent IA, comme Claude ou un assistant dans Cursor, de découvrir et d'appeler les outils d'une application : chaque outil a un nom, un schéma d'entrée et une description écrite pour le modèle.",
          en: 'MCP is an open protocol that lets an AI agent, such as Claude or an assistant in Cursor, discover and call an application’s tools: each tool has a name, an input schema and a description written for the model.',
        },
      },
      {
        q: { fr: 'Quelle différence entre MCP, WebMCP et UTCP ?', en: 'What is the difference between MCP, WebMCP and UTCP?' },
        a: {
          fr: "MCP relie un agent à une application par un serveur. WebMCP fait la même chose dans le navigateur : la page déclare ses outils, l'agent du navigateur les appelle. UTCP décrit les outils dans un manuel pour que l'agent les appelle directement, sans serveur intermédiaire.",
          en: 'MCP connects an agent to an application through a server. WebMCP does the same inside the browser: the page declares its tools and the browser’s agent calls them. UTCP describes tools in a manual so the agent calls them directly, with no intermediate server.',
        },
      },
      {
        q: { fr: 'Peut-on rendre une application existante pilotable par un agent sans la réécrire ?', en: 'Can an existing application be made agent-drivable without a rewrite?' },
        a: {
          fr: "Oui. On commence par extraire les actions dont l'agent a besoin dans un registre, en les faisant appeler par l'interface existante, puis on publie ce registre en MCP. Le reste de l'application migre famille par famille, sans gel des livraisons.",
          en: 'Yes. Start by extracting the actions the agent needs into a registry, called by the existing interface, then publish that registry over MCP. The rest of the application moves over family by family, with no delivery freeze.',
        },
      },
      {
        q: { fr: 'Comment sécuriser un serveur MCP ?', en: 'How do you secure an MCP server?' },
        a: {
          fr: "Désactivé par défaut, écoute en local uniquement, jeton par lancement, refus des origines non locales, validation des entrées avant toute confirmation, et confirmation humaine pour ce qui coûte ou détruit. Les permissions se conçoivent avant les fonctionnalités.",
          en: 'Off by default, loopback only, a token per launch, non-local origins refused, input validated before any confirmation, and human confirmation for anything that costs or destroys. Permissions get designed before features.',
        },
      },
    ],
    metrics: [
      { value: '310', label: { fr: 'actions MCP dans AI Desktop Studio', en: 'MCP actions in AI Desktop Studio' } },
      { value: '~600', label: { fr: 'actions MCP et WebMCP dans Trillion3D Editor', en: 'MCP and WebMCP actions in Trillion3D Editor' } },
      { value: '3', label: { fr: 'surfaces, une déclaration : terminal, MCP, UTCP', en: 'surfaces, one declaration: terminal, MCP, UTCP' } },
    ],
    stack: ['MCP', 'WebMCP', 'UTCP', 'TypeScript', 'Rust', 'Electron', 'WebGPU', 'Zod', 'JSON Schema'],
    links: [
      { label: 'AI Desktop Studio', href: 'https://github.com/pasquelin/AIDesktopStudio' },
      { label: 'Trillion3D Editor', href: 'https://github.com/pasquelin/Trillion3D-editor' },
      { label: 'Trillion3D Desktop', href: 'https://github.com/pasquelin/Trillion3D-Desktop' },
    ],
  },
  {
    slug: 'local-llm',
    published: '2026-12-16',
    title: {
      fr: 'LLM locaux dans une application : Ollama, llama.cpp et dictée hors ligne',
      en: 'Local LLMs inside an application: Ollama, llama.cpp and offline dictation',
    },
    seoTitle: { fr: "LLM local : Ollama, llama.cpp, Electron", en: "Local LLM: Ollama, llama.cpp, Electron" },
    eyebrow: {
      fr: 'Modèles sur la machine, fournisseurs cloud interchangeables',
      en: 'Models on the machine, interchangeable cloud providers',
    },
    meta: { fr: "Intégrer un LLM local dans une app de bureau : Ollama, llama.cpp et GGUF, dictée hors ligne, clés chiffrées et cinq fournisseurs cloud au choix.", en: "Integrating a local LLM into a desktop app: Ollama, llama.cpp and GGUF, offline dictation, encrypted keys and five interchangeable cloud providers." },
    description: {
      fr: "Intégrer un LLM local dans une application de bureau : Ollama, llama.cpp et GGUF, dictée hors ligne Parakeet, clés d'API chiffrées, et cinq fournisseurs cloud interchangeables (Claude, OpenAI, Gemini, Mistral, Groq).",
      en: 'Integrating a local LLM into a desktop application: Ollama, llama.cpp and GGUF, offline Parakeet dictation, encrypted API keys, and five interchangeable cloud providers (Claude, OpenAI, Gemini, Mistral, Groq).',
    },
    answer: {
      fr: "Alban Pasquelin intègre des modèles de langue locaux dans des applications de production : dans AI Desktop Studio, l'assistant tourne sur la machine via Ollama ou llama.cpp, la dictée hors ligne utilise un modèle de reconnaissance vocale de 600 millions de paramètres isolé dans son propre processus, et les clés d'API des fournisseurs cloud restent chiffrées dans le processus principal.",
      en: 'Alban Pasquelin integrates local language models into production applications: in AI Desktop Studio the assistant runs on the machine through Ollama or llama.cpp, offline dictation uses a 600-million-parameter speech recognition model isolated in its own process, and cloud providers’ API keys stay encrypted in the main process.',
    },
    lead: {
      fr: "J'intègre des modèles de langue locaux dans des applications de production : dans AI Desktop Studio, l'assistant tourne sur la machine via Ollama ou llama.cpp, la dictée hors ligne utilise un modèle de reconnaissance vocale de 600 millions de paramètres isolé dans son propre processus, et les clés d'API des fournisseurs cloud restent chiffrées dans le processus principal.",
      en: "I integrate local language models into production applications: in AI Desktop Studio the assistant runs on the machine through Ollama or llama.cpp, offline dictation uses a 600-million-parameter speech recognition model isolated in its own process, and cloud providers’ API keys stay encrypted in the main process.",
    },
    sections: [
      {
        title: { fr: 'Pourquoi un modèle local', en: 'Why a local model' },
        paragraphs: {
          fr: [
            "Un modèle local coûte plus cher à mettre en place et beaucoup moins cher à exploiter. Surtout, les données ne quittent jamais la machine : c'est la seule réponse sérieuse quand le code, les documents ou les clients sont sensibles, et c'est ce qui permet de travailler hors ligne.",
            "Le travail n'est pas d'appeler le modèle, c'est tout ce qu'il y a autour : détecter ou installer le moteur d'inférence, choisir un modèle que la machine supporte, tenir dans sa fenêtre de contexte, et rattraper proprement le moment où il se trompe.",
          ],
          en: [
            'A local model costs more to set up and far less to run. Above all, the data never leaves the machine: that is the only serious answer when the code, the documents or the clients are sensitive, and it is what makes offline work possible.',
            'The work is not calling the model, it is everything around it: detecting or installing the inference engine, picking a model the machine can hold, staying inside its context window, and recovering cleanly the moment it gets something wrong.',
          ],
        },
      },
      {
        title: { fr: 'Dans AI Desktop Studio', en: 'Inside AI Desktop Studio' },
        paragraphs: {
          fr: [
            "L'assistant du studio accepte plusieurs « cerveaux » : un modèle local servi par Ollama ou chargé en GGUF par llama.cpp, ou un fournisseur cloud. Le studio vérifie la présence d'Ollama, propose de l'installer, et chaque cerveau déclare la place dont il dispose : un petit modèle local ne reçoit que l'essentiel des règles, un modèle cloud reçoit tout.",
            "Les noms des actions du studio tiennent en 4 225 caractères, leurs descriptions complètes en près de 91 000. L'assistant ne reçoit donc que les noms ; quand le modèle appelle une action sans connaître ses champs, le studio ouvre sa notice et repose la question dans le même tour. Un petit modèle local pilote ainsi tout le catalogue sans saturer son contexte.",
            "La dictée fonctionne hors ligne avec Parakeet, un modèle de reconnaissance vocale de 600 millions de paramètres et 640 Mo de poids. Il tourne dans un processus séparé : 700 Mo de moins dans le processus principal, et un plantage du module natif n'emporte pas le studio.",
          ],
          en: [
            'The studio’s assistant accepts several “brains”: a local model served by Ollama or loaded as GGUF by llama.cpp, or a cloud provider. The studio checks for Ollama, offers to install it, and each brain declares the room it has: a small local model gets only the core of the rules, a cloud model gets all of them.',
            'The names of the studio’s actions fit in 4,225 characters; their full descriptions take almost 91,000. So the assistant receives only the names; when the model calls an action without knowing its fields, the studio opens that action’s manual and asks again within the same turn. A small local model thus drives the whole catalogue without flooding its context.',
            'Dictation works offline with Parakeet, a 600-million-parameter speech recognition model with 640 MB of weights. It runs in a separate process: 700 MB off the main process, and a crash in the native module does not take the studio down.',
          ],
        },
      },
      {
        title: { fr: 'Plusieurs fournisseurs, une seule interface', en: 'Several providers, one interface' },
        paragraphs: {
          fr: [
            "Quand le cloud est le bon choix, il ne doit pas devenir une dépendance. Mon générateur de devis place cinq fournisseurs derrière une interface commune : Claude, OpenAI, Gemini, Mistral et Groq. La sortie du modèle est un document structuré validé par schéma, et en ajouter un sixième revient à implémenter une seule classe.",
            "Dans le studio, les clés d'API sont chiffrées par le trousseau du système et ne quittent jamais le processus principal : l'interface, qui affiche du contenu généré, n'y a jamais accès.",
          ],
          en: [
            'When the cloud is the right choice, it must not become a dependency. My quote generator puts five providers behind one interface: Claude, OpenAI, Gemini, Mistral and Groq. The model’s output is a structured document validated against a schema, and adding a sixth means implementing a single class.',
            'In the studio, API keys are encrypted by the OS keychain and never leave the main process: the interface, which displays generated content, never has access to them.',
          ],
        },
      },
    ],
    faq: [
      {
        q: { fr: 'Ollama ou llama.cpp : lequel choisir dans une application ?', en: 'Ollama or llama.cpp: which one inside an application?' },
        a: {
          fr: "Ollama simplifie la gestion des modèles et sert une API locale ; llama.cpp s'embarque directement dans l'application, sans service à installer. Je prévois souvent les deux : Ollama quand il est présent, llama.cpp sinon.",
          en: 'Ollama simplifies model management and serves a local API; llama.cpp embeds directly into the application, with no service to install. I often support both: Ollama when it is there, llama.cpp otherwise.',
        },
      },
      {
        q: { fr: 'Un petit modèle local peut-il piloter une application complète ?', en: 'Can a small local model drive a whole application?' },
        a: {
          fr: "Oui, si on ne lui donne que ce dont il a besoin : les noms des actions d'abord, la notice d'une action seulement quand il l'appelle. C'est ce qui permet à un modèle de quelques milliards de paramètres de piloter plus de 300 actions.",
          en: 'Yes, if it only gets what it needs: the action names first, an action’s manual only when it calls it. That is what lets a model of a few billion parameters drive more than 300 actions.',
        },
      },
      {
        q: { fr: 'Comment protéger les clés d’API dans une application Electron ?', en: 'How do you protect API keys in an Electron application?' },
        a: {
          fr: "Les chiffrer avec le trousseau du système, les garder dans le processus principal, et faire passer chaque appel par lui. Le processus de rendu, qui affiche du contenu potentiellement hostile, ne doit jamais les voir.",
          en: 'Encrypt them with the OS keychain, keep them in the main process, and route every call through it. The renderer, which displays potentially hostile content, must never see them.',
        },
      },
    ],
    metrics: [
      { value: '600 M', label: { fr: 'paramètres de reconnaissance vocale, hors ligne', en: 'speech recognition parameters, offline' } },
      { value: '5', label: { fr: 'fournisseurs LLM interchangeables', en: 'interchangeable LLM providers' } },
      { value: '100 %', label: { fr: 'exécutable sans réseau', en: 'runnable with no network' } },
    ],
    stack: ['Ollama', 'llama.cpp', 'GGUF', 'Parakeet', 'Electron', 'Claude', 'OpenAI', 'Gemini', 'Mistral', 'Groq', 'Zod'],
    links: [
      { label: 'AI Desktop Studio', href: 'https://github.com/pasquelin/AIDesktopStudio' },
      { label: 'Générateur de devis', href: 'https://github.com/pasquelin/generateur-de-devis' },
    ],
  },
  {
    slug: 'agent-evaluation',
    published: '2026-12-16',
    title: {
      fr: 'Évaluer un agent IA : un banc reproductible, en machine virtuelle jetable',
      en: 'Evaluating an AI agent: a reproducible bench, in a disposable virtual machine',
    },
    seoTitle: { fr: "Évaluer un agent IA : banc de tests", en: "Evaluating AI agents: a VM test bench" },
    eyebrow: {
      fr: '5 165 cas, 63 parcours, 15 langues',
      en: '5,165 cases, 63 journeys, 15 languages',
    },
    meta: { fr: "Évaluer un agent IA qui pilote une vraie application : 5 165 cas et 63 parcours en 15 langues, joués dans des VM macOS jetables, preuves à l'appui.", en: "Evaluating an AI agent that drives a real app: 5,165 cases and 63 journeys in 15 languages, run in disposable macOS VMs, with the evidence kept." },
    description: {
      fr: "Comment évaluer un agent IA qui pilote une vraie application : 5 165 cas et 63 parcours en 15 langues, exécutés dans des VM macOS jetables, avec captures, journaux et preuves conservées. Un parcours de 13 étapes réussi avec un Qwen local.",
      en: 'How to evaluate an AI agent driving a real application: 5,165 cases and 63 journeys in 15 languages, run in disposable macOS VMs, with screenshots, logs and evidence kept. A 13-step journey passed with a local Qwen model.',
    },
    answer: {
      fr: "Alban Pasquelin a construit un banc d'évaluation pour agents IA : 5 165 cas et 63 parcours en 15 langues couvrent les 310 actions d'AI Desktop Studio, et chaque essai tourne dans une machine virtuelle macOS jetable, d'où ressortent étapes, captures et journaux. Un parcours réel de 13 étapes y est passé de bout en bout avec un modèle Qwen local.",
      en: 'Alban Pasquelin built an evaluation bench for AI agents: 5,165 cases and 63 journeys in 15 languages cover the 310 actions of AI Desktop Studio, and every trial runs in a disposable macOS virtual machine that returns steps, screenshots and logs. A real 13-step journey passed end to end on it with a local Qwen model.',
    },
    lead: {
      fr: "J'ai construit un banc d'évaluation pour agents IA : 5 165 cas et 63 parcours en 15 langues couvrent les 310 actions d'AI Desktop Studio, et chaque essai tourne dans une machine virtuelle macOS jetable, d'où ressortent étapes, captures et journaux. Un parcours réel de 13 étapes y est passé de bout en bout avec un modèle Qwen local.",
      en: "I built an evaluation bench for AI agents: 5,165 cases and 63 journeys in 15 languages cover the 310 actions of AI Desktop Studio, and every trial runs in a disposable macOS virtual machine that returns steps, screenshots and logs. A real 13-step journey passed end to end on it with a local Qwen model.",
    },
    sections: [
      {
        title: { fr: "Une amélioration qui ne se mesure pas n'a pas eu lieu", en: 'An improvement you cannot measure did not happen' },
        paragraphs: {
          fr: [
            "Un agent qui répond bien dans une démo n'est pas un agent fiable. Pour savoir si un modèle, un prompt ou un adaptateur fait mieux que le précédent, il faut un banc : les mêmes demandes, rejouées dans les mêmes conditions, jugées sur ce que l'application a réellement fait, pas sur ce que le modèle a dit.",
            "Le banc distingue aussi ce qu'il prouve de ce qu'il ne prouve pas. Une fiche de scénario n'est pas un test exécuté, une VM nettoyée n'est pas un parcours réussi, et un texte présent dans une langue n'en valide pas la traduction. Chaque compteur le dit.",
          ],
          en: [
            'An agent that answers well in a demo is not a reliable agent. To know whether a model, a prompt or an adapter beats the previous one, you need a bench: the same requests, replayed under the same conditions, judged on what the application actually did, not on what the model said.',
            'The bench also separates what it proves from what it does not. A scenario sheet is not an executed test, a cleaned-up VM is not a passed journey, and a text present in a language does not validate its translation. Every counter says so.',
          ],
        },
      },
      {
        title: { fr: 'Des machines virtuelles jetables', en: 'Disposable virtual machines' },
        paragraphs: {
          fr: [
            "Chaque essai part d'une image macOS de référence, jamais modifiée, clonée avec Tart sur Apple Silicon. L'application est construite dans la copie depuis une révision précise, l'agent la pilote, puis on rapporte les preuves. La copie est détruite en cas de succès et conservée en cas d'échec, pour le diagnostic.",
            "Aucun dossier partagé, ni presse-papiers, ni son. Les identifiants du poste n'entrent jamais dans la machine : seule une clé SSH dédiée au banc est générée, et seule sa moitié publique est transmise. Un agent qui se trompe casse une copie, jamais le poste de travail.",
          ],
          en: [
            'Every trial starts from a reference macOS image, never modified, cloned with Tart on Apple Silicon. The application is built in the copy from a precise revision, the agent drives it, and the evidence is brought back. The copy is destroyed on success and kept on failure, for diagnosis.',
            'No shared folder, clipboard or audio. Workstation credentials never enter the machine: only an SSH key dedicated to the bench is generated, and only its public half is transferred. An agent that gets something wrong breaks a copy, never the workstation.',
          ],
        },
      },
      {
        title: { fr: 'Des preuves, pas des impressions', en: 'Evidence, not impressions' },
        paragraphs: {
          fr: [
            "Chaque étape garde sa requête, la proposition du modèle, le résultat renvoyé par l'application et une capture d'écran. Une étape en échec affiche l'erreur brute, et les suivantes sont marquées bloquées plutôt que rejouées. Une interface locale réunit le bureau de la VM, les journaux en direct et les rapports archivés.",
            "Le parcours P003 est passé de bout en bout, 13 étapes sur 13, avec un Qwen local, et 17 captures en témoignent. La campagne actuelle est guidée étape par étape : elle mesure la conformité des propositions et le comportement de l'application, pas encore la planification autonome d'un parcours à partir d'une demande libre. Le banc le dit en toutes lettres.",
          ],
          en: [
            'Every step keeps its request, the model’s proposal, the result returned by the application and a screenshot. A failed step shows the raw error, and the steps after it are marked blocked rather than replayed. A local interface brings together the VM’s desktop, live logs and archived reports.',
            'Journey P003 passed end to end, 13 steps out of 13, with a local Qwen, and 17 screenshots show it. The current campaign is guided step by step: it measures how well proposals conform and how the application behaves, not yet autonomous planning of a journey from a free-form request. The bench says so in plain words.',
          ],
        },
      },
    ],
    faq: [
      {
        q: { fr: 'Comment tester un agent IA qui pilote une application ?', en: 'How do you test an AI agent that drives an application?' },
        a: {
          fr: "En jugeant l'état de l'application après chaque action, pas le texte du modèle : des parcours rejouables, des assertions sur le résultat, des preuves conservées, et un environnement isolé que l'agent peut casser sans conséquence.",
          en: 'By judging the application’s state after each action, not the model’s text: replayable journeys, assertions on the result, evidence kept, and an isolated environment the agent can break with no consequence.',
        },
      },
      {
        q: { fr: 'Pourquoi exécuter les essais dans une machine virtuelle ?', en: 'Why run the trials in a virtual machine?' },
        a: {
          fr: "Pour que chaque essai parte du même état, que deux essais ne s'influencent pas, et qu'un agent en erreur ne touche jamais aux fichiers ni aux identifiants du poste de travail.",
          en: 'So that every trial starts from the same state, two trials never influence each other, and an agent in error never touches the workstation’s files or credentials.',
        },
      },
      {
        q: { fr: 'Faut-il évaluer un agent dans plusieurs langues ?', en: 'Should an agent be evaluated in several languages?' },
        a: {
          fr: "Oui, dès que les utilisateurs parlent plusieurs langues : un modèle qui comprend une demande en anglais peut la rater en polonais. Le banc couvre 15 langues, et une traduction n'y compte qu'une fois relue.",
          en: 'Yes, as soon as users speak several languages: a model that understands a request in English can miss it in Polish. The bench covers 15 languages, and a translation counts only once reviewed.',
        },
      },
    ],
    metrics: [
      { value: '5 165', label: { fr: 'cas de test, 15 langues', en: 'test cases, 15 languages' } },
      { value: '63', label: { fr: 'parcours utilisateur', en: 'user journeys' } },
      { value: '13/13', label: { fr: 'étapes réussies sur le parcours P003', en: 'steps passed on journey P003' } },
    ],
    stack: ['Tart', 'macOS', 'Apple Silicon', 'Ollama', 'Qwen', 'TypeScript', 'Vitest', 'Node.js'],
    links: [{ label: 'ai-desktop-studio-finetuning', href: 'https://github.com/pasquelin/ai-desktop-studio-finetuning' }],
  },
  {
    slug: 'lora-fine-tuning',
    published: '2026-12-16',
    title: {
      fr: 'Fine-tuning LoRA en local sur Apple Silicon, avec MLX',
      en: 'Local LoRA fine-tuning on Apple Silicon, with MLX',
    },
    seoTitle: { fr: "Fine-tuning LoRA local : Qwen et MLX", en: "Local LoRA fine-tuning: Qwen and MLX" },
    eyebrow: {
      fr: 'Spécialiser un petit modèle pour piloter une application',
      en: 'Specialising a small model to drive an application',
    },
    meta: { fr: "Spécialiser un modèle Qwen par LoRA, en local sur Apple Silicon avec MLX, pour piloter 310 actions : données relues, gain mesuré avant promotion.", en: "Specialising a Qwen model with LoRA, locally on Apple Silicon with MLX, to drive 310 actions: reviewed data, and a measured gain before promotion." },
    description: {
      fr: "Spécialiser un petit modèle Qwen par LoRA, en local sur Apple Silicon avec MLX, pour qu'il pilote les 310 actions d'une application : données relues, partitions disjointes, et un adaptateur promu seulement sur un gain mesuré.",
      en: 'Specialising a small Qwen model with LoRA, locally on Apple Silicon with MLX, so it drives the 310 actions of an application: reviewed data, disjoint partitions, and an adapter promoted only on a measured gain.',
    },
    answer: {
      fr: "Alban Pasquelin spécialise des modèles de langue par LoRA, en local sur Apple Silicon avec MLX : un Qwen de 2 milliards de paramètres est entraîné à piloter les 310 actions d'AI Desktop Studio, sur des exemples relus et prouvés, puis jugé sur un banc d'évaluation reproductible. L'entraînement a été exécuté ; ses résultats ne sont pas publiés.",
      en: 'Alban Pasquelin specialises language models with LoRA, locally on Apple Silicon with MLX: a 2-billion-parameter Qwen is trained to drive the 310 actions of AI Desktop Studio, on reviewed and proven examples, then judged on a reproducible evaluation bench. The training has been run; its results are not published.',
    },
    lead: {
      fr: "Je spécialise des modèles de langue par LoRA, en local sur Apple Silicon avec MLX : un Qwen de 2 milliards de paramètres est entraîné à piloter les 310 actions d'AI Desktop Studio, sur des exemples relus et prouvés, puis jugé sur un banc d'évaluation reproductible. L'entraînement a été exécuté ; ses résultats ne sont pas publiés.",
      en: "I specialise language models with LoRA, locally on Apple Silicon with MLX: a 2-billion-parameter Qwen is trained to drive the 310 actions of AI Desktop Studio, on reviewed and proven examples, then judged on a reproducible evaluation bench. The training has been run; its results are not published.",
    },
    sections: [
      {
        title: { fr: 'Pourquoi spécialiser un petit modèle', en: 'Why specialise a small model' },
        paragraphs: {
          fr: [
            "Un modèle généraliste ne connaît pas les actions d'une application précise. Un grand modèle cloud compense par sa taille, mais il coûte à chaque appel et fait sortir les données. Un petit modèle spécialisé tourne sur la machine de l'utilisateur, hors ligne, et apprend exactement le vocabulaire dont il a besoin.",
            "LoRA n'entraîne qu'une petite matrice d'adaptation au-dessus du modèle, gelé : l'entraînement tient sur un Mac, l'adaptateur pèse quelques mégaoctets, et on peut en comparer plusieurs sur le même modèle de base.",
          ],
          en: [
            'A general-purpose model does not know a specific application’s actions. A large cloud model makes up for it with size, but it costs money on every call and sends the data out. A small specialised model runs on the user’s machine, offline, and learns exactly the vocabulary it needs.',
            'LoRA trains only a small adaptation matrix on top of the frozen model: training fits on a Mac, the adapter weighs a few megabytes, and several can be compared on the same base model.',
          ],
        },
      },
      {
        title: { fr: 'La chaîne', en: 'The pipeline' },
        paragraphs: {
          fr: [
            "Modèle candidat : Qwen3.5-2B, comparé à Qwen3-1.7B. L'entraînement passe par MLX-LM sur Apple Silicon, en LoRA de rang 8 sur quatre couches, avec le prompt masqué pour que le modèle n'apprenne que ses réponses, et le gradient checkpointing pour tenir en mémoire. La configuration est publique, dans le dépôt.",
            "L'entraînement se lance depuis une interface locale qui vérifie d'abord ses trois prérequis : les exemples approuvés, le manifeste, et des poids MLX compatibles, puisqu'un modèle Ollama ne les remplace pas. Les rapports d'entraînement sont séparés des rapports de QA, et le modèle choisi pour tester ne touche jamais au modèle qu'on entraîne.",
          ],
          en: [
            'Candidate model: Qwen3.5-2B, compared with Qwen3-1.7B. Training runs through MLX-LM on Apple Silicon, as rank-8 LoRA over four layers, with the prompt masked so the model only learns its answers, and gradient checkpointing to fit in memory. The configuration is public, in the repository.',
            'Training starts from a local interface that first checks its three prerequisites: the approved examples, the manifest, and compatible MLX weights, since an Ollama model does not replace them. Training reports are kept apart from QA reports, and the model chosen for testing never touches the model being trained.',
          ],
        },
      },
      {
        title: { fr: 'Les données décident de tout', en: 'The data decides everything' },
        paragraphs: {
          fr: [
            "Un exemple n'entre dans le corpus que s'il est relu et lié à une exécution réelle réussie dans le banc. Les partitions d'entraînement, de validation et de test sont disjointes, et le jeu de test reste séparé. Les traductions automatiques sont traitées comme des brouillons : elles peuvent garder une structure valide et changer le sens.",
            "Un calcul terminé n'est pas une amélioration démontrée. Un adaptateur n'est promu que si le banc mesure qu'il fait mieux que le modèle de base sur les mêmes parcours. Le corpus, les poids et les résultats restent privés ; la méthode, le code et la configuration sont publics.",
          ],
          en: [
            'An example enters the corpus only once reviewed and tied to a real, successful run on the bench. Training, validation and test partitions are disjoint, and the test set stays separate. Machine translations are treated as drafts: they can keep a valid structure and change the meaning.',
            'A finished computation is not a demonstrated improvement. An adapter is promoted only if the bench measures that it beats the base model on the same journeys. The corpus, weights and results stay private; the method, code and configuration are public.',
          ],
        },
      },
    ],
    faq: [
      {
        q: { fr: 'Peut-on faire du fine-tuning LoRA sur un Mac ?', en: 'Can you do LoRA fine-tuning on a Mac?' },
        a: {
          fr: "Oui. MLX, le framework d'Apple, exploite la mémoire unifiée d'Apple Silicon : un modèle de quelques milliards de paramètres s'adapte par LoRA sur un Mac, sans GPU dédié ni cloud.",
          en: 'Yes. MLX, Apple’s framework, uses Apple Silicon’s unified memory: a model of a few billion parameters can be adapted with LoRA on a Mac, with no dedicated GPU and no cloud.',
        },
      },
      {
        q: { fr: 'LoRA ou fine-tuning complet ?', en: 'LoRA or full fine-tuning?' },
        a: {
          fr: "Pour apprendre à un modèle le vocabulaire d'une application, LoRA suffit presque toujours : il coûte une fraction de l'entraînement complet, préserve le modèle de base et produit un adaptateur léger, facile à comparer et à remplacer.",
          en: 'To teach a model an application’s vocabulary, LoRA is almost always enough: it costs a fraction of full training, preserves the base model and produces a light adapter that is easy to compare and replace.',
        },
      },
      {
        q: { fr: 'Comment savoir si un fine-tuning a vraiment amélioré le modèle ?', en: 'How do you know whether fine-tuning actually improved the model?' },
        a: {
          fr: "En rejouant les mêmes parcours avant et après sur un jeu de test que l'entraînement n'a jamais vu, et en ne retenant l'adaptateur que si le gain se mesure. Sans cette mesure, le fine-tuning relève de la superstition.",
          en: 'By replaying the same journeys before and after on a test set training never saw, and keeping the adapter only if the gain is measurable. Without that measurement, fine-tuning is superstition.',
        },
      },
    ],
    metrics: [
      { value: '2 B', label: { fr: 'paramètres, Qwen3.5', en: 'parameters, Qwen3.5' } },
      { value: '8', label: { fr: 'rang LoRA', en: 'LoRA rank' } },
      { value: '310', label: { fr: 'actions à piloter', en: 'actions to drive' } },
    ],
    stack: ['LoRA', 'MLX', 'MLX-LM', 'Qwen', 'Apple Silicon', 'Ollama', 'TypeScript'],
    links: [{ label: 'ai-desktop-studio-finetuning', href: 'https://github.com/pasquelin/ai-desktop-studio-finetuning' }],
  },
]

export const aiTopicBySlug = (slug: string): AiTopic | undefined => AI_TOPICS.find((t) => t.slug === slug)
