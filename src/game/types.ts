import type { MemoryRun } from './memory'
import type { Card } from './cards'
export type Gender = 'male' | 'female'

export type AnimalKind = 'cow' | 'horse' | 'sheep' | 'pig' | 'chicken' | 'duck' | 'goose' | 'dog' | 'cat' | 'rabbit' | 'mouse' | 'robot'

export type Look = {
  skin: string
  hair: string
}

export type Hero = {
  name: string
  gender: Gender
  look: Look
  /** Edad y país que el jugador dice al presentarse con Leo (solo se guardan en el dispositivo) */
  age?: number
  country?: string
}

export type Interest = {
  name: string
  gender: Gender
  /** 'romance' sigue la ruta romántica; 'friendship' la convierte en una amistad más */
  mode: 'romance' | 'friendship'
  /** true si el jugador no conocía a nadie y Leo le presentó a su amigo */
  viaLeo?: boolean
}

export type Screen = 'title' | 'intro' | 'world' | 'explore' | 'battle' | 'epilogue'

/** Un tema de gramática que el protagonista puede recuperar (fragmento de su voz) */
export type TopicId = 'greetings' | 'to-be' | 'possessives' | 'prepositions' | 'imperatives' | 'there-is' | 'demonstratives' | 'ordering' | 'present-simple' | 'likes' | 'can' | 'present-continuous' | 'have-got' | 'do-does' | 'plurals' | 'time' | 'object-pronouns' | 'could-you' | 'was-were' | 'past-regular' | 'past-irregular' | 'past-did' | 'past-time' | 'going-to' | 'going-to-neg' | 'going-to-wh' | 'going-to-predict' | 'want-to' | 'should-must' | 'invitations' | 'requests' | 'instructions' | 'past-simple' | 'past-simple-comparatives' | 'superlatives-comparatives-race' | 'past-simple-continuous' | 'recipes-some-any' | 'present-perfect' | 'places-directions' | 'future-plans' | 'health-emergency' | 'wishes-conditional' | 'clothes-shopping' | 'food-dinner' | 'people-relationships' | 'housework' | 'holidays' | 'future' | 'cause-effect' | 'emergencies' | 'pp-yet-already' | 'travel-phones' | 'futures-b1' | 'informal-messages' | 'present-perfect-cont' | 'obligation-b1' | 'bank-phrasal' | 'used-to' | 'jobs-b1' | 'get-used-to' | 'work-english' | 'relative-clauses' | 'experience-b1' | 'passive-news' | 'deduction' | 'deduction-past' | 'superlatives-b1' | 'football-results' | 'emphasis-b1' | 'question-tags' | 'travel-b1' | 'culture-talk' | 'passive-all' | 'passive-modals' | 'conditional-2' | 'verb-patterns' | 'prefer-b1' | 'gaming-b1' | 'opinions-b1' | 'narrative-b1' | 'conditional-3' | 'pastperfect-b1' | 'wish-b1' | 'roads-b1' | 'state-verbs-b1' | 'memory-verbs-b1' | 'relationships-b1' | 'empathy-b1' | 'future-continuous-b1' | 'compound-nouns-b1' | 'achievement-b1' | 'price-b1' | 'future-plans-b1' | 'although-unless-b1' | 'reported-speech-b1' | 'say-tell-b1' | 'reporting-verbs-b1' | 'indirect-questions-b1' | 'charity-b1' | 'movie-night-b1' | 'party-b1' | 'catching-up-b2' | 'pp-contrast-b2' | 'ppc-b2' | 'interview-b2' | 'inclusive-b2' | 'meetings-b2' | 'verb-to-ing-b2' | 'senses-b2' | 'feelings-b2' | 'diary-b2' | 'injuries-b2' | 'reactions-b2' | 'online-safety-b2' | 'past-modals-b2' | 'neednt-b2' | 'fraud-b2' | 'reporting-to-b2' | 'reporting-ing-b2' | 'tabloid-b2' | 'change-b2' | 'if-alt-b2' | 'get-b2' | 'food-b2' | 'wordform-b2' | 'passive-report-b2' | 'trends-b2' | 'causative-b2' | 'compare-b2' | 'uncount-b2' | 'perks-b2' | 'acronyms-b2' | 'gradable-b2' | 'adj-order-b2' | 'nd-relative-b2' | 'review-b2' | 'adv-phrases-b2' | 'fperfect-b2' | 'goals-b2' | 'time-clauses-b2' | 'contrast-b2' | 'ing-prep-b2' | 'indirect-b2' | 'film-b2' | 'narrative-b2' | 'hadbetter-b2' | 'itstime-b2' | 'fire-b2' | 'mixed-cond-b2' | 'wish-b2' | 'paws-b2' | 'abroad-b2'

/**
 * fill: completar el espacio en blanco.
 * fix: el enemigo dice una frase con error y el jugador elige la versión correcta.
 * order: ordenar palabras. `prompt` es la frase en español y `options` son las
 *        palabras en el orden correcto (el juego las desordena).
 * listen: escuchar una frase y elegir la que se oyó. Se generan solas a partir
 *        de las preguntas de completar, no hay que escribirlas.
 * write: escribir con el teclado. Se generan solas: la palabra que falta (a partir
 *        de las de completar) o la oración completa (a partir de las de ordenar).
 */
export type QuestionKind = 'fill' | 'fix' | 'order' | 'listen' | 'write' | 'speak'

export type Question = {
  id: string
  topic: TopicId
  kind?: QuestionKind
  /** fill: usa ___ para el espacio en blanco. fix: la frase con error que dice el enemigo */
  prompt: string
  options: string[]
  answer: number
  /** Ordenar generado a partir de una de corregir: prompt es la frase con error y se arma la correcta con fichas */
  fixOrder?: boolean
  /** Solo en ordenar: otras oraciones completas que también valen, con las mismas palabras en otro orden */
  alts?: string[]
  /** Explicación corta en español que da un amigo cuando fallas */
  tip: string
  /** Etiquetas de lugar o personaje, para que cada enemigo pregunte sobre lo suyo */
  tags?: string[]
  /** Solo en preguntas de escribir: falta una palabra o hay que escribir la oración entera */
  writeMode?: 'blank' | 'sentence'
  /** Pista en español bajo la frase (no se lee en voz alta), p. ej. "(debajo)" */
  hint?: string
  /** Escucha real: lo que se oye (sin verlo); prompt es la pregunta de comprensión */
  audio?: string
  voice?: 'female' | 'male'
}

export type Zone = 'aula' | 'bano' | 'cafeteria' | 'biblioteca' | 'sala' | 'secretaria' | 'patio' | 'calle' | 'cafe' | 'tienda' | 'turismo' | 'casa-leo' | 'casa-maya' | 'parque' | 'casa' | 'granero' | 'corral' | 'campo' | 'casa-granja' | 'recepcion' | 'oficina' | 'reuniones' | 'direccion' | 'aula-vieja' | 'patio-viejo' | 'direccion-vieja' | 'calle-vieja' | 'tienda-vieja' | 'correo' | 'mercado' | 'obra' | 'casa-nueva' | 'caseta' | 'granero-viejo' | 'casa-vieja' | 'campo-viejo' | 'sala-cine' | 'vestibulo' | 'oficina-cine' | 'aula-futuro' | 'patio-futuro' | 'direccion-futuro' | 'calle-futuro' | 'turismo-futuro' | 'lobby-torre' | 'oficina-torre' | 'sala-torre' | 'cima-torre' | 'taller' | 'estacion' | 'museo' | 'aula-noche' | 'pasillo-noche'

export type EnemyDef = {
  id: string
  /** Nombre con el que aparece en combate, por ejemplo "Tom, el burlón" */
  name: string
  /** Nombre propio, para cuando ya no es enemigo */
  person: string
  /** trainer: Leo en modo entrenamiento, no castiga al perder */
  kind: 'minion' | 'boss' | 'trainer'
  /**
   * Duelo amistoso (con kind 'trainer'): no castiga al perder, pero al ganar queda vencido (cuenta para las tareas),
   * recupera sus temas y puede dar un atuendo. Sus textos reemplazan los de Leo entrenador.
   */
  duel?: { lost: string; won: string }
  /** Esbirro opcional: no da llave, da la recompensa de `reward` */
  optional?: boolean
  /** Esbirro del presente arrastrado por la luz del reloj: al vencerlo vuelve a su tiempo (desaparece del mapa) y da un escudo */
  echo?: boolean
  /** Atuendo que regala al ser vencido */
  reward?: string
  hp: number
  /** Temas de los que salen sus preguntas */
  topics: TopicId[]
  /** Tipos de pregunta que usa: completar, corregir o ambos */
  kinds: QuestionKind[]
  /** Etiquetas preferidas: la mayoría de sus preguntas salen de aquí */
  tags?: string[]
  /** Fases del combate (para jefes). Cada fase tiene su vida, temas y una frase al empezar */
  phases?: { hp: number; topics: TopicId[]; kinds: QuestionKind[]; tags?: string[]; line?: StoryLine; title?: string }[]
  /**
   * Enfrentamiento que no se gana del todo: al bajarle la vida el enemigo retrocede. No da fragmento,
   * pieza, temas ni atuendo; si pierdes, vuelves a intentarlo ahí mismo con la vida llena.
   */
  standoff?: boolean
  /** Solo pregunta de sus etiquetas (si hay preguntas con ellas): no mezcla preguntas de otros escenarios */
  onlyTags?: boolean
  /** Fondo del combate cuando el enemigo no está en el mapa del escenario */
  zone?: Zone
  look: { shirt: string; hair: string; skin: string; accessory?: 'cap' | 'mortarboard' | 'glasses'; gender?: Gender }
  /** Si es un animal corrompido (granja), se dibuja como ese animal */
  animal?: AnimalKind
  /** Lo que dice antes del combate */
  before: StoryLine[]
  /** Lo que dice al ser vencido */
  after: StoryLine[]
  /** Lo que dice si le hablas después de vencerlo (ya no es enemigo) */
  freed: StoryLine
  /** Pregunta extra al ser vencido (esbirros): acertarla da un escudo */
  bonus?: BonusQ
  /** Despedida al ser vencido (jefes): practicar cómo despedirse */
  farewell?: BonusQ
  /**
   * Jefe de A2: al vencerlo no da pieza del reloj, temas ni atuendo; libera una anomalía (fragmento)
   * y muestra este texto en la victoria.
   */
  release?: { title: string; text: string }
}

export type BonusQ = { q: string; options: string[]; answer: number; tip: string }

/** Una línea de historia en inglés con su traducción */
export type StoryLine = { text: string; es?: string }

export type Entity =
  /** after: el enemigo solo aparece cuando este id está en `opened` */
  | { type: 'enemy'; id: string; x: number; y: number; after?: string }
  | { type: 'friend'; id: string; x: number; y: number }
  | { type: 'interest'; x: number; y: number; after?: string }
  | { type: 'chest'; id: string; outfit: string; x: number; y: number }
  | { type: 'boss'; id: string; x: number; y: number }
  /** Personaje que no pelea, con su propia actividad */
  | { type: 'npc'; id: string; x: number; y: number }
  /** Animal de adorno: al chocar dice su nombre en inglés */
  | { type: 'animal'; kind: AnimalKind; x: number; y: number }

export type SceneDef = {
  id: string
  name: string
  /** Temas que se recuperan al vencer al jefe de este escenario */
  topics: TopicId[]
  map: string[]
  start: { x: number; y: number }
  /** Tile de la puerta del jefe, se abre con las llaves */
  bossDoor: { x: number; y: number }
  keysNeeded: number
  entities: Entity[]
  labels: { text: string; x: number; y: number }[]
  zoneAt: (x: number, y: number) => Zone
  /** Lo que el jefe exige además de las llaves */
  requirements: Requirement[]
  /** Objetivos que se muestran bajo el mapa */
  chips: (s: GameState) => { label: string; done: boolean }[]
  /** Texto de ayuda bajo el mapa: la primera visita y las siguientes */
  intro: { first: string; later: string | ((s: GameState) => string) }
  /** Si existe, al vencer al jefe se muestra el final del capítulo hasta que este id esté en `opened` */
  epilogue?: string
  /**
   * Combate dentro del final: el final se corta en dos. Al terminar la primera parte empieza este combate,
   * y al ganarlo sigue la segunda parte. El final solo se marca como visto al terminar la segunda.
   */
  duel?: string
  /** Época: si no es el presente, el jefe devuelve un fragmento de voz en vez de una pieza del reloj */
  era?: 'Pasado' | 'Futuro'
  /** Lo que se dice al chocar con la puerta cerrada del jefe */
  door?: { text: string; sub: string }
  /** Objetos examinables por posición ("x,y"): al chocar con esa casilla se muestra este texto en vez del vocabulario */
  examine?: Record<string, { text: string; sub?: string; say?: string; tone?: 'info' | 'good' | 'warn' }>
  /** Casillas cerradas por ahora (puertas de zonas que se abren después): si devuelve un texto, no se puede pasar */
  locked?: (x: number, y: number, s: GameState) => { text: string; sub?: string } | null
  /** Puertas que llevan a otra escena ("x,y" → escena y posición de llegada). Si la casilla está en locked, no se pasa */
  links?: Record<string, { sceneId: string; pos: { x: number; y: number } }>
  /** B1-11: puerta cuyo destino depende del estado (tiene prioridad sobre links) */
  linkAt?: (x: number, y: number, s: GameState) => { sceneId: string; pos: { x: number; y: number } } | null
}

export type Requirement = { id: string; name: string; line: StoryLine }

/** Un paso de una lección guiada por Leo */
export type LessonStep = {
  /** 'notebook' (B1, recuerdos 3, 5 y 7): una página del Cuaderno de L, con letra a mano (components/LNotebook.tsx) */
  /** 'maya' (B1-04): Maya guía la lección (su retrato y su voz, igual que 'leo') */
  /** 'haddad' (B1-06): Ms. Noor Haddad guía la lección (su retrato y su voz, igual que 'maya') */
  /** 'nayi' (B1-06, bloque B): Nayi guía la lección (su retrato y su voz) */
  /** 'einer' (B1-12): el abuelo Einer guía la lección (data/b1HostCity.ts) */
  /** 'ricardo' (B2-04): Ricardo, el empleado del banco, guía la lección (data/b2FakeProfile.ts) */
  /** 'manuel' y 'priya' (B2-02): Manuel o Priya guían la lección (data/b2Herald.ts) */
  /** 'special' (B1-08): la persona especial guía la lección (su nombre, su aspecto y su voz, los que eligió el jugador) */
  who: 'leo' | 'maya' | 'haddad' | 'nayi' | 'special' | 'einer' | 'manuel' | 'priya' | 'ricardo' | 'board' | 'narrator' | 'notebook'
  text: string
  es?: string
  /** Lo que aparece escrito en la pizarra */
  board?: [string, string?]
  choice?: { options: string[]; answer: number; tip: string }
  /** Tema de la lección, para mostrar la estructura de la frase con colores */
  topic?: TopicId
  /**
   * Tabla de la explicación. En cada celda: <sujeto> en azul, [verbo] en verde, {clave} en morado.
   * arrow: dibuja una flecha entre la primera y la segunda columna (child → children).
   */
  table?: { head?: string[]; rows: string[][]; arrow?: boolean }
}

/**
 * Una respuesta posible en una charla con amigos. No hay respuestas "malas":
 * cada opción tiene una reacción del amigo y sube o baja la amistad.
 *  effect  2 = respuesta muy buena, 1 = buena, 0 = rara pero aceptable, -1 = sin sentido
 */
export type ChatOption = { text: string; reply: string; es?: string; effect: -1 | 0 | 1 | 2; /** Traducción de la opción (se ve con Traducir) */ textEs?: string }

export type DialogLine = {
  who: 'friend' | 'hero' | 'narrator'
  text: string
  /** Traducción opcional al español, se muestra con el botón "Traducir" */
  es?: string
  /** Si existe, el jugador elige qué responder */
  options?: ChatOption[]
}

/** Charla corta y repetible: el amigo pregunta algo y tú respondes */
export type CasualChat = {
  requires: TopicId | null
  /** Nivel CEFR, para mostrarlo en la charla (las de B1 lo llevan) */
  level?: 'A1' | 'A2' | 'B1' | 'B2'
  text: string
  es?: string
  options: ChatOption[]
}

export type Conversation = {
  /** Tema que el protagonista necesita haber recuperado para tener esta charla */
  requires: TopicId | null
  /** Nivel CEFR de la charla, para mostrarlo en el menú de amigos */
  level: 'A1' | 'A2' | 'B1'
  title: string
  lines: DialogLine[]
}

export type FriendDef = {
  id: string
  name: string
  theme: string
  look: { shirt: string; hair: string; skin: string; gender: Gender }
  /** Momentos de historia, en orden. Cada uno pide un mínimo de amistad y de gramática */
  conversations: Conversation[]
  /** Charlas casuales para subir la amistad entre momentos de historia */
  casual: CasualChat[]
}

export type GameState = {
  version: 1
  screen: Screen
  hero: Hero
  interest: Interest
  outfit: string
  outfits: string[]
  /** Monedas para la tienda de atuendos (se ganan en misiones y minijuegos; se abre con Market Day) */
  coins?: number
  hp: number
  maxHp: number
  recovered: TopicId[]
  relics: number
  sceneId: string
  pos: { x: number; y: number }
  facing: 'left' | 'right'
  keys: Record<string, number>
  defeated: string[]
  opened: string[]
  /** Puntos de amistad con cada amigo */
  friendship: Record<string, number>
  /** Cuántos momentos de historia se han tenido con cada amigo */
  talks: Record<string, number>
  /** Objetos de apoyo, como el escudo de palabras */
  /** soup: sopa de la abuela (A Dinner to Remember); en combate llena la vida una vez */
  items: { shield: number; soup?: number }
  /** Preguntas falladas que siguen pendientes en el cuaderno de errores */
  mistakes: string[]
  /** Preguntas falladas al perder contra un enemigo: salen primero en la revancha (por id de enemigo) */
  rematch?: Record<string, string[]>
  /** Fichas de vocabulario guardadas desde las lecturas */
  cards: Card[]
  /** Aciertos y errores por tema, para la pantalla de progreso */
  stats: Partial<Record<TopicId, { ok: number; fail: number }>>
  /** Misión de objetos perdidos de la escuela */
  lostFound: { started: boolean; carrying: string | null; picked: string[]; returned: string[] }
  seenLesson: string[]
  battle: {
    enemyId: string
    enemyHp: number
    returnTo: { x: number; y: number }
    /** Preguntas que faltan por repetir (se guardan por si se cierra el juego en pleno combate) */
    pending?: { id: string; n: number }[]
  } | null
  /** Frases propias de los exámenes de cada época (presente, pasado, futuro) */
  writings?: Record<string, string[]>
  /** B1: recuerdo en curso (entrar, salir, despertar). Sin valor = no hay recuerdo (game/memory.ts) */
  memory?: MemoryRun
  /** B2: Ventana en curso (game/b2Window.ts). phase 'in': animación de entrada. Sin valor = no hay Ventana */
  b2Window?: { n: number; year: number; returnTo: { sceneId: string; pos: { x: number; y: number } }; phase?: 'in' }
  /** B1: fragmentos sueltos que esperan en el reloj a juntarse con otro (LooseFragment). Sin valor = 0 */
  looseFragments?: number
}
