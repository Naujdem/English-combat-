import { NPC_TASKS, type NpcTask } from '../data/tasks'
import type { GameState } from './types'
import { SCENES } from './helpers'

/**
 * Sala de juegos: los minijuegos de la historia, para repetirlos.
 * La mayoría sale sola de NPC_TASKS y se abre cuando su tarea ya está hecha (`done` en opened).
 * Los juegos sueltos de la escuela, la ciudad y el barrio (A1), que no son tareas, están en LOOSE.
 */

export type ArcadeLevel = 'A1' | 'A2' | 'B1' | 'B2'
export const ARCADE_LEVELS: ArcadeLevel[] = ['A1', 'A2', 'B1', 'B2']

/** Nombre del tipo de juego (también es el título si la tarea no trae uno propio) */
const KINDS: Partial<Record<NonNullable<NpcTask['activity']>, string>> = {
  guess: 'Guess the Animal', whichdog: 'Which Dog?', reporter: 'Reporter', pens: 'Animal Pens', planner: 'Planner',
  vocab: 'Vocabulario', attendance: 'Attendance', sounds: 'Sound Sacks', verbs: 'El libro de verbos', mystery: 'Mystery',
  timeline: 'Timeline', plan: 'Lesson Plan', tour: 'Tour Plan', party60: 'Party Plan', predict: 'Predictions',
  speech: 'Speech', clocks: 'Broken Clocks', round: 'One More Round!', sequence: 'Sequence Master',
  reconstruct: 'Reconstruct the Story', fixradio: 'Fix the Radio', debate: 'Debate', command: 'Command Puzzle',
  memory: 'Memory Chest', luggage: 'Lost Luggage', route: 'Route Challenge', book: 'Magic Book',
  futureplan: 'Future Planner', fitting: 'Fitting Room', enough: 'Enough for Everyone', inscriptions: 'Inscriptions',
  textonly: 'Text Only', fineprint: 'The Fine Print', music: 'Music Challenge', whatif: 'What If…', factcheck: 'Fact Check',
}

export type LooseGame = 'where' | 'whose' | 'many' | 'these' | 'ing' | 'have' | 'coach' | 'sports' | 'library' | 'directions' | 'cafe'

type Base = { id: string; level: ArcadeLevel; kind: string; title: string; place: string; unlocked: (s: GameState) => boolean }
export type ArcadeEntry = Base & ({ task: NpcTask; sceneId: string; loose?: undefined } | { loose: LooseGame; task?: undefined })

/** flag: la marca que deja el juego al completarlo. Con el jefe del lugar vencido se abre igual (partidas anteriores al juego) */
function loose(game: LooseGame, title: string, flag: string, scene: 'school' | 'city' | 'barrio'): ArcadeEntry {
  return {
    id: `loose-${game}`,
    loose: game,
    level: 'A1',
    kind: title,
    title,
    place: SCENES[scene].name,
    unlocked: (s) => s.opened.includes(flag) || s.defeated.includes(`${scene}-boss`),
  }
}

const LOOSE: ArcadeEntry[] = [
  loose('where', 'Where is it?', 'school-supplies', 'school'),
  loose('whose', '¿De quién es?', 'school-whose', 'school'),
  loose('many', '¿Una o varias?', 'school-many', 'school'),
  loose('coach', 'Coach says', 'school-commands', 'school'),
  loose('sports', 'Palabras de deportes', 'school-whistle', 'school'),
  loose('library', 'Vocabulario de la biblioteca', 'school-registration', 'school'),
  loose('directions', 'Directions', 'city-map', 'city'),
  loose('cafe', 'Café order', 'city-coffee', 'city'),
  loose('these', 'This, that, these, those', 'city-these', 'city'),
  loose('ing', '¿Con -ing o sin -ing?', 'barrio-ing', 'barrio'),
  loose('have', '¿Have got o have?', 'barrio-have', 'barrio'),
]

function levelOfScene(id: string): ArcadeLevel {
  if (id.startsWith('b2-')) return 'B2'
  if (id.startsWith('b1-')) return 'B1'
  return id.startsWith('a2-') ? 'A2' : 'A1'
}

/** Orden dentro de un nivel: por número de misión; los Extras (s1, s2…) al final. A1 queda como está en SCENES */
function missionOrder(id: string) {
  const m = /^(?:a2|b1|b2)-(s?)(\d+)/.exec(id)
  return m ? (m[1] ? 100 : 0) + Number(m[2]) : 0
}

const FROM_TASKS: ArcadeEntry[] = Object.entries(NPC_TASKS)
  .flatMap(([id, task]): ArcadeEntry[] => {
    const kind = task.activity && KINDS[task.activity]
    if (!kind) return []
    const npc = task.npc ?? id
    const scene = Object.values(SCENES).find((s) => s.entities.some((e) => 'id' in e && e.id === npc))
    // Fuera la sala de pruebas de las tablillas (no es parte de la historia)
    if (!scene || id === 'b1-demo-tablet') return []
    const t = task
    const title = t.debate?.title ?? t.sequence?.title ?? t.reconstruct?.title ?? (t.command && t.command.mode !== 'text' ? t.command.title : undefined) ?? t.memory?.title ?? t.inscriptions?.title ?? t.fixradio?.title ?? t.vocab?.title ?? kind
    return [{ id, task, sceneId: scene.id, place: scene.name, level: levelOfScene(scene.id), kind, title, unlocked: (s) => s.opened.includes(task.done) }]
  })
  .sort((a, b) => missionOrder(a.task ? a.sceneId : '') - missionOrder(b.task ? b.sceneId : ''))

export const ARCADE: ArcadeEntry[] = [...LOOSE, ...FROM_TASKS]
