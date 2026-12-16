import { useSyncExternalStore } from 'react'
import type { Question } from './types'

/**
 * Reportes de problemas: el botón "?" guarda aquí lo que se ve mal mientras se prueba el juego
 * (una pregunta, un texto, un minijuego...) para exportarlo después y corregirlo.
 * Van aparte de la partida: "Nueva partida" o importar una copia no los borran.
 */
const KEY = 'english-combat-reports-v1'
const MAX_REPORTS = 300
const MAX_NOTE = 1000
const MAX_SCREEN_TEXT = 2500

/** La pregunta que se estaba viendo al reportar (la respuesta correcta ya viene resuelta en `correct`) */
export type ReportQuestion = {
  id: string
  topic: string
  kind: string
  prompt: string
  options: string[]
  answer: number
  correct: string
  tip: string
  hint?: string
  audio?: string
  alts?: string[]
}

export type Report = {
  id: string
  /** Fecha y hora (ISO) */
  at: string
  /** Lo que escribió la persona */
  note: string
  /** Pantalla del juego: Combate, Exploración, Mapa... */
  screen: string
  scene?: string
  enemy?: string
  question?: ReportQuestion
  /** Texto que se veía en pantalla al tocar "?" */
  screenText: string
}

/* ───────── Pregunta actual ───────── */

// QuestionCard avisa aquí cuando muestra una pregunta y cuando deja de mostrarla
const shown: { q: Question; correct: string }[] = []

export function registerReportQuestion(q: Question, correct: string): () => void {
  const entry = { q, correct }
  shown.push(entry)
  return () => {
    const i = shown.lastIndexOf(entry)
    if (i >= 0) shown.splice(i, 1)
  }
}

export function currentReportQuestion(): ReportQuestion | undefined {
  const top = shown[shown.length - 1]
  if (!top) return undefined
  const { q, correct } = top
  return {
    id: q.id,
    topic: q.topic,
    kind: q.kind ?? 'fill',
    prompt: q.prompt,
    options: q.options,
    answer: q.answer,
    correct,
    tip: q.tip,
    ...(q.hint ? { hint: q.hint } : {}),
    ...(q.audio ? { audio: q.audio } : {}),
    ...(q.alts?.length ? { alts: q.alts } : {}),
  }
}

/** Todo el texto que se ve en la pantalla del juego (los menús del botón "?" no están dentro de <main>) */
export function visibleText(): string {
  const el = document.querySelector('main') as HTMLElement | null
  const text = el?.innerText ?? ''
  return text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, MAX_SCREEN_TEXT)
}

/* ───────── Almacenamiento ───────── */

let cache: Report[] | null = null
const listeners = new Set<() => void>()

function read(): Report[] {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(KEY)
    const data: unknown = raw ? JSON.parse(raw) : []
    cache = Array.isArray(data) ? (data as Report[]).filter((r) => r && typeof r.id === 'string' && typeof r.note === 'string') : []
  } catch {
    cache = []
  }
  return cache
}

/** Devuelve false si el navegador no dejó guardar (el reporte queda solo en memoria hasta cerrar el juego) */
function write(next: Report[]): boolean {
  cache = next
  let ok = true
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    ok = false
  }
  listeners.forEach((l) => l())
  return ok
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  // Otra pestaña del juego guardó o borró reportes
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      onChange()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onStorage)
  }
}

export function useReports(): Report[] {
  return useSyncExternalStore(subscribe, read)
}

export function addReport(input: Omit<Report, 'id' | 'at'>): boolean {
  const report: Report = {
    ...input,
    note: input.note.trim().slice(0, MAX_NOTE),
    screenText: input.screenText.slice(0, MAX_SCREEN_TEXT),
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    at: new Date().toISOString(),
  }
  return write([...read(), report].slice(-MAX_REPORTS))
}

export function removeReport(id: string) {
  write(read().filter((r) => r.id !== id))
}

export function clearReports() {
  write([])
}

/* ───────── Exportar ───────── */

const when = (iso: string) => new Date(iso).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })

/** Texto legible para pegar en un chat o guardar como archivo */
export function reportsToText(list: Report[]): string {
  const out: string[] = [`REPORTES DE ENGLISH COMBAT`, `Exportado: ${when(new Date().toISOString())} · Total: ${list.length}`]
  list.forEach((r, i) => {
    out.push('', '────────────────────', `#${i + 1} · ${when(r.at)}`, `Qué pasa: ${r.note}`)
    out.push(`Dónde: ${[r.screen, r.scene, r.enemy && `Enemigo: ${r.enemy}`].filter(Boolean).join(' · ')}`)
    const q = r.question
    if (q) {
      out.push(`Pregunta: ${q.id} · tema: ${q.topic} · tipo: ${q.kind}`)
      out.push(`  Enunciado: ${q.prompt}`)
      out.push(`  Opciones: ${q.options.map((o, n) => `[${n}] ${o}`).join(' | ')}`)
      out.push(`  Respuesta correcta según el juego: ${q.correct}`)
      if (q.alts) out.push(`  Otras órdenes válidas: ${q.alts.join(' | ')}`)
      if (q.hint) out.push(`  Pista: ${q.hint}`)
      if (q.audio) out.push(`  Audio: ${q.audio}`)
      out.push(`  Explicación del juego: ${q.tip}`)
    }
    if (r.screenText) out.push('Texto en pantalla:', ...r.screenText.split('\n').map((l) => `  | ${l}`))
  })
  return out.join('\n')
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    /* sin permiso del portapapeles: se prueba el método antiguo */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

export function downloadText(text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `english-combat-reportes-${new Date().toISOString().slice(0, 10)}.txt`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const canShareText = () => typeof navigator !== 'undefined' && typeof navigator.share === 'function'

export async function shareText(text: string): Promise<boolean> {
  try {
    await navigator.share({ title: 'Reportes de English Combat', text })
    return true
  } catch {
    return false
  }
}
