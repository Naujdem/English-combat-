import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { GameState } from '../game/types'
import { SCENES } from '../game/helpers'
import { ENEMIES } from '../data/enemies'
import { btn, btnGhost, btnPrimary, Panel } from './ui'
import {
  addReport,
  canShareText,
  clearReports,
  copyText,
  currentReportQuestion,
  downloadText,
  removeReport,
  reportsToText,
  shareText,
  useReports,
  visibleText,
  type Report,
} from '../game/reports'

const SCREEN_NAMES: Record<string, string> = {
  title: 'Pantalla de inicio',
  intro: 'Introducción',
  world: 'Mapa',
  explore: 'Exploración',
  battle: 'Combate',
  epilogue: 'Final del capítulo',
}

/** Lo que se ve al tocar "?" (se guarda junto a lo que escribas) */
type Draft = Omit<Report, 'id' | 'at' | 'note'>

const whereOf = (d: Pick<Report, 'screen' | 'scene' | 'enemy'>) => [d.screen, d.scene, d.enemy && `Enemigo: ${d.enemy}`].filter(Boolean).join(' · ')
const short = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)

/**
 * Botón "?" pequeño en la esquina de arriba: sirve para reportar un problema (una pregunta, un texto, un minijuego...)
 * mientras se prueba el juego. Guarda lo que escribas junto con lo que se veía en pantalla, y los reportes se
 * pueden copiar o descargar para corregirlos después.
 * Se dibuja fuera de <main> para que su texto no se mezcle con el de la pantalla.
 */
export function ReportButton({ state }: { state: GameState }) {
  const reports = useReports()
  const [view, setView] = useState<null | 'compose' | 'list'>(null)
  const [draft, setDraft] = useState<Draft | null>(null)
  const [note, setNote] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const [done, setDone] = useState<null | 'copiado' | 'error'>(null)
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    if (!notice) return
    const t = window.setTimeout(() => setNotice(null), 2600)
    return () => window.clearTimeout(t)
  }, [notice])

  useEffect(() => {
    if (!done) return
    const t = window.setTimeout(() => setDone(null), 2200)
    return () => window.clearTimeout(t)
  }, [done])

  function open() {
    // La "foto" de lo que se ve se toma antes de abrir la ventana, para que no la tape
    const playing = state.screen !== 'title' && state.screen !== 'intro'
    const scene = playing ? SCENES[state.sceneId] : undefined
    const enemy = state.screen === 'battle' && state.battle ? ENEMIES[state.battle.enemyId] : undefined
    setDraft({
      screen: SCREEN_NAMES[state.screen] ?? state.screen,
      scene: scene ? `${scene.name} (${state.sceneId})` : undefined,
      enemy: enemy ? `${enemy.name} (${enemy.id})` : undefined,
      question: currentReportQuestion(),
      screenText: visibleText(),
    })
    setNote('')
    setView('compose')
  }

  function close() {
    setView(null)
    setDraft(null)
    setNote('')
    setConfirmClear(false)
  }

  function save() {
    const text = note.trim()
    if (!text || !draft) return
    const ok = addReport({ ...draft, note: text })
    close()
    setNotice(ok ? 'Reporte guardado' : 'No hay espacio en el navegador: copia los reportes ahora o se perderán al cerrar')
  }

  async function copyAll() {
    setDone((await copyText(reportsToText(reports))) ? 'copiado' : 'error')
  }

  const q = draft?.question

  return createPortal(
    <>
      {/* El número de reportes va fuera del botón: así el botón no tiene texto y los bots de prueba lo reconocen por su nombre */}
      <div className="fixed z-[60]" style={{ top: 'calc(env(safe-area-inset-top, 0px) + 1px)', right: 'calc(env(safe-area-inset-right, 0px) + 1px)' }}>
        <button
          type="button"
          onClick={open}
          aria-label={`Reportar un problema${reports.length ? ` (${reports.length} guardados)` : ''}`}
          title="Reportar un problema"
          className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-paper/25 bg-ink/55 text-paper opacity-60 transition hover:opacity-100 active:scale-90"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M9.4 9.2a2.7 2.7 0 1 1 3.9 2.4c-.9.5-1.3 1-1.3 2" />
            <path d="M12 17.2v.01" />
          </svg>
        </button>
        {reports.length > 0 && (
          <span className="pointer-events-none absolute -bottom-1 -left-1 flex h-[14px] min-w-[14px] items-center justify-center rounded-full bg-gold px-[3px] text-[9px] font-bold leading-none text-ink" aria-hidden="true">
            {reports.length}
          </span>
        )}
      </div>

      {notice && (
        <div
          className="pointer-events-none fixed z-[60] max-w-[15rem] rounded-xl border border-gold bg-panel px-3 py-1.5 text-xs font-semibold text-paper shadow-lg anim-fade-in"
          style={{ top: 'calc(env(safe-area-inset-top, 0px) + 30px)', right: 'calc(env(safe-area-inset-right, 0px) + 4px)' }}
          role="status"
        >
          {notice}
        </div>
      )}

      {view === 'compose' && draft && (
        <Window onClose={close}>
          <Panel>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-xl text-gold">Reportar un problema</h2>
              <button className={btnGhost} onClick={close}>Cerrar</button>
            </div>
            <div className="mb-3 rounded-xl border border-line/70 bg-ink/40 px-3 py-2 text-xs text-paper/70">
              <p>Se guarda con lo que ves ahora: {whereOf(draft)}</p>
              {q && (
                <p className="mt-1">
                  Pregunta <b className="text-paper/90">{q.id}</b>: «{short(q.prompt, 90)}»
                </p>
              )}
            </div>
            <label htmlFor="report-note" className="sr-only">¿Qué pasa aquí?</label>
            <textarea
              id="report-note"
              autoFocus
              rows={4}
              maxLength={1000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="¿Qué pasa aquí? Por ejemplo: la respuesta correcta está mal, la frase no se entiende, falta un acento…"
              className="w-full resize-none rounded-xl border-2 border-line bg-panel-2 p-3 text-[16px] text-paper placeholder:text-paper/40 focus:border-gold focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button className={btnPrimary} disabled={!note.trim()} onClick={save}>Guardar reporte</button>
              <button className={btn} onClick={close}>Cancelar</button>
            </div>
            {reports.length > 0 && (
              <button className="mt-3 text-xs font-semibold text-paper/60 underline underline-offset-4" onClick={() => { setDraft(null); setNote(''); setView('list') }}>
                Ver reportes guardados ({reports.length})
              </button>
            )}
          </Panel>
        </Window>
      )}

      {view === 'list' && (
        <Window onClose={close}>
          <Panel className="max-h-[85vh] overflow-y-auto">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-xl text-gold">Reportes guardados ({reports.length})</h2>
              <button className={btnGhost} onClick={close}>Cerrar</button>
            </div>
            {reports.length === 0 ? (
              <p className="text-sm text-paper/70">Todavía no hay reportes. Toca el “?” de arriba cuando veas algo mal.</p>
            ) : (
              <>
                <p className="mb-3 text-xs text-paper/60">Cuando termines de probar, copia o descarga los reportes y pásaselos a Claude para que los lea y los corrija.</p>
                <div className="mb-3 flex flex-wrap gap-2">
                  <button className={btnPrimary} onClick={copyAll}>
                    {done === 'copiado' ? '¡Copiado!' : done === 'error' ? 'No se pudo copiar' : 'Copiar todo'}
                  </button>
                  {canShareText() && <button className={btn} onClick={() => void shareText(reportsToText(reports))}>Compartir</button>}
                  <button className={btn} onClick={() => downloadText(reportsToText(reports))}>Descargar</button>
                </div>
                <ul className="flex flex-col gap-2">
                  {[...reports].reverse().map((r) => (
                    <li key={r.id} className="rounded-xl border border-line bg-panel-2 p-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[11px] leading-snug text-paper/55">
                          {new Date(r.at).toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' })} · {whereOf(r)}
                          {r.question ? ` · ${r.question.id}` : ''}
                        </p>
                        <button className="shrink-0 text-xs font-semibold text-danger" onClick={() => removeReport(r.id)}>Borrar</button>
                      </div>
                      <p className="mt-1 whitespace-pre-wrap break-words text-sm">{r.note}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-3">
                  {confirmClear ? (
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span>¿Borrar los {reports.length} reportes?</span>
                      <button className={btnGhost} onClick={() => { clearReports(); setConfirmClear(false) }}>Sí, borrar</button>
                      <button className={btnGhost} onClick={() => setConfirmClear(false)}>No</button>
                    </div>
                  ) : (
                    <button className="text-xs font-semibold text-paper/55 underline underline-offset-4" onClick={() => setConfirmClear(true)}>Borrar todos</button>
                  )}
                </div>
              </>
            )}
          </Panel>
        </Window>
      )}
    </>,
    document.body,
  )
}

/** Ventana por encima de todo el juego. Arriba (no abajo) para que el teclado del celular no tape lo que se escribe */
function Window({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/60 p-3 pt-10"
      onKeyDown={(e) => {
        // El juego mueve al personaje con W A S D desde la ventana: lo que se teclea aquí no debe llegar al juego
        e.stopPropagation()
        if (e.key === 'Escape') onClose()
      }}
    >
      <div className="anim-fade-in w-full max-w-md">{children}</div>
    </div>
  )
}
