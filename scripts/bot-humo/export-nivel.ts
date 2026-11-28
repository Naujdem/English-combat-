// Bot Humo · A2, B1 y B2: exporta lo que el bot necesita saber (banco, mapas, tareas, comandos y exámenes) y la partida de
// arranque de cada misión del nivel (los atajos del modo profesor, sobre la partida de la escuela). Lo usa run-nivel.mjs.
// El nivel llega en BOT_NIVEL (A2, B1 o B2).
import { readFileSync, writeFileSync } from 'node:fs'
import { EXAMS } from '../../src/components/EraExam'
import { QUESTIONS } from '../../src/data/questions'
import { NPC_TASKS } from '../../src/data/tasks'
import { NPCS } from '../../src/data/npcs'
import { SCENES } from '../../src/game/helpers'
import { PRESETS } from '../../src/game/teacher'
import { STONE_OBJECTS } from '../../src/components/StoneObjects'
import { B2_EXAM } from '../../src/data/b2Exam'
import { B1_EXAM_LISTENING, B1_EXAM_READING, B1_EXAM_SPEAKING, B1_EXAM_WRITING } from '../../src/data/b1Exam'
import * as ACT from '../../src/data/activities'
import { ENEMIES } from '../../src/data/enemies'
import type { GameState } from '../../src/game/types'

const NIVEL = process.env.BOT_NIVEL ?? 'B2'

const vocab: [string, string][] = []
for (const v of Object.values(ACT)) if (Array.isArray(v)) for (const w of v as any[]) if (w && w.en && w.es) vocab.push([w.en, w.es])

/** Las órdenes de The Moving Stone escrito / Unheard: el problema y una respuesta aceptada */
const commands: { problem: string; answer: string }[] = []
for (const t of Object.values(NPC_TASKS) as any[]) {
  const room = t.command
  if (!room || room.mode !== 'text') continue
  for (const st of room.steps) {
    const a = st.accept[0]
    const obj = STONE_OBJECTS[a.object]?.names?.[0] ?? a.object
    commands.push({ problem: st.problem.en, answer: [a.verb, a.particle, `the ${obj}`, a.complement?.[0]].filter(Boolean).join(' ') })
  }
}

/** Las órdenes del puzzle con botones (A2-09 molino, A2-12 centro de control): verbo, objeto y si lleva DON'T */
const cmdSteps: { problem: string; verb: string; object: string; negative: boolean }[] = []
for (const t of Object.values(NPC_TASKS) as any[]) {
  const room = t.command
  if (!room || room.mode === 'text') continue
  for (const st of room.steps) cmdSteps.push({ problem: st.problem.en, verb: st.verb, object: room.objects.find((o: any) => o.id === st.object)?.en ?? st.object, negative: !!st.negative })
}

/** Parejas del Memory Chest (A2-10): el bot las juega recordando dónde vio cada carta */
const memPairs: { a: string; b: string }[] = []
for (const t of Object.values(NPC_TASKS) as any[]) for (const p of t.memory?.pairs ?? []) memPairs.push({ a: p.a, b: p.b })

/** Reporter (B1-14): la frase directa y las fichas de la respuesta en orden */
const reporter: { quote: string; answer: string[] }[] = []
for (const t of Object.values(NPC_TASKS) as any[]) for (const r of t.reporter?.rounds ?? []) reporter.push({ quote: r.quote, answer: r.answer })

/** Respuestas de los exámenes (texto y habla) */
const exams = [
  { ask: B1_EXAM_WRITING.ask, answer: B1_EXAM_WRITING.model },
  ...B1_EXAM_SPEAKING.map((s) => ({ ask: s.ask, answer: s.model })),
  { ask: B2_EXAM.writing.ask, answer: B2_EXAM.writing.model },
  ...B2_EXAM.speaking.map((s) => ({ ask: s.ask, answer: s.model })),
  // Los exámenes de época (A1 y A2): su frase modelo
  ...(Object.values(EXAMS) as any[]).flatMap((e) => e.tasks.map((t: any) => ({ ask: t.ask, answer: t.model }))),
  // Las reseñas (Review Writer): su texto modelo
  ...(Object.values(NPC_TASKS) as any[]).filter((t) => t.review).map((t) => ({ ask: t.review.ask, answer: t.review.model })),
]

const tasks = Object.entries(NPC_TASKS).map(([id, t]: [string, any]) => ({ id, npc: t.npc ?? id, done: t.done, requires: t.requires?.id ?? null }))
const npcs = Object.fromEntries(Object.entries(NPCS).map(([id, n]: [string, any]) => [id, { after: n.after ?? null, until: n.until ?? null }]))
const scenes = Object.fromEntries(
  Object.values(SCENES)
    .filter((s: any) => s.id.startsWith(`${NIVEL.toLowerCase()}-`))
    .map((s: any) => [s.id, { map: s.map, entities: s.entities, links: s.links ?? {} }]),
)

/** Partida base: la de la escuela (nombres y aspecto ya elegidos) */
const school = JSON.parse(readFileSync('scripts/bot-humo/partida-escuela.json', 'utf8'))
const base: GameState = JSON.parse(school['english-combat-save-v1'])
const pad = (n: number) => String(n).padStart(2, '0')
const LIST: Record<string, { id: string; close: string; preset?: string }[]> = {
  // A2-01 y A2-02 son el hospital: termina al vencer al eco del hospital
  A2: [
    { id: 'a2-01', close: 'a2-echo' },
    ...[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((n) => ({ id: `a2-${pad(n)}`, close: `a2-${pad(n)}-close` })),
    ...[3, 4, 5].map((n) => ({ id: `a2-s${n}`, close: `a2-s${n}-close` })),
  ],
  // B1: desde el mapa, con los nodos anteriores cerrados (atajo "abrir el nodo n"); los Extras, cuando se abren
  B1: [
    ...Array.from({ length: 14 }, (_, k) => ({ id: `b1-${pad(k + 1)}`, close: `b1-${pad(k + 1)}-close`, preset: `b1-node-${k + 1}` })),
    { id: 'b1-s1', close: 'b1-s1-close', preset: 'b1-node-9' },
    { id: 'b1-s2', close: 'b1-s2-close', preset: 'b1-node-11' },
    { id: 'b1-s3', close: 'b1-s3-close', preset: 'b1-node-13' },
  ],
  B2: [
    ...Array.from({ length: 14 }, (_, k) => ({ id: `b2-${pad(k + 1)}`, close: `b2-${pad(k + 1)}-close` })),
    ...[1, 2, 3].map((n) => ({ id: `b2-s${n}`, close: `b2-s${n}-close` })),
  ],
}
const missions = LIST[NIVEL].map((m) => {
  const p = PRESETS.find((x) => x.id === (m.preset ?? m.id))
  return { ...m, name: p?.label ?? m.id, state: p ? p.apply(structuredClone(base)) : null }
})

/** Las despedidas de los jefes (opción múltiple que no está en el banco) */
const bonuses = Object.values(ENEMIES).filter((e: any) => e.bonus).map((e: any) => ({ prompt: e.bonus.q, options: e.bonus.options, answer: e.bonus.answer, kind: 'fill' }))
const farewells = Object.values(ENEMIES).filter((e: any) => e.farewell).map((e: any) => ({ prompt: e.farewell.q, options: e.farewell.options, answer: e.farewell.answer, kind: 'fill' }))

/** Las preguntas de reading y listening de los exámenes de B1 y B2 */
const examChoices = [B1_EXAM_READING, B1_EXAM_LISTENING, B2_EXAM.reading, B2_EXAM.listening].flatMap((p) => p.questions.map((q) => ({ prompt: q.q, options: q.options, answer: q.answer, kind: 'fill' })))

/** Fact Check (Herald): cada ronda con su borrador, si es fiel y la versión correcta */
const facts = (Object.values(NPC_TASKS) as any[]).flatMap((t) => t.factcheck?.rounds ?? []).map((r: any) => ({ draft: r.draft, faithful: r.faithful, options: r.options ?? [], answer: r.answer ?? -1 }))
/** Fix the Radio: qué pieza pide cada instrucción */
const radio = (Object.values(NPC_TASKS) as any[]).flatMap((t) => t.fixradio?.steps ?? []).map((st: any) => ({ en: st.en, piece: st.piece }))
/** Inscriptions: las frases de cada tablilla (todas las salas), en orden */
const plates = (Object.values(NPC_TASKS) as any[]).flatMap((t) => t.inscriptions?.plates ?? []).map((p: any) => [p.words, ...(p.alt ?? [])])

const echoes = Object.values(ENEMIES).filter((e: any) => e.echo).map((e: any) => e.id)

writeFileSync(process.env.BOT_DATA!, JSON.stringify({ radio, reporter, memPairs, cmdSteps, facts, plates, echoes, questions: [...QUESTIONS, ...farewells, ...bonuses, ...examChoices], vocab, commands, exams, tasks, npcs, scenes, missions, school }))
console.log('preguntas', QUESTIONS.length, 'comandos', commands.length, 'misiones', missions.filter((m) => m.state).length)
