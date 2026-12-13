import { NPC_TASKS, type NpcTask } from '../data/tasks'
import type { SceneDef } from './types'
import { SCENES } from './helpers'

/**
 * Sala de juegos: los minijuegos de la historia, para repetirlos.
 * La lista sale sola de NPC_TASKS: cada uno se abre cuando su tarea ya está hecha (`done` en opened).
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

export type ArcadeEntry = { id: string; task: NpcTask; scene: SceneDef; level: ArcadeLevel; kind: string; title: string }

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

export const ARCADE: ArcadeEntry[] = Object.entries(NPC_TASKS)
  .flatMap(([id, task]) => {
    const kind = task.activity && KINDS[task.activity]
    if (!kind) return []
    const npc = task.npc ?? id
    const scene = Object.values(SCENES).find((s) => s.entities.some((e) => 'id' in e && e.id === npc))
    // Fuera la sala de pruebas de las tablillas (no es parte de la historia)
    if (!scene || id === 'b1-demo-tablet') return []
    const t = task
    const title = t.debate?.title ?? t.sequence?.title ?? t.reconstruct?.title ?? (t.command && t.command.mode !== 'text' ? t.command.title : undefined) ?? t.memory?.title ?? t.inscriptions?.title ?? t.fixradio?.title ?? t.vocab?.title ?? kind
    return [{ id, task, scene, level: levelOfScene(scene.id), kind, title }]
  })
  .sort((a, b) => missionOrder(a.scene.id) - missionOrder(b.scene.id))
