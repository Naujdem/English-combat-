import { useState } from 'react'
import type { GameState } from '../game/types'
import { ARCADE, ARCADE_LEVELS, type ArcadeEntry } from '../game/arcade'
import { useTeacher } from '../game/teacher'
import { ArcadeGame } from './ArcadeGame'
import { btn, btnGhost, Panel } from './ui'

/** Sala de juegos: minijuegos ya completados en la historia (para repetir) y acceso a los repasos */
export function GameRoom({ state, onReview, onClose }: { state: GameState; onReview: () => void; onClose: () => void }) {
  const teacher = useTeacher().on
  const [playing, setPlaying] = useState<ArcadeEntry | null>(null)
  const open = (e: ArcadeEntry) => teacher || state.opened.includes(e.task.done)
  const total = ARCADE.filter(open).length

  if (playing)
    return (
      <div className="absolute inset-0 z-40 overflow-y-auto bg-ink">
        <div className="mx-auto flex min-h-full max-w-md flex-col justify-center gap-2 p-3">
          <button className={`${btnGhost} self-end`} onClick={() => setPlaying(null)}>Volver a la sala</button>
          <ArcadeGame key={playing.id} entry={playing} state={state} onClose={() => setPlaying(null)} />
        </div>
      </div>
    )

  return (
    <div className="absolute inset-0 z-40 overflow-y-auto bg-ink">
      <div className="mx-auto flex max-w-md flex-col gap-3 px-3 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">Sala de juegos</p>
            <p className="font-display text-lg">{total} de {ARCADE.length} minijuegos</p>
          </div>
          <button className={btnGhost} onClick={onClose}>Cerrar</button>
        </div>
        <button className={`${btn} border-gold`} onClick={onReview}>🔁 Repasos por tema</button>
        <p className="text-sm text-paper/65">Cada minijuego se abre cuando lo completas en la historia. Aquí es solo práctica: no da premios ni quita vida.</p>

        {ARCADE_LEVELS.map((level) => {
          const all = ARCADE.filter((e) => e.level === level)
          const count = all.filter(open).length
          return (
            <div key={level} className="flex flex-col gap-2">
              <p className="mt-1 flex justify-between px-1 text-xs font-semibold uppercase tracking-wide text-gold">
                <span>Nivel {level}</span>
                <span>{count} de {all.length}</span>
              </p>
              {/* Sin nada abierto no se listan los lugares, para no adelantar la historia */}
              {!count ? (
                <Panel className="opacity-60">
                  <p className="text-sm">🔒 Avanza en la historia para abrir estos juegos.</p>
                </Panel>
              ) : (
                all.map((e) =>
                  open(e) ? (
                    <button key={e.id} className={`${btn} flex flex-col items-start px-3 py-2 text-left`} onClick={() => setPlaying(e)}>
                      <span className="text-[16px] leading-tight">{e.title}</span>
                      <span className="text-xs text-paper/60">{e.title === e.kind ? e.scene.name : `${e.kind} · ${e.scene.name}`}</span>
                    </button>
                  ) : (
                    <div key={e.id} className="rounded-xl border border-line/60 px-3 py-2 opacity-50">
                      <p className="text-sm">🔒 {e.kind}</p>
                      <p className="text-xs text-paper/60">{e.scene.name}</p>
                    </div>
                  ),
                )
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
